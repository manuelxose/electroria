import { CommonModule } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { RouterModule } from "@angular/router";
import { BreadcrumbsComponent } from "../components/breadcrumbs.component";
import { ContactFormComponent } from "../components/contact-form.component";
import { buildBreadcrumbItems, SITE_PHONE_LABEL, SITE_WHATSAPP } from "../content/site-content";
import { SeoService } from "../services/seo.service";

const PATH = "/punto-de-recarga";

// Precios orientativos de mercado: Electroria debe confirmarlos antes de publicar.
const packs = [
  {
    name: "Instalación con tu cargador",
    price: 490,
    forWhat: "Vivienda o garaje propio, si ya tienes el cargador.",
    includes: [
      "Circuito exclusivo desde tu cuadro, hasta 10 m",
      "Protecciones según la ITC-BT-52",
      "Montaje y puesta en marcha del cargador",
      "Certificado y registro de la instalación",
    ],
  },
  {
    name: "Instalación + cargador 7,4 kW",
    price: 990,
    forWhat: "Vivienda o garaje propio, llave en mano.",
    includes: [
      "Cargador monofásico de 7,4 kW con programación horaria",
      "Circuito exclusivo desde tu cuadro, hasta 10 m",
      "Protecciones según la ITC-BT-52",
      "Certificado y registro de la instalación",
    ],
  },
  {
    name: "Garaje comunitario",
    price: 1290,
    forWhat: "Tu plaza en el garaje de la comunidad.",
    includes: [
      "Cargador monofásico de 7,4 kW",
      "Línea desde tu contador hasta la plaza, hasta 25 m",
      "Canalización por zonas comunes",
      "Descripción técnica para comunicarlo a la comunidad",
      "Certificado y registro de la instalación",
    ],
  },
];

const extras = [
  { label: "Metro adicional de línea", price: "desde 18 €/m" },
  { label: "Gestión dinámica de la carga (evita subir potencia)", price: "desde 150 €" },
  { label: "Ampliación o adecuación del cuadro", price: "según visita" },
  { label: "Contador independiente para la plaza", price: "según visita" },
];

const steps = [
  { title: "Nos cuentas tu caso", description: "Coche, tipo de plaza y distancia aproximada al cuadro. Unas fotos del cuadro y de la plaza por WhatsApp ayudan mucho." },
  { title: "Visita y precio cerrado", description: "Medimos el recorrido, revisamos cuadro y potencia, y te damos el precio desglosado: obra, cargador, protecciones y legalización." },
  { title: "Instalación", description: "En la mayoría de viviendas se hace en una jornada. En garaje comunitario coordinamos el acceso con el administrador." },
  { title: "Legalización", description: "Emitimos el certificado, lo registramos y te dejamos el cargador configurado para cargar en horas valle." },
];

const faqs = [
  {
    question: "¿Qué incluye el precio?",
    answer: "Lo indicado en cada opción, con IVA aparte. Si tu caso necesita más metros de línea, tocar el cuadro o un contador independiente, te lo decimos en la visita y va desglosado en el precio cerrado antes de empezar.",
  },
  {
    question: "¿Necesito permiso de la comunidad?",
    answer: "Para una plaza individual basta con comunicarlo previamente a la comunidad, sin que la junta tenga que autorizarlo. Te damos la descripción técnica del trabajo para acompañar esa comunicación.",
  },
  {
    question: "¿Tengo que subir la potencia contratada?",
    answer: "Depende de lo que consumas a la vez. A menudo basta con cargar de noche o con gestión dinámica de la carga, que reduce la potencia del cargador cuando la casa consume mucho. Puedes comprobarlo con nuestra calculadora de potencia.",
  },
  {
    question: "¿Hay ayudas para instalarlo?",
    answer: "Las ayudas y deducciones cambian a menudo y dependen del Estado, la comunidad autónoma y el ayuntamiento. Consulta las vigentes antes de contratar; nosotros te entregamos factura y certificado desglosados, que es lo que suelen pedir.",
  },
  {
    question: "¿Qué cargador me conviene?",
    answer: "El que tu coche aprovecha. En la mayoría de viviendas, uno monofásico de 7,4 kW carga el coche de sobra durante la noche. Uno trifásico solo compensa si tienes suministro trifásico y tu coche admite esa potencia.",
  },
  {
    question: "¿En qué zonas instaláis?",
    answer: "En el área de Vigo, Pontevedra, Santiago, A Coruña, Ourense y sus alrededores.",
  },
];

