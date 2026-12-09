import { CommonModule, DOCUMENT, isPlatformBrowser } from "@angular/common";
import { AfterViewInit, Component, Inject, OnInit, PLATFORM_ID } from "@angular/core";
import { ActivatedRoute, RouterModule } from "@angular/router";
import { BoletinTier } from "src/app/domain/repositories/booking.repository";
import {
  BoletinBookingFormComponent,
  BookingTierOption,
} from "../components/boletin-booking-form.component";
import { BreadcrumbsComponent } from "../components/breadcrumbs.component";
import { buildBreadcrumbItems, SITE_PHONE_LABEL, SITE_WHATSAPP } from "../content/site-content";
import { AnalyticsService } from "../services/analytics.service";
import { SeoService } from "../services/seo.service";

const PATH = "/boletin-electrico";

// Precios orientativos de mercado: Electroria debe confirmarlos antes de publicar.
// La señal debe coincidir con BOLETIN_DEPOSIT_CENTS de la API.
const DEPOSIT_EUR = 30;

const tiers: Array<BookingTierOption & { forWhat: string; includes: string[] }> = [
  {
    id: "vivienda",
    name: "Vivienda sin obras",
    price: 120,
    forWhat: "Alta de suministro, cambio de titular, alquiler o venta.",
    includes: [
      "Revisión de cuadro, diferenciales y magnetotérmicos",
      "Mediciones de aislamiento y toma de tierra",
      "Emisión del certificado (CIE)",
      "Registro ante la Xunta de Galicia",
    ],
  },
  {
    id: "potencia",
    name: "Aumento de potencia",
    price: 150,
    forWhat: "Cuando la potencia que quieres supera la que admite tu boletín actual.",
    includes: [
      "Todo lo de vivienda sin obras",
      "Comprobación de derivación individual e interruptor general",
      "Nueva potencia máxima admisible en el certificado",
      "Documentación para la distribuidora",
    ],
  },
  {
    id: "local",
    name: "Local comercial",
    price: 190,
    forWhat: "Apertura de negocio o cambio de actividad, sin proyecto.",
    includes: [
      "Revisión según el uso del local",
      "Mediciones y pruebas reglamentarias",
      "Memoria técnica y certificado",
      "Registro y entrega para licencia y suministro",
    ],
  },
];

const steps = [
  { title: "Reservas online", description: `Eliges tipo de boletín, fecha y franja, y pagas ${DEPOSIT_EUR} € de señal que se descuentan del precio final. Te llamamos para confirmar la visita.` },
  { title: "Revisamos la instalación", description: "Visita con mediciones reales. Si algo no cumple, te lo explicamos y te damos presupuesto antes de tocar nada." },
  { title: "Emitimos y registramos", description: "Con la instalación conforme, firmamos el certificado y lo registramos ante la Xunta." },
  { title: "Te enviamos la documentación", description: "Recibes el CIE listo para la distribuidora o la comercializadora." },
];

const whenNeeded = [
  "Dar de alta un suministro nuevo o uno dado de baja hace tiempo",
  "Subir la potencia por encima de la máxima admisible del boletín actual",
  "Cambiar de titular cuando la distribuidora pide documentación actualizada",
  "Reformar la instalación o cambiar el uso del inmueble",
  "Abrir un local o cambiar de actividad",
];

const faqs = [
  {
    question: `¿Para qué es la señal de ${DEPOSIT_EUR} €?`,
    // Política de cancelación: Electroria debe confirmarla antes de publicar.
    answer: `Reserva tu visita y se descuenta del precio final del boletín. Si necesitas cambiar o cancelar la cita, avísanos con al menos 24 horas de antelación y te devolvemos la señal o la movemos a otra fecha.`,
  },
  {
    question: "¿Qué incluye el precio cerrado?",
    answer: "La revisión, las mediciones, la emisión del certificado y su registro cuando la instalación ya cumple. Si hay que adecuar algo, lo presupuestamos aparte y no se hace sin tu aprobación.",
  },
  {
    question: "¿Y si mi instalación no cumple?",
    answer: "Te decimos qué falla y cuánto cuesta corregirlo. Es lo habitual en viviendas antiguas: diferenciales que no disparan, falta de toma de tierra o secciones insuficientes.",
  },
  {
    question: "¿Las tasas están incluidas?",
    answer: "Los precios no incluyen IVA. Si el registro conlleva tasas oficiales, te las indicamos aparte en el presupuesto.",
  },
  {
    question: "¿Cuánto tarda?",
    answer: "Si la instalación cumple, normalmente pocos días laborables desde la visita. Con adecuación depende del trabajo necesario; te damos el plazo con el presupuesto.",
  },
  {
    question: "¿Trabajáis fuera de Vigo?",
    answer: "Sí. Cubrimos el área de Vigo, Pontevedra, Santiago, A Coruña, Ourense y sus alrededores.",
  },
];

