import { CommonModule } from "@angular/common";
import { Component, OnInit, computed, signal } from "@angular/core";
import { RouterModule } from "@angular/router";
import { BreadcrumbsComponent } from "../components/breadcrumbs.component";
import { ContactFormComponent } from "../components/contact-form.component";
import {
  evaluarBoletin,
  type NivelBoletin,
  type RespuestasBoletin,
  type TarifaBoletin,
} from "../content/calculadoras";
import { buildBreadcrumbItems } from "../content/site-content";
import { SeoService } from "../services/seo.service";

const PATH = "/necesito-boletin-electrico";

type Clave = keyof RespuestasBoletin;

const preguntas: { clave: Clave; titulo: string; opciones: { valor: string; label: string }[]; soloPotencia?: boolean }[] = [
  {
    clave: "motivo",
    titulo: "¿Qué necesitas hacer?",
    opciones: [
      { valor: "alta", label: "Dar de alta la luz por primera vez" },
      { valor: "baja", label: "Reactivar un suministro dado de baja" },
      { valor: "potencia", label: "Subir la potencia" },
      { valor: "titular", label: "Cambiar de titular" },
      { valor: "reforma", label: "Reformar la instalación" },
      { valor: "actividad", label: "Abrir un local o cambiar de actividad" },
    ],
  },
  {
    clave: "inmueble",
    titulo: "¿Qué tipo de inmueble es?",
    opciones: [
      { valor: "vivienda", label: "Vivienda" },
      { valor: "local", label: "Local" },
      { valor: "garaje", label: "Garaje o trastero" },
      { valor: "nave", label: "Nave" },
    ],
  },
  {
    clave: "superaMaxima",
    titulo: "¿La nueva potencia supera la máxima admisible de tu boletín?",
    soloPotencia: true,
    opciones: [
      { valor: "si", label: "Sí" },
      { valor: "no", label: "No" },
      { valor: "nose", label: "No lo sé" },
    ],
  },
  {
    clave: "antigua",
    titulo: "¿La instalación tiene más de 20 años?",
    opciones: [
      { valor: "si", label: "Sí" },
      { valor: "no", label: "No" },
      { valor: "nose", label: "No lo sé" },
    ],
  },
  {
    clave: "tieneBoletin",
    titulo: "¿Tienes el boletín actual a mano?",
    opciones: [
      { valor: "si", label: "Sí" },
      { valor: "no", label: "No" },
      { valor: "nose", label: "No lo sé" },
    ],
  },
];

const tarifas: Record<TarifaBoletin, string> = {
  vivienda: "Vivienda sin obras",
  potencia: "Aumento de potencia",
  local: "Local comercial",
};

const etiquetas: Record<NivelBoletin, string> = {
  si: "Necesario",
  probable: "Probable",
  depende: "Depende",
  no: "No necesario",
};

const faqs = [
  {
    question: "¿Este test sustituye a la revisión de un instalador?",
    answer: "No. Te orienta según los casos habituales, pero cada distribuidora tiene sus procedimientos. Para confirmarlo, revisamos tu instalación y tu documentación.",
  },
  {
    question: "¿Dónde veo la potencia máxima admisible?",
    answer: "En tu boletín o certificado de instalación eléctrica, en el apartado de características de la instalación.",
  },
  {
    question: "¿Por qué importa la antigüedad?",
    answer: "Con instalaciones antiguas, la distribuidora puede pedir un certificado actualizado antes de aceptar cambios en el suministro.",
  },
];

