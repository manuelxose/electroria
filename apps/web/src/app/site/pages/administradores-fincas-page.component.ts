import { CommonModule } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { RouterModule } from "@angular/router";
import { BreadcrumbsComponent } from "../components/breadcrumbs.component";
import { ContactFormComponent } from "../components/contact-form.component";
import { buildBreadcrumbItems, SITE_PHONE_LABEL, SITE_WHATSAPP } from "../content/site-content";
import { SeoService } from "../services/seo.service";

const PATH = "/administradores-de-fincas";

const benefits = [
  { title: "Un solo interlocutor", description: "Para todas tus comunidades. Sabes a quién llamar y quién responde." },
  { title: "Informes para la junta", description: "Con fotos, mediciones y prioridades. Las correcciones van en presupuesto aparte para que la junta decida con datos." },
  { title: "Averías sin perseguir a nadie", description: "Canal directo para avisos y parte de trabajo al terminar. Tú te enteras antes que los vecinos." },
  { title: "Factura por comunidad", description: "Cada comunidad recibe su factura con su CIF y su histórico de intervenciones." },
];

// Precios orientativos: Electroria debe confirmarlos antes de publicar.
const plans = [
  {
    name: "Esencial",
    price: "desde 40 €/mes",
    forWhat: "Comunidades pequeñas sin garaje o con garaje pequeño.",
    includes: [
      "Revisión anual de zonas comunes",
      "Cuadros, diferenciales, toma de tierra y alumbrado de emergencia",
      "Informe con prioridades para la junta",
      "Tarifa preferente en averías",
    ],
  },
  {
    name: "Completo",
    price: "desde 65 €/mes",
    forWhat: "Edificios con garaje, ascensor o muchas viviendas.",
    includes: [
      "Revisión semestral de zonas comunes y garaje",
      "Termografía anual de cuadros generales",
      "Prioridad en urgencias 24/7",
      "Preparación de inspecciones periódicas cuando apliquen",
    ],
  },
  {
    name: "Cartera de comunidades",
    price: "a medida",
    forWhat: "Administradores que gestionan varias fincas.",
    includes: [
      "Visitas agrupadas por rutas, con mejores condiciones",
      "Calendario conjunto de revisiones",
      "Facturación separada por comunidad",
      "Resumen periódico de toda la cartera",
    ],
  },
];

const checklist = [
  "Cuadros generales y de servicios comunes",
  "Diferenciales, magnetotérmicos y toma de tierra",
  "Alumbrado de portales, escaleras y emergencia",
  "Garaje: alumbrado, ventilación y puertas automáticas (parte eléctrica)",
  "Alimentación eléctrica de ascensor y grupo de presión",
  "Centralización de contadores",
  "Porteros y videoporteros",
];

const improvements = [
  { title: "Alumbrado LED con detectores", description: "Menos consumo en escaleras y garaje, y menos fundidos que reponer.", path: "/calculadora-ahorro-led-comunidad" },
  { title: "Recarga de coche eléctrico en el garaje", description: "Preinstalación comunitaria o puntos individuales, sin comprometer la instalación común.", path: "/punto-de-recarga" },
  { title: "Renovación de cuadros antiguos", description: "Cuadros a medida con protecciones actuales y circuitos identificados.", path: "/servicios/cuadros-electricos" },
];

const steps = [
  { title: "Visita inicial", description: "Revisamos el estado de la instalación común de cada finca y hablamos contigo de lo que necesitas." },
  { title: "Propuesta por comunidad", description: "Plan, precio e informe inicial listos para presentar en la junta." },
  { title: "Revisiones e informes", description: "Visitas programadas, con aviso a los vecinos si hay que cortar el suministro." },
  { title: "Avisos y urgencias", description: "Atención de averías con prioridad según el plan y parte de cada intervención." },
];

const faqs = [
  {
    question: "¿Qué incluye el plan y qué se paga aparte?",
    answer: "El plan cubre las revisiones, las mediciones y los informes. Las correcciones que detectemos se presupuestan aparte y no se hacen sin tu aprobación.",
  },
  {
    question: "¿Cómo lo presento en la junta?",
    answer: "Te damos una propuesta por comunidad con el estado actual de la instalación, el alcance del plan y su coste, para que la junta lo apruebe con datos.",
  },
  {
    question: "¿Las inspecciones obligatorias están cubiertas?",
    answer: "Algunas instalaciones comunes, como ciertos garajes o edificios de gran potencia, deben pasar inspecciones periódicas por un organismo de control. Comprobamos si aplica a tu finca y la preparamos para que llegue sin defectos. La inspección la realiza el organismo de control.",
  },
  {
    question: "¿Y si un vecino quiere instalar un punto de recarga?",
    answer: "En una plaza individual basta con comunicarlo a la comunidad. Lo instalamos sin afectar a la instalación común y con su propia legalización.",
  },
  {
    question: "¿En qué zonas trabajáis?",
    answer: "En el área de Vigo, Pontevedra, Santiago, A Coruña, Ourense y sus alrededores.",
  },
];

