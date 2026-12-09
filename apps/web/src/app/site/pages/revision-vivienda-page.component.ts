import { CommonModule } from "@angular/common";
import { Component, OnInit, computed, signal } from "@angular/core";
import { RouterModule } from "@angular/router";
import { BreadcrumbsComponent } from "../components/breadcrumbs.component";
import { ContactFormComponent } from "../components/contact-form.component";
import { evaluarSenales, senalesInstalacion, type NivelRevision } from "../content/calculadoras";
import { buildBreadcrumbItems, SITE_PHONE_LABEL, SITE_WHATSAPP } from "../content/site-content";
import { SeoService } from "../services/seo.service";

const PATH = "/revision-instalacion-electrica-vivienda";

// Precios orientativos de mercado: Electroria debe confirmarlos antes de publicar.
const packs = [
  {
    name: "Revisión de vivienda",
    price: 95,
    forWhat: "Para saber en qué estado está tu instalación. Piso o casa hasta 120 m².",
    includes: [
      "Inspección del cuadro y las protecciones",
      "Prueba de disparo del diferencial",
      "Medición de la toma de tierra",
      "Enchufes, mecanismos, baño y cocina",
      "Informe con fotos y lo urgente marcado",
    ],
  },
  {
    name: "Revisión + presupuesto de adecuación",
    price: 145,
    forWhat: "Si vas a reformar o quieres poner la instalación al día.",
    includes: [
      "Todo lo de la revisión de vivienda",
      "Medición del aislamiento de cada circuito",
      "Secciones de cable frente a los automáticos",
      "Presupuesto cerrado de la adecuación, por fases",
    ],
  },
  {
    name: "Revisión para compraventa o alquiler",
    price: 175,
    forWhat: "Antes de firmar, para comprador, vendedor o propietario.",
    includes: [
      "Todo lo de la revisión de vivienda",
      "Comprobación del boletín y la potencia admisible",
      "Estimación del coste de adecuar la instalación",
      "Informe entregado en 48 horas",
    ],
  },
];

const informe = [
  { prioridad: "Urgente", texto: "El diferencial no dispara en la prueba" },
  { prioridad: "Urgente", texto: "Enchufes del baño sin toma de tierra" },
  { prioridad: "Recomendable", texto: "Horno y placa en el mismo circuito de 16 A" },
  { prioridad: "Recomendable", texto: "Cuadro sin protección contra sobretensiones" },
  { prioridad: "Mejora", texto: "Faltan enchufes en salón y dormitorios" },
];

const steps = [
  { title: "Nos cuentas tu caso", description: "Año aproximado de la vivienda, metros y qué notas. Una foto del cuadro por WhatsApp ayuda mucho." },
  { title: "Visita de revisión", description: "Entre una y dos horas en un piso medio. Para algunas medidas cortamos la luz unos minutos." },
  { title: "Informe", description: "Te enviamos el informe con fotos y cada punto clasificado: urgente, recomendable o mejora." },
  { title: "Adecuación, si quieres", description: "Si hay que arreglar algo, precio cerrado y por fases, empezando por lo urgente. Nada se hace sin tu aprobación." },
];

const veredictos: Record<NivelRevision, { tag: string; titulo: string; texto: string }> = {
  urgente: {
    tag: "Prioridad alta",
    titulo: "Revísala cuanto antes",
    texto: "Has marcado al menos una señal de riesgo de incendio o descarga. No esperes a la reforma: la revisión te dice qué es urgente y cuánto cuesta arreglarlo.",
  },
  recomendable: {
    tag: "Recomendable",
    titulo: "Te conviene revisarla",
    texto: "No hay señales de riesgo inmediato, pero sí motivos para comprobar el estado de la instalación antes de que den problemas.",
  },
  "sin-senales": {
    tag: "Sin señales",
    titulo: "No marcas señales de alarma",
    texto: "Bien. Aun así, una instalación antigua puede tener fallos que no se ven, como una toma de tierra deficiente o un diferencial que no dispara.",
  },
};