@Component({
  selector: "app-necesito-boletin-page",
  standalone: true,
  imports: [CommonModule, RouterModule, BreadcrumbsComponent, ContactFormComponent],
  template: `
    <app-breadcrumbs [items]="[{ label: 'Calculadoras', path: '/herramientas' }, { label: '¿Necesito boletín?' }]"></app-breadcrumbs>

    <section class="page-hero">
      <div class="wrap page-hero__copy">
        <p class="kicker">Test gratuito</p>
        <h1>¿Necesito boletín eléctrico?</h1>
        <p class="lead">
          Responde unas preguntas sobre lo que quieres hacer y te decimos si te hace falta el certificado de instalación
          (CIE) y qué tarifa encaja con tu caso.
        </p>
      </div>
    </section>

    <section class="section" style="padding-top: 0">
      <div class="wrap tool">
        <div class="tool__main">
          <section class="tool-card" aria-label="Preguntas">
            <fieldset class="tool-group" *ngFor="let p of visibles(); let i = index">
              <legend>{{ i + 1 }}. {{ p.titulo }}</legend>
              <div [class]="p.opciones.length > 4 ? 'opt-grid' : 'seg seg--block'">
                <label
                  *ngFor="let o of p.opciones"
                  [class.opt]="p.opciones.length > 4"
                  [class.opt--text]="p.opciones.length > 4"
                  [class.is-on]="respuestas()[p.clave] === o.valor"
                >
                  <input type="radio" [name]="p.clave" [checked]="respuestas()[p.clave] === o.valor" (change)="responder(p.clave, o.valor)" />
                  <span class="opt__name">{{ o.label }}</span>
                </label>
              </div>
            </fieldset>
          </section>
        </div>

        <aside class="tool__aside" aria-live="polite" aria-labelledby="resultado-t">
          <p class="kicker">Resultado</p>

          <ng-container *ngIf="veredicto() as v; else pendiente">
            <div class="verdict-doc" [attr.data-nivel]="v.nivel">
              <div class="verdict-doc__head">
                <span>Certificado de instalación (CIE)</span>
                <span>Orientativo</span>
              </div>
              <span class="tag">{{ etiqueta(v.nivel) }}</span>
              <h2 id="resultado-t">{{ v.titulo }}</h2>
              <p>{{ v.explicacion }}</p>
              <p *ngIf="v.tarifa">
                Encaja con la tarifa <strong>{{ tarifa(v.tarifa) }}</strong>.
                <a class="link" routerLink="/boletin-electrico">Ver precio</a>
              </p>
              <p *ngIf="!v.tarifa">Tu caso necesita presupuesto a medida.</p>
            </div>
            <div class="actions">
              <a class="btn" [class.btn--primary]="v.nivel !== 'no'" [class.btn--line]="v.nivel === 'no'" href="/necesito-boletin-electrico#reservar">
                {{ v.nivel === "no" ? "Consultar igualmente" : "Pedir cita para el boletín" }}
              </a>
            </div>
          </ng-container>

          <ng-template #pendiente>
            <div class="stack" style="gap: 8px">
              <h2 id="resultado-t">Responde las preguntas</h2>
              <p>Llevas {{ respondidas() }} de {{ visibles().length }}.</p>
            </div>
            <div class="bar__track" aria-hidden="true">
              <i [style.width.%]="(respondidas() / visibles().length) * 100"></i>
            </div>
          </ng-template>

          <p class="tool-note">
            Orientación general. Más detalle en la
            <a class="link" routerLink="/blog/boletin-electrico-cie-que-es-cuando-hace-falta">guía del boletín eléctrico</a>.
          </p>
        </aside>
      </div>
    </section>

    <section class="section section--tint">
      <div class="wrap">
        <div class="sec-head">
          <p class="kicker">Preguntas frecuentes</p>
          <h2>Dudas sobre el boletín</h2>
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
            Te lo confirmamos y nos encargamos
          </h2>
          <p>Enviamos tus respuestas con la solicitud y te llamamos en menos de 24 horas laborables.</p>
        </div>
        <app-contact-form variant="compact" service="Boletín eléctrico (CIE)" [message]="leadMessage()"></app-contact-form>
      </div>
    </section>
  `,
})
export class NecesitoBoletinPageComponent implements OnInit {
  readonly faqs = faqs;
  readonly respuestas = signal<RespuestasBoletin>({});

  readonly visibles = computed(() =>
    preguntas.filter((p) => !p.soloPotencia || this.respuestas().motivo === "potencia")
  );
  readonly respondidas = computed(() => this.visibles().filter((p) => this.respuestas()[p.clave]).length);
  readonly veredicto = computed(() => evaluarBoletin(this.respuestas()));

  readonly leadMessage = computed(() => {
    const v = this.veredicto();
    const resumen = this.visibles()
      .map((p) => `${p.titulo} ${p.opciones.find((o) => o.valor === this.respuestas()[p.clave])?.label ?? "-"}`)
      .join(" ");
    return `Test ¿necesito boletín?: ${v ? v.titulo : "sin terminar"}. ${resumen}`;
  });

  constructor(private readonly seo: SeoService) {}

  responder(clave: Clave, valor: string): void {
    this.respuestas.update((r) => {
      const siguiente = { ...r, [clave]: valor } as RespuestasBoletin;
      if (clave === "motivo" && valor !== "potencia") delete siguiente.superaMaxima;
      return siguiente;
    });
  }

  etiqueta(nivel: NivelBoletin): string {
    return etiquetas[nivel];
  }

  tarifa(t: TarifaBoletin): string {
    return tarifas[t];
  }

  ngOnInit(): void {
    this.seo.update({
      title: "¿Necesito boletín eléctrico? Test",
      description:
        "Test gratuito para saber si necesitas boletín eléctrico (CIE) para dar de alta la luz, subir la potencia, cambiar de titular, reformar o abrir un local.",
      path: PATH,
      keywords: [
        "necesito boletín eléctrico",
        "cuándo hace falta boletín eléctrico",
        "boletín para subir potencia",
        "boletín cambio de titular",
      ],
      schemas: [
        this.seo.createBreadcrumbSchema(
          buildBreadcrumbItems([
            { name: "Inicio", path: "/" },
            { name: "Calculadoras", path: "/herramientas" },
            { name: "¿Necesito boletín?", path: PATH },
          ])
        ),
        this.seo.createFaqSchema(faqs),
      ],
    });
  }
}