@Component({
  selector: "app-punto-recarga-page",
  standalone: true,
  imports: [CommonModule, RouterModule, BreadcrumbsComponent, ContactFormComponent],
  template: `
    <app-breadcrumbs [items]="[{ label: 'Punto de recarga' }]"></app-breadcrumbs>

    <section class="page-hero">
      <div class="wrap page-hero__copy">
        <p class="kicker">Precio claro</p>
        <h1>Instalación de punto de recarga para coche eléctrico en Vigo y Galicia</h1>
        <p class="lead">
          En vivienda, garaje propio o garaje comunitario. Precio de partida publicado, visita para cerrar el precio
          y legalización incluida.
        </p>
        <div class="actions">
          <a class="btn btn--primary" href="/punto-de-recarga#presupuesto">Pedir presupuesto</a>
          <a class="btn btn--wa" [href]="whatsapp" target="_blank" rel="noopener">Enviar fotos por WhatsApp</a>
        </div>
      </div>
    </section>

    <section class="section" style="padding-top: 0" aria-labelledby="precios">
      <div class="wrap">
        <div class="sec-head">
          <p class="kicker">Precios</p>
          <h2 id="precios">Cuánto cuesta instalar un punto de recarga</h2>
        </div>
        <div class="cols-3">
          <article class="panel stack" *ngFor="let pack of packs">
            <h3>{{ pack.name }}</h3>
            <p style="margin: 0">
              <span>desde </span>
              <strong style="font-size: 2.25rem; letter-spacing: -0.02em; font-variant-numeric: tabular-nums">{{ pack.price.toLocaleString("es-ES") }} €</strong>
              <span> + IVA</span>
            </p>
            <p>{{ pack.forWhat }}</p>
            <ul class="checklist">
              <li *ngFor="let item of pack.includes">{{ item }}</li>
            </ul>
            <a class="btn btn--line" href="/punto-de-recarga#presupuesto">Pedir presupuesto</a>
          </article>
        </div>
      </div>
    </section>

    <section class="section section--tint">
      <div class="wrap split">
        <div class="sec-head sec-head--sm" style="margin-bottom: 0">
          <p class="kicker">Extras</p>
          <h2>Lo que puede cambiar el precio</h2>
          <p>Lo vemos en la visita y va desglosado en el precio cerrado. Nada se añade sin tu aprobación.</p>
        </div>
        <ul class="checklist">
          <li *ngFor="let extra of extras"><strong>{{ extra.label }}</strong>: {{ extra.price }}</li>
        </ul>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="sec-head">
          <p class="kicker">Proceso</p>
          <h2>Cómo lo hacemos</h2>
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

    <section class="section" style="padding-top: 0">
      <div class="wrap cols-2">
        <div class="panel stack">
          <h2>¿Te dará la potencia?</h2>
          <p>Comprueba en un minuto si tu potencia contratada aguanta el cargador junto al resto de la casa.</p>
          <a class="link" routerLink="/calculadora-potencia">Usar la calculadora de potencia</a>
          <a class="link" routerLink="/calculadora-carga-coche-electrico">Cuánto cuesta cargar en casa</a>
        </div>
        <div class="panel stack">
          <h2>¿Administras un garaje?</h2>
          <p>Para varias plazas compensa una preinstalación común: una línea principal con derivaciones es más ordenada y más barata.</p>
          <a class="link" routerLink="/administradores-de-fincas">Ver planes para comunidades</a>
        </div>
      </div>
    </section>

    <section class="section section--tint">
      <div class="wrap">
        <div class="sec-head">
          <p class="kicker">Preguntas frecuentes</p>
          <h2>Preguntas sobre el punto de recarga</h2>
          <p>
            Todo el detalle técnico y normativo, en nuestra
            <a class="link" routerLink="/blog/punto-de-recarga-vehiculo-electrico-en-casa-garaje-comunitario">guía del punto de recarga</a>.
          </p>
        </div>
        <div class="faq">
          <details *ngFor="let item of faqs">
            <summary>{{ item.question }}</summary>
            <p>{{ item.answer }}</p>
          </details>
        </div>
      </div>
    </section>

    <section class="section section--ink on-dark" id="presupuesto">
      <div class="wrap form-grid">
        <div class="stack">
          <p class="kicker">Presupuesto</p>
          <h2 style="font-size: clamp(1.75rem, 1.2rem + 2.2vw, 2.75rem); letter-spacing: -0.02em">
            Pide presupuesto para tu punto de recarga
          </h2>
          <p>Te respondemos en menos de 24 horas laborables para concretar la visita.</p>
        </div>
        <app-contact-form
          variant="compact"
          service="Punto de recarga"
          message="Solicitud de presupuesto para instalar un punto de recarga de vehículo eléctrico."
        ></app-contact-form>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="cta-band on-dark">
          <div>
            <h2>¿Prefieres enviarnos fotos?</h2>
            <p>Mándanos por WhatsApp una foto del cuadro y de la plaza, y te damos una primera estimación.</p>
          </div>
          <div class="actions">
            <a class="btn btn--wa" [href]="whatsapp" target="_blank" rel="noopener">WhatsApp</a>
            <a class="btn btn--primary" href="tel:+34682047802">Llamar al {{ phoneLabel }}</a>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class PuntoRecargaPageComponent implements OnInit {
  readonly packs = packs;
  readonly extras = extras;
  readonly steps = steps;
  readonly faqs = faqs;
  readonly phoneLabel = SITE_PHONE_LABEL;
  readonly whatsapp = SITE_WHATSAPP;

  constructor(private readonly seo: SeoService) {}

  ngOnInit(): void {
    const name = "Instalación de punto de recarga para vehículo eléctrico";
    const description =
      "Instalación de punto de recarga en Vigo y Galicia con precio publicado: desde 490 € con tu cargador, desde 990 € con cargador de 7,4 kW y garaje comunitario. Legalización incluida.";

    this.seo.update({
      title: "Instalar punto de recarga en Vigo: precios",
      description,
      path: PATH,
      keywords: [
        "instalar punto de recarga precio",
        "instalación wallbox Vigo",
        "punto de recarga garaje comunitario",
        "cargador coche eléctrico casa",
      ],
      schemas: [
        this.seo.createBreadcrumbSchema(
          buildBreadcrumbItems([
            { name: "Inicio", path: "/" },
            { name: "Punto de recarga", path: PATH },
          ])
        ),
        {
          ...this.seo.createServiceSchema(name, description, PATH),
          offers: packs.map((pack) => ({
            "@type": "Offer",
            name: pack.name,
            priceCurrency: "EUR",
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: pack.price,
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
