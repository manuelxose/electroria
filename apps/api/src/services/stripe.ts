import { env } from "../config/env.js";
import { createHmacSha256, safeCompare } from "../lib/security.js";

const STRIPE_API = "https://api.stripe.com/v1";
const SIGNATURE_TOLERANCE_SECONDS = 300;

export type CheckoutSessionInput = {
  bookingId: string;
  amountCents: number;
  productName: string;
  customerEmail: string;
  successUrl: string;
  cancelUrl: string;
};

export type StripeCheckoutSession = {
  id: string;
  url: string;
  payment_status?: string;
  payment_intent?: string | null;
  client_reference_id?: string | null;
};

export type StripeEvent = {
  id: string;
  type: string;
  data: { object: StripeCheckoutSession };
};

export function isStripeConfigured(): boolean {
  return Boolean(env.STRIPE_SECRET_KEY && env.STRIPE_WEBHOOK_SECRET);
}

// Stripe's REST API takes form-encoded bodies; fetch avoids adding the SDK for one call.
export async function createCheckoutSession(input: CheckoutSessionInput): Promise<StripeCheckoutSession> {
  const body = new URLSearchParams({
    mode: "payment",
    locale: "es",
    // La cuenta de Stripe es compartida: la marca se fija por sesión, no en la cuenta.
    "branding_settings[display_name]": env.ELECTRORIA_SITE_NAME,
    // Prefijo de la cuenta + "* " + sufijo no puede pasar de 22 caracteres.
    "payment_intent_data[statement_descriptor_suffix]": "ELECTRORIA",
    customer_email: input.customerEmail,
    client_reference_id: input.bookingId,
    "metadata[booking_id]": input.bookingId,
    "line_items[0][quantity]": "1",
    "line_items[0][price_data][currency]": "eur",
    "line_items[0][price_data][unit_amount]": String(input.amountCents),
    "line_items[0][price_data][product_data][name]": input.productName,
    success_url: input.successUrl,
    cancel_url: input.cancelUrl,
  });

  const response = await fetch(`${STRIPE_API}/checkout/sessions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.STRIPE_SECRET_KEY}`,
      "Content-Type": "application/x-www-form-urlencoded",
      "Idempotency-Key": `boletin-${input.bookingId}`,
    },
    body,
  });

  if (!response.ok) {
    throw new Error(`Stripe checkout session failed: ${response.status} ${await response.text()}`);
  }

  return (await response.json()) as StripeCheckoutSession;
}

/** Verifies a `Stripe-Signature` header (scheme v1) against the raw request body. */
export function verifyStripeSignature(
  payload: string,
  header: string,
  secret: string,
  nowSeconds = Math.floor(Date.now() / 1000)
): boolean {
  const pairs = header.split(",").map((part) => part.trim().split("="));
  const timestamp = Number(pairs.find(([key]) => key === "t")?.[1]);
  const signatures = pairs.filter(([key]) => key === "v1").map(([, value]) => value ?? "");

  if (!Number.isFinite(timestamp) || !signatures.length) {
    return false;
  }

  if (Math.abs(nowSeconds - timestamp) > SIGNATURE_TOLERANCE_SECONDS) {
    return false;
  }

  const expected = createHmacSha256(secret, `${timestamp}.${payload}`);
  return signatures.some((signature) => safeCompare(signature, expected));
}
