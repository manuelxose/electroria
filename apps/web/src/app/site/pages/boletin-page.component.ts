import { CommonModule } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { RouterModule } from "@angular/router";
import { BreadcrumbsComponent } from "../components/breadcrumbs.component";
import { ContactFormComponent } from "../components/contact-form.component";
import { buildBreadcrumbItems, SITE_PHONE_LABEL, SITE_WHATSAPP } from "../content/site-content";
import { SeoService } from "../services/seo.service";

const PATH = "/boletin-electrico";

// Precios orientativos de mercado: Electroria debe confirmarlos antes de publicar.
const tiers = [
  {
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
  { title: "Pides cita", description: "Por el formulario o por teléfono. Te preguntamos el tipo de inmueble y para qué necesitas el boletín." },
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
  imports: [CommonModule, RouterModule, BreadcrumbsComponent, ContactFormComponent],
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
          <a class="btn btn--primary" href="#reservar">Pedir cita</a>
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
            <a class="btn btn--line" href="#reservar">Pedir cita</a>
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
          <p class="kicker">Cita</p>
          <h2 style="font-size: clamp(1.75rem, 1.2rem + 2.2vw, 2.75rem); letter-spacing: -0.02em">
            Pide cita para tu boletín
          </h2>
          <p>Te llamamos para concretar la visita en menos de 24 horas laborables.</p>
          <p>
            ¿Vas a cambiar de potencia? Calcula antes cuánta necesitas con nuestra
            <a class="link" routerLink="/calculadora-potencia">calculadora de potencia</a>.
          </p>
        </div>
        <app-contact-form variant="compact" service="Boletín eléctrico (CIE)"></app-contact-form>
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
export class BoletinPageComponent implements OnInit {
  readonly tiers = tiers;
  readonly steps = steps;
  readonly whenNeeded = whenNeeded;
  readonly faqs = faqs;
  readonly phoneLabel = SITE_PHONE_LABEL;
  readonly whatsapp = SITE_WHATSAPP;

  constructor(private readonly seo: SeoService) {}

  ngOnInit(): void {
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