const faqs = [
  {
    question: "¿Es obligatorio revisar la instalación de una vivienda?",
    answer: "En una vivienda no hay una inspección periódica obligatoria. Revisarla es voluntario, y es la única forma de saber en qué estado está. Algunos trámites, como subir la potencia o dar de alta la luz, sí pueden pedir un boletín actualizado.",
  },
  {
    question: "¿La revisión sirve como boletín eléctrico?",
    answer: "No. La revisión es un diagnóstico para ti. El boletín (CIE) es el certificado oficial que se registra ante la Xunta. Si lo necesitas, lo hacemos con su propio precio cerrado.",
  },
  {
    question: "¿Y si hay que arreglar algo?",
    answer: "Te damos un presupuesto cerrado y por fases, empezando por lo urgente. Puedes hacerlo con nosotros o con quien quieras: el informe es tuyo.",
  },
  {
    question: "¿Renovar la instalación obliga a hacer obra?",
    answer: "No siempre. Muchas veces se pueden pasar cables nuevos por los tubos existentes. Cuando no se puede, se abren las rozas mínimas y se repasan.",
  },
  {
    question: "¿Qué incluye el precio?",
    answer: "La visita, las mediciones y el informe indicados en cada opción, con IVA aparte. Para casas de más de 120 m² o con varias plantas te damos precio antes de ir.",
  },
  {
    question: "¿En qué zonas trabajáis?",
    answer: "En el área de Vigo, Pontevedra, Santiago, A Coruña, Ourense y sus alrededores.",
  },
];

