import { Router, type Request } from "express";
import { z } from "zod";
import { env } from "../../config/env.js";
import { pool } from "../../db/pool.js";
import { createRateLimiter, getClientIp, getUserAgent } from "../../lib/http.js";
import { escapeHtml } from "../../lib/security.js";
import { sendEmail } from "../../services/email.js";
import {
  createCheckoutSession,
  isStripeConfigured,
  verifyStripeSignature,
  type StripeEvent,
} from "../../services/stripe.js";
import { verifyTurnstileToken } from "../../services/turnstile.js";

const router = Router();
const bookingLimiter = createRateLimiter(
  env.RATE_LIMIT_CONTACT_MAX,
  env.RATE_LIMIT_CONTACT_WINDOW_MS
);

const TIER_LABELS = {
  vivienda: "Vivienda sin obras",
  potencia: "Aumento de potencia",
  local: "Local comercial",
} as const;

const SLOT_LABELS = { manana: "Mañana (9:00–14:00)", tarde: "Tarde (15:00–19:00)" } as const;
const MAX_DAYS_AHEAD = 60;
const BOOKING_PAGE_PATH = "/boletin-electrico";

const BookingSchema = z.object({
  tier: z.enum(["vivienda", "potencia", "local"]),
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().regex(/^[+0-9()\s.-]{8,20}$/),
  address: z.string().trim().min(5).max(200),
  municipality: z.string().trim().min(2).max(100),
  preferredDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  slot: z.enum(["manana", "tarde"]),
  notes: z.string().trim().max(1000).optional(),
  website: z.string().optional(),
  privacy: z.literal(true),
  turnstileToken: z.string().optional(),
});

type BookingRow = {
  id: string;
  tier: keyof typeof TIER_LABELS;
  name: string;
  email: string;
  phone: string;
  address: string;
  municipality: string;
  preferred_date: string;
  slot: keyof typeof SLOT_LABELS;
  notes: string | null;
  deposit_cents: number;
};

router.post("/boletin", async (req, res) => {
  const parsed = BookingSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ code: "INVALID_INPUT", message: "Invalid payload" });
    return;
  }

  const clientIp = getClientIp(req);
  const limitResult = bookingLimiter.consume(`booking:${clientIp}`);
  if (!limitResult.allowed) {
    res.setHeader("Retry-After", String(Math.ceil(limitResult.retryAfterMs / 1000)));
    res.status(429).json({ code: "RATE_LIMITED", message: "Too many booking requests" });
    return;
  }

  const body = parsed.data;
  if (body.website?.trim()) {
    res.status(202).json({ ok: true, ignored: true });
    return;
  }

  if (!isPreferredDateInRange(body.preferredDate)) {
    res.status(400).json({ code: "INVALID_DATE", message: "Preferred date out of range" });
    return;
  }

  if (!isStripeConfigured()) {
    res.status(503).json({ code: "PAYMENTS_NOT_CONFIGURED", message: "Online payment unavailable" });
    return;
  }

  if (!(await verifyTurnstileToken(body.turnstileToken, clientIp))) {
    res.status(400).json({ code: "TURNSTILE_FAILED", message: "Captcha verification failed" });
    return;
  }

  const inserted = await pool.query<{ id: string }>(
    `INSERT INTO boletin_bookings (
       tier, name, email, phone, address, municipality, preferred_date, slot, notes,
       deposit_cents, ip_address, user_agent, consent_given
     ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,TRUE) RETURNING id`,
    [
      body.tier,
      body.name,
      body.email,
      body.phone,
      body.address,
      body.municipality,
      body.preferredDate,
      body.slot,
      body.notes || null,
      env.BOLETIN_DEPOSIT_CENTS,
      clientIp,
      getUserAgent(req) || null,
    ]
  );
  const bookingId = inserted.rows[0]!.id;
  const pageUrl = `${env.ELECTRORIA_SITE_URL.replace(/\/$/, "")}${BOOKING_PAGE_PATH}`;

  try {
    const session = await createCheckoutSession({
      bookingId,
      amountCents: env.BOLETIN_DEPOSIT_CENTS,
      productName: `Señal de reserva · Boletín eléctrico (${TIER_LABELS[body.tier]})`,
      customerEmail: body.email,
      successUrl: `${pageUrl}?reserva=ok#reservar`,
      cancelUrl: `${pageUrl}?reserva=cancelada#reservar`,
    });

    await pool.query(
      `UPDATE boletin_bookings SET stripe_session_id = $1, updated_at = NOW() WHERE id = $2`,
      [session.id, bookingId]
    );

    res.status(201).json({ ok: true, id: bookingId, checkoutUrl: session.url });
  } catch (error) {
    console.error("[bookings] Stripe checkout failed", error);
    res.status(502).json({ code: "PAYMENT_PROVIDER_ERROR", message: "Could not start payment" });
  }
});