@Component({
  selector: "app-administradores-fincas-page",
  standalone: true,
  imports: [CommonModule, RouterModule, BreadcrumbsComponent, ContactFormComponent],
  template: `
    <app-breadcrumbs [items]="[{ label: 'Administradores de fincas' }]"></app-breadcrumbs>

    <section class="page-hero">
      <div class="wrap page-hero__copy">
        <p class="kicker">Para administradores de fincas</p>
        <h1>Mantenimiento eléctrico de comunidades de propietarios en Vigo y Galicia</h1>
        <p class="lead">
          Planes de mantenimiento para las zonas comunes de tus fincas: revisiones programadas, informes para la junta
          y prioridad en averías. Un electricista para toda tu cartera.
        </p>
        <div class="actions">
          <a class="btn btn--primary" href="/administradores-de-fincas#propuesta">Pedir propuesta</a>
          <a class="btn btn--line" href="tel:+34682047802">Llamar al {{ phoneLabel }}</a>
        </div>
      </div>
    </section>

    <section class="section" style="padding-top: 0">
      <div class="wrap">
        <div class="sec-head">
          <p class="kicker">Lo que resolvemos</p>
          <h2>Menos llamadas de vecinos, más control de tus fincas</h2>
        </div>
        <ol class="steps">
          <li class="step" *ngFor="let item of benefits">
            <h3>{{ item.title }}</h3>
            <p>{{ item.description }}</p>
          </li>
        </ol>
      </div>
    </section>

    <section class="section section--tint" aria-labelledby="planes">
      <div class="wrap">
        <div class="sec-head">
          <p class="kicker">Planes</p>
          <h2 id="planes">Planes de mantenimiento por comunidad</h2>
        </div>
        <div class="cols-3">
          <article class="panel stack" *ngFor="let plan of plans">
            <h3>{{ plan.name }}</h3>
            <p style="margin: 0">
              <strong style="font-size: 2rem; letter-spacing: -0.02em; font-variant-numeric: tabular-nums">{{ plan.price }}</strong>
            </p>
            <p>{{ plan.forWhat }}</p>
            <ul class="checklist">
              <li *ngFor="let item of plan.includes">{{ item }}</li>
            </ul>
            <a class="btn btn--line" href="/administradores-de-fincas#propuesta">Pedir propuesta</a>
          </article>
        </div>
        <p style="margin-top: 24px">
          Precios por comunidad, IVA no incluido. El precio final depende del tamaño de la finca y de lo que incluya; te lo damos cerrado en la propuesta.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="wrap split">
        <div class="sec-head sec-head--sm" style="margin-bottom: 0">
          <p class="kicker">Alcance</p>
          <h2>Qué revisamos en cada finca</h2>
          <p>
            Lo explicamos en detalle en nuestra
            <a class="link" routerLink="/blog/mantenimiento-electrico-comunidades-vecinos-locales-checklist">guía de mantenimiento eléctrico para comunidades</a>.
          </p>
        </div>
        <ul class="checklist">
          <li *ngFor="let item of checklist">{{ item }}</li>
        </ul>
      </div>
    </section>

    <section class="section section--tint">
      <div class="wrap">
        <div class="sec-head">
          <p class="kicker">Mejoras</p>
          <h2>Lo que suele llegar a la junta</h2>
        </div>
        <div class="cols-3">
          <article class="panel stack" *ngFor="let item of improvements">
            <h3>{{ item.title }}</h3>
            <p>{{ item.description }}</p>
            <a *ngIf="item.path" class="link" [routerLink]="item.path">Saber más</a>
          </article>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="sec-head">
          <p class="kicker">Proceso</p>
          <h2>Cómo empezamos a trabajar contigo</h2>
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
          <h2>Preguntas de administradores de fincas</h2>
        </div>
        <div class="faq">
          <details *ngFor="let item of faqs">
            <summary>{{ item.question }}</summary>
            <p>{{ item.answer }}</p>
          </details>
        </div>
      </div>
    </section>

    <section class="section section--ink on-dark" id="propuesta">
      <div class="wrap form-grid">
        <div class="stack">
          <p class="kicker">Propuesta</p>
          <h2 style="font-size: clamp(1.75rem, 1.2rem + 2.2vw, 2.75rem); letter-spacing: -0.02em">
            Pide una propuesta para tus comunidades
          </h2>
          <p>Te llamamos en menos de 24 horas laborables para conocer tu cartera y organizar la visita inicial.</p>
        </div>
        <app-contact-form
          variant="compact"
          service="Mantenimiento preventivo"
          message="Administrador de fincas: solicita propuesta de plan de mantenimiento eléctrico para comunidades."
        ></app-contact-form>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="cta-band on-dark">
          <div>
            <h2>¿Tienes una avería en una de tus fincas?</h2>
            <p>Llámanos o escríbenos por WhatsApp y la atendemos aunque todavía no tengas plan con nosotros.</p>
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
export class AdministradoresFincasPageComponent implements OnInit {
  readonly benefits = benefits;
  readonly plans = plans;
  readonly checklist = checklist;
  readonly improvements = improvements;
  readonly steps = steps;
  readonly faqs = faqs;
  readonly phoneLabel = SITE_PHONE_LABEL;
  readonly whatsapp = SITE_WHATSAPP;

  constructor(private readonly seo: SeoService) {}

  ngOnInit(): void {
    const name = "Mantenimiento eléctrico de comunidades de propietarios";
    const description =
      "Planes de mantenimiento eléctrico para comunidades de propietarios en Vigo y Galicia: revisiones de zonas comunes, informes para la junta y prioridad en averías para administradores de fincas.";

    this.seo.update({
      title: "Mantenimiento eléctrico de comunidades en Vigo",
      description,
      path: PATH,
      keywords: [
        "mantenimiento eléctrico comunidades de propietarios",
        "electricista administradores de fincas",
        "electricista comunidad de vecinos Vigo",
        "revisión eléctrica zonas comunes",
      ],
      schemas: [
        this.seo.createBreadcrumbSchema(
          buildBreadcrumbItems([
            { name: "Inicio", path: "/" },
            { name: "Administradores de fincas", path: PATH },
          ])
        ),
        {
          ...this.seo.createServiceSchema(name, description, PATH),
          audience: { "@type": "BusinessAudience", audienceType: "Administradores de fincas" },
        },
        this.seo.createFaqSchema(faqs),
      ],
    });
  }
}