@Component({
  selector: "app-revision-vivienda-page",
  standalone: true,
  imports: [CommonModule, RouterModule, BreadcrumbsComponent, ContactFormComponent],
  template: `
    <app-breadcrumbs [items]="[{ label: 'Revisión de vivienda antigua' }]"></app-breadcrumbs>

    <section class="page-hero">
      <div class="wrap page-hero__copy">
        <p class="kicker">Precio cerrado</p>
        <h1>Revisión de la instalación eléctrica de tu vivienda antigua</h1>
        <p class="lead">
          Comprobamos cuadro, diferencial, toma de tierra y circuitos, y te entregamos un informe con fotos que separa
          lo urgente de lo que puede esperar. En Vigo y Galicia.
        </p>
        <div class="actions">
          <a class="btn btn--primary" href="/revision-instalacion-electrica-vivienda#reservar">Pedir revisión</a>
          <a class="btn btn--line" href="/revision-instalacion-electrica-vivienda#senales">¿La necesito?</a>
        </div>
      </div>
    </section>

    <section class="section" style="padding-top: 0" aria-labelledby="precios">
      <div class="wrap">
        <div class="sec-head">
          <p class="kicker">Precios</p>
          <h2 id="precios">Cuánto cuesta revisar la instalación</h2>
        </div>
        <div class="cols-3">
          <article class="panel stack" *ngFor="let pack of packs">
            <h3>{{ pack.name }}</h3>
            <p style="margin: 0">
              <strong style="font-size: 2.25rem; letter-spacing: -0.02em; font-variant-numeric: tabular-nums">{{ pack.price }} €</strong>
              <span> + IVA</span>
            </p>
            <p>{{ pack.forWhat }}</p>
            <ul class="checklist">
              <li *ngFor="let item of pack.includes">{{ item }}</li>
            </ul>
            <a class="btn btn--line" href="/revision-instalacion-electrica-vivienda#reservar">Pedir esta revisión</a>
          </article>
        </div>
      </div>
    </section>

    <section class="section section--tint" id="senales" aria-labelledby="senales-t">
      <div class="wrap tool">
        <div class="tool__main">
          <div class="sec-head sec-head--sm" style="margin-bottom: 0">
            <p class="kicker">Autoevaluación</p>
            <h2 id="senales-t">¿Tu instalación da señales?</h2>
            <p>Marca lo que reconozcas en tu casa.</p>
          </div>
          <fieldset class="tool-group">
            <legend class="sr-only">Señales de la instalación</legend>
            <div class="opt-grid">
              <label class="opt opt--text" *ngFor="let s of senales" [class.is-on]="marcada(s.id)">
                <input type="checkbox" [checked]="marcada(s.id)" (change)="alternar(s.id)" />
                <span class="opt__name">{{ s.label }}</span>
              </label>
            </div>
          </fieldset>
        </div>

        <aside class="tool__aside" aria-live="polite">
          <div class="verdict-doc" [attr.data-nivel]="dataNivel()">
            <div class="verdict-doc__head">
              <span>Estado de la instalación</span>
              <span>{{ resultado().total }} de {{ senales.length }} señales</span>
            </div>
            <span class="tag">{{ veredicto().tag }}</span>
            <h2>{{ veredicto().titulo }}</h2>
            <p>{{ veredicto().texto }}</p>
          </div>
          <div class="actions">
            <a class="btn" [class.btn--primary]="resultado().total > 0" [class.btn--line]="resultado().total === 0" href="/revision-instalacion-electrica-vivienda#reservar">
              Pedir revisión
            </a>
          </div>
          <p class="tool-note">Orientativo. Solo una revisión con mediciones dice el estado real de la instalación.</p>
        </aside>
      </div>
    </section>

    <section class="section">
      <div class="wrap split">
        <div class="sec-head sec-head--sm" style="margin-bottom: 0">
          <p class="kicker">El informe</p>
          <h2>Lo que te llevas</h2>
          <p>
            Cada punto con su foto y su prioridad, para que decidas qué arreglar primero. Si te hace falta además el
            certificado oficial, mira el <a class="link" routerLink="/boletin-electrico">boletín eléctrico con precio cerrado</a>.
          </p>
        </div>
        <div class="verdict-doc">
          <div class="verdict-doc__head">
            <span>Informe de revisión · ejemplo</span>
            <span>Piso de 1978</span>
          </div>
          <ul class="report-list">
            <li *ngFor="let fila of informe" [attr.data-prioridad]="fila.prioridad">
              <span class="tag">{{ fila.prioridad }}</span>
              <span>{{ fila.texto }}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section class="section" style="padding-top: 0">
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
          <h2>¿Vas a subir la potencia?</h2>
          <p>Con una instalación antigua, la distribuidora puede pedir un boletín actualizado. Compruébalo antes.</p>
          <a class="link" routerLink="/necesito-boletin-electrico">Hacer el test del boletín</a>
          <a class="link" routerLink="/calculadora-potencia">Calcular la potencia que necesitas</a>
        </div>
        <div class="panel stack">
          <h2>¿Diriges una comunidad?</h2>
          <p>Las zonas comunes también envejecen. Revisamos cuadros, escaleras y garajes con un plan de mantenimiento.</p>
          <a class="link" routerLink="/administradores-de-fincas">Ver planes para comunidades</a>
        </div>
      </div>
    </section>

    <section class="section section--tint">
      <div class="wrap">
        <div class="sec-head">
          <p class="kicker">Preguntas frecuentes</p>
          <h2>Preguntas sobre la revisión</h2>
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
            Pide la revisión de tu vivienda
          </h2>
          <p>Te llamamos en menos de 24 horas laborables para fijar la visita.</p>
        </div>
        <app-contact-form variant="compact" service="Revisión de instalación" [message]="leadMessage()"></app-contact-form>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="cta-band on-dark">
          <div>
            <h2>¿Prefieres enviarnos una foto?</h2>
            <p>Mándanos por WhatsApp una foto del cuadro y te decimos qué revisión encaja.</p>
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
export class RevisionViviendaPageComponent implements OnInit {
  readonly packs = packs;
  readonly informe = informe;
  readonly steps = steps;
  readonly faqs = faqs;
  readonly senales = senalesInstalacion;
  readonly phoneLabel = SITE_PHONE_LABEL;
  readonly whatsapp = SITE_WHATSAPP;

  readonly marcadas = signal<string[]>([]);
  readonly resultado = computed(() => evaluarSenales(this.marcadas()));
  readonly veredicto = computed(() => veredictos[this.resultado().nivel]);
  // Reutiliza los acentos de .verdict-doc: si = tinta, no = verde.
  readonly dataNivel = computed(() => ({ urgente: "si", recomendable: "probable", "sin-senales": "no" })[this.resultado().nivel]);

  readonly leadMessage = computed(() => {
    const marcadas = this.senales.filter((s) => this.marcada(s.id)).map((s) => s.label.toLowerCase());
    const base = "Solicitud de revisión de la instalación eléctrica de una vivienda.";
    return marcadas.length ? `${base} Señales marcadas: ${marcadas.join("; ")}.` : base;
  });

  constructor(private readonly seo: SeoService) {}

  marcada(id: string): boolean {
    return this.marcadas().includes(id);
  }

  alternar(id: string): void {
    this.marcadas.update((m) => (m.includes(id) ? m.filter((x) => x !== id) : [...m, id]));
  }

  ngOnInit(): void {
    const name = "Revisión de instalación eléctrica en vivienda antigua";
    const description =
      "Revisión de la instalación eléctrica de viviendas antiguas en Vigo y Galicia con precio cerrado: cuadro, diferencial, toma de tierra y circuitos, con informe y prioridades. Desde 95 €.";

    this.seo.update({
      title: "Revisión de instalación eléctrica en vivienda antigua",
      description,
      path: PATH,
      keywords: [
        "revisión instalación eléctrica vivienda",
        "revisión instalación eléctrica antigua precio",
        "revisar instalación eléctrica piso Vigo",
        "informe instalación eléctrica compraventa",
      ],
      schemas: [
        this.seo.createBreadcrumbSchema(
          buildBreadcrumbItems([
            { name: "Inicio", path: "/" },
            { name: "Revisión de vivienda antigua", path: PATH },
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
              price: pack.price,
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