router.post("/stripe-webhook", async (req, res) => {
  const rawBody = (req as Request & { rawBody?: string }).rawBody;
  const signature = req.header("stripe-signature");

  if (!env.STRIPE_WEBHOOK_SECRET) {
    res.status(503).json({ code: "PAYMENTS_NOT_CONFIGURED", message: "Webhook not configured" });
    return;
  }

  if (!rawBody || !signature || !verifyStripeSignature(rawBody, signature, env.STRIPE_WEBHOOK_SECRET)) {
    res.status(400).json({ code: "INVALID_SIGNATURE", message: "Invalid Stripe signature" });
    return;
  }

  const event = req.body as StripeEvent;
  const session = event.data?.object;

  if (
    (event.type === "checkout.session.completed" && session?.payment_status === "paid")
    || event.type === "checkout.session.async_payment_succeeded"
  ) {
    // The status guard makes Stripe's retries idempotent: only the first delivery sends emails.
    const updated = await pool.query<BookingRow>(
      `UPDATE boletin_bookings
       SET status = 'paid', paid_at = NOW(), stripe_payment_intent = $2, updated_at = NOW()
       WHERE stripe_session_id = $1 AND status = 'pending_payment'
       RETURNING id, tier, name, email, phone, address, municipality,
                 to_char(preferred_date, 'DD/MM/YYYY') AS preferred_date, slot, notes, deposit_cents`,
      [session.id, session.payment_intent ?? null]
    );

    const booking = updated.rows[0];
    if (booking) {
      void notifyPaidBooking(booking);
    }
  } else if (event.type === "checkout.session.expired" && session) {
    await pool.query(
      `UPDATE boletin_bookings SET status = 'expired', updated_at = NOW()
       WHERE stripe_session_id = $1 AND status = 'pending_payment'`,
      [session.id]
    );
  }

  res.json({ received: true });
});

export default router;

function isPreferredDateInRange(value: string): boolean {
  const madridDay = (date: Date) =>
    new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid" }).format(date);
  const now = Date.now();
  const tomorrow = madridDay(new Date(now + 24 * 60 * 60 * 1000));
  const last = madridDay(new Date(now + MAX_DAYS_AHEAD * 24 * 60 * 60 * 1000));
  // ISO dates compare correctly as strings; Date.parse rejects impossible days like 2026-02-31.
  return !Number.isNaN(Date.parse(`${value}T12:00:00Z`)) && value >= tomorrow && value <= last;
}

async function notifyPaidBooking(booking: BookingRow): Promise<void> {
  const deposit = `${(booking.deposit_cents / 100).toFixed(2).replace(".", ",")} €`;
  const lines: Array<[string, string]> = [
    ["Tipo", TIER_LABELS[booking.tier]],
    ["Fecha preferida", booking.preferred_date],
    ["Franja", SLOT_LABELS[booking.slot]],
    ["Dirección", `${booking.address}, ${booking.municipality}`],
    ["Nombre", booking.name],
    ["Teléfono", booking.phone],
    ["Email", booking.email],
    ["Señal pagada", deposit],
    ["Notas", booking.notes || "-"],
  ];
  const toHtml = (rows: Array<[string, string]>) =>
    rows.map(([label, value]) => `<p><strong>${label}:</strong> ${escapeHtml(value)}</p>`).join("");

  try {
    await sendEmail({
      to: env.CONTACT_NOTIFICATION_EMAIL,
      subject: `[Electroria] Reserva pagada · Boletín ${TIER_LABELS[booking.tier]} · ${booking.preferred_date}`,
      text: [...lines.map(([label, value]) => `${label}: ${value}`), "", `Reserva: ${booking.id}`].join("\n"),
      html: `<h2>Nueva reserva de boletín pagada</h2>${toHtml(lines)}<p>Reserva: ${booking.id}</p>`,
    });

    await sendEmail({
      to: booking.email,
      subject: "Electroria · Hemos recibido tu reserva del boletín eléctrico",
      text: [
        `Hola ${booking.name}:`,
        "",
        `Hemos recibido tu señal de ${deposit}, que se descuenta del precio final del boletín.`,
        `Te llamaremos en menos de 24 horas laborables para confirmar la visita del ${booking.preferred_date} (${SLOT_LABELS[booking.slot].toLowerCase()}).`,
        "",
        "Electroria",
      ].join("\n"),
      html: `
        <p>Hola ${escapeHtml(booking.name)}:</p>
        <p>Hemos recibido tu señal de <strong>${deposit}</strong>, que se descuenta del precio final del boletín.</p>
        <p>Te llamaremos en menos de 24 horas laborables para confirmar la visita del
        <strong>${booking.preferred_date}</strong> (${SLOT_LABELS[booking.slot].toLowerCase()}).</p>
        ${toHtml(lines.slice(0, 4))}
        <p>Electroria</p>
      `,
    });
  } catch (error) {
    console.error("[bookings] Booking notification email failed", booking.id, error);
  }
}