@Component({
  selector: "app-boletin-page",
  standalone: true,
  imports: [CommonModule, RouterModule, BreadcrumbsComponent, BoletinBookingFormComponent],
  template: `
    <app-breadcrumbs [items]="[{ label: 'Boletín eléctrico' }]"></app-breadcrumbs>

    <section class="page-hero">
      <div class="wrap page-hero__copy">
        <p class="kicker">Precio cerrado</p>
        <h1>Boletín eléctrico (CIE) en Vigo y Galicia, con precio cerrado</h1>
        <p class="lead">
          Revisamos tu instalación, emitimos el certificado y lo registramos ante la Xunta.
          Sabes lo que pagas antes de empezar, y si hay que corregir algo te lo presupuestamos aparte.
        </p>
        <div class="actions">
          <a class="btn btn--primary" href="/boletin-electrico#reservar">Reservar cita online</a>
          <a class="btn btn--line" href="tel:+34682047802">Llamar al {{ phoneLabel }}</a>
        </div>
      </div>
    </section>

    <section class="section" style="padding-top: 0" aria-labelledby="precios">
      <div class="wrap">
        <div class="sec-head">
          <p class="kicker">Tarifas</p>
          <h2 id="precios">Cuánto cuesta el boletín eléctrico</h2>
        </div>
        <div class="cols-3">
          <article class="panel stack" *ngFor="let tier of tiers">
            <h3>{{ tier.name }}</h3>
            <p style="margin: 0">
              <span>desde </span>
              <strong style="font-size: 2.25rem; letter-spacing: -0.02em; font-variant-numeric: tabular-nums">{{ tier.price }} €</strong>
              <span> + IVA</span>
            </p>
            <p>{{ tier.forWhat }}</p>
            <ul class="checklist">
              <li *ngFor="let item of tier.includes">{{ item }}</li>
            </ul>
            <a class="btn btn--line" href="/boletin-electrico#reservar" (click)="selectedTier = tier.id">Reservar {{ tier.name.toLowerCase() }}</a>
          </article>
        </div>
        <p style="margin-top: 24px">
          Precio para instalaciones que ya cumplen el reglamento. La adecuación, si hace falta, se presupuesta aparte y solo se hace si la apruebas.
          ¿Dudas de cómo está? Empieza por una <a class="link" routerLink="/revision-instalacion-electrica-vivienda">revisión de vivienda antigua</a>.
        </p>
      </div>
    </section>

    <section class="section section--tint">
      <div class="wrap split">
        <div class="sec-head sec-head--sm" style="margin-bottom: 0">
          <p class="kicker">Cuándo hace falta</p>
          <h2>¿Necesitas boletín?</h2>
          <p>
            Si dudas, lee nuestra
            <a class="link" routerLink="/blog/boletin-electrico-cie-que-es-cuando-hace-falta">guía del boletín eléctrico</a>,
            haz el <a class="link" routerLink="/necesito-boletin-electrico">test de un minuto</a>
            o pregúntanos.
          </p>
        </div>
        <ul class="checklist">
          <li *ngFor="let item of whenNeeded">{{ item }}</li>
        </ul>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="sec-head">
          <p class="kicker">Proceso</p>
          <h2>Cómo funciona</h2>
        </div>
        <ol class="steps">
          <li class="step" *ngFor="let step of steps; let i = index">
            <span class="tag">P-0{{ i + 1 }}</span>
            <h3>{{ step.title }}</h3>
            <p>{{ step.description }}</p>
          </li>
        </ol>
      </div>
    </section>

    <section class="section section--tint">
      <div class="wrap">
        <div class="sec-head">
          <p class="kicker">Preguntas frecuentes</p>
          <h2>Preguntas sobre el boletín eléctrico</h2>
        </div>
        <div class="faq">
          <details *ngFor="let item of faqs">
            <summary>{{ item.question }}</summary>
            <p>{{ item.answer }}</p>
          </details>
        </div>
      </div>
    </section>

    <section class="section section--ink on-dark" id="reservar">
      <div class="wrap form-grid">
        <div class="stack">
          <p class="kicker">Reserva</p>
          <h2 style="font-size: clamp(1.75rem, 1.2rem + 2.2vw, 2.75rem); letter-spacing: -0.02em">
            Reserva la visita para tu boletín
          </h2>
          <p>
            Elige tipo, fecha y franja, y paga {{ depositEur }} € de señal: se descuentan del precio final.
            Te llamamos en menos de 24 horas laborables para confirmar la visita.
          </p>
          <p>¿Prefieres no pagar online? Llámanos o escríbenos por WhatsApp y te damos cita igual.</p>
          <p>
            ¿Vas a cambiar de potencia? Calcula antes cuánta necesitas con nuestra
            <a class="link" routerLink="/calculadora-potencia">calculadora de potencia</a>.
          </p>
        </div>
        <div>
          <div *ngIf="bookingStatus === 'ok'" class="alert alert--ok" role="status" tabindex="-1" id="reserva-estado">
            <h3>Reserva recibida</h3>
            <p>
              Gracias. En cuanto se confirme el pago de la señal te llegará un email, y te llamaremos
              en menos de 24 horas laborables para confirmar la visita.
            </p>
          </div>
          <div *ngIf="bookingStatus === 'cancelada'" class="alert alert--bad" role="status" tabindex="-1" id="reserva-estado">
            <h3>Pago cancelado</h3>
            <p>No se ha cobrado nada. Puedes volver a intentarlo cuando quieras.</p>
          </div>
          <app-boletin-booking-form
            *ngIf="bookingStatus !== 'ok'"
            [tiers]="tiers"
            [tier]="selectedTier"
            [depositEur]="depositEur"
          ></app-boletin-booking-form>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="cta-band on-dark">
          <div>
            <h2>¿Prefieres hablarlo antes?</h2>
            <p>Cuéntanos tu caso por teléfono o WhatsApp y te decimos qué tipo de boletín necesitas.</p>
          </div>
          <div class="actions">
            <a class="btn btn--primary" href="tel:+34682047802">Llamar al {{ phoneLabel }}</a>
            <a class="btn btn--wa" [href]="whatsapp" target="_blank" rel="noopener">WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class BoletinPageComponent implements OnInit, AfterViewInit {
  readonly tiers = tiers;
  readonly steps = steps;
  readonly whenNeeded = whenNeeded;
  readonly faqs = faqs;
  readonly phoneLabel = SITE_PHONE_LABEL;
  readonly whatsapp = SITE_WHATSAPP;
  readonly depositEur = DEPOSIT_EUR;
  selectedTier: BoletinTier | null = null;
  /** Set when Stripe Checkout sends the visitor back (?reserva=ok|cancelada). */
  bookingStatus: "ok" | "cancelada" | null = null;

  constructor(
    private readonly seo: SeoService,
    private readonly route: ActivatedRoute,
    private readonly analytics: AnalyticsService,
    @Inject(DOCUMENT) private readonly document: Document,
    @Inject(PLATFORM_ID) private readonly platformId: object
  ) {}

  ngAfterViewInit(): void {
    if (!this.bookingStatus || !isPlatformBrowser(this.platformId)) {
      return;
    }

    // Hydration cancels the browser's own jump to #reservar; bring the result into view and announce it.
    setTimeout(() => {
      const status = this.document.getElementById("reserva-estado");
      status?.scrollIntoView({ block: "center" });
      status?.focus({ preventScroll: true });
    });
  }

  ngOnInit(): void {
    const status = this.route.snapshot.queryParamMap.get("reserva");
    if (status === "ok" || status === "cancelada") {
      this.bookingStatus = status;
      this.analytics.trackEvent(status === "ok" ? "boletin_booking_paid" : "boletin_booking_cancelled");
    }

    const name = "Boletín eléctrico (CIE)";
    const description =
      "Boletín eléctrico en Vigo y Galicia con precio cerrado: revisión, certificado CIE y registro ante la Xunta. Vivienda desde 120 €, aumento de potencia y locales.";

    this.seo.update({
      title: "Boletín eléctrico en Vigo: precio cerrado",
      description,
      path: PATH,
      keywords: [
        "boletín eléctrico precio",
        "boletín eléctrico Vigo",
        "certificado instalación eléctrica",
        "CIE Galicia",
      ],
      schemas: [
        this.seo.createBreadcrumbSchema(
          buildBreadcrumbItems([
            { name: "Inicio", path: "/" },
            { name: "Boletín eléctrico", path: PATH },
          ])
        ),
        {
          ...this.seo.createServiceSchema(name, description, PATH),
          offers: tiers.map((tier) => ({
            "@type": "Offer",
            name: tier.name,
            priceCurrency: "EUR",
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: tier.price,
              priceCurrency: "EUR",
              valueAddedTaxIncluded: false,
            },
          })),
        },
        this.seo.createFaqSchema(faqs),
      ],
    });
  }
}
