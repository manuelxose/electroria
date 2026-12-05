import { CommonModule } from "@angular/common";
import { Component, OnInit, computed, signal } from "@angular/core";
import { RouterModule } from "@angular/router";
import { BreadcrumbsComponent } from "../components/breadcrumbs.component";
import { ContactFormComponent } from "../components/contact-form.component";
import { IconComponent } from "../components/icon.component";
import { aparatosConsumo, calcularConsumo, kwhMesAparato, type AparatoConsumo } from "../content/calculadoras";
import { formatEur, formatEurCent, formatNum } from "../content/formato";
import { buildBreadcrumbItems } from "../content/site-content";
import { SeoService } from "../services/seo.service";

const PATH = "/calculadora-consumo-electrodomesticos";

const faqs = [
  {
    question: "¿De dónde salen los consumos?",
    answer: "Son valores típicos de aparatos domésticos actuales. Un aparato antiguo o de clase energética baja puede gastar bastante más. La potencia viene en su etiqueta o en el manual.",
  },
  {
    question: "¿Qué precio de la energía pongo?",
    answer: "El precio medio del kWh de tu factura, con impuestos. Si tienes discriminación horaria, usa una media de tus periodos.",
  },
  {
    question: "¿Por qué no coincide con mi factura?",
    answer: "La factura suma además el término de potencia, el alquiler del contador y los impuestos fijos. Esta calculadora solo estima la energía que gasta cada aparato.",
  },
  {
    question: "¿Cómo puedo gastar menos?",
    answer: "Empieza por el aparato que encabeza la lista: suele concentrar buena parte del gasto. Mover lavadoras, lavavajillas y termo a horas valle también ayuda si tu tarifa lo premia.",
  },
];

@Component({
  selector: "app-calculadora-consumo-page",
  standalone: true,
  imports: [CommonModule, RouterModule, BreadcrumbsComponent, ContactFormComponent, IconComponent],
  template: `
    <app-breadcrumbs [items]="[{ label: 'Calculadoras', path: '/herramientas' }, { label: 'Consumo de electrodomésticos' }]"></app-breadcrumbs>

    <section class="page-hero">
      <div class="wrap page-hero__copy">
        <p class="kicker">Calculadora gratuita</p>
        <h1>¿Cuánto gasta cada electrodoméstico al mes?</h1>
        <p class="lead">
          Ajusta las horas o los usos de cada aparato y mira cuánta energía consume, cuánto te cuesta y cuál es el que
          más pesa en tu factura.
        </p>
      </div>
    </section>

    <section class="section" style="padding-top: 0">
      <div class="wrap tool">
        <div class="tool__main">
          <div class="peek" aria-hidden="true">
            <div class="peek__row">
              <span>Al mes <strong>{{ eur(r().totalMes) }}</strong></span>
              <span>Al año <strong>{{ eur(r().totalAnio) }}</strong></span>
            </div>
          </div>

          <section class="tool-card" aria-labelledby="precio-t">
            <h2 id="precio-t">Tu precio de la luz</h2>
            <div class="field">
              <label for="precio">Precio medio de la energía</label>
              <div class="input-unit">
                <input id="precio" class="input" type="number" inputmode="decimal" min="0" step="0.01"
                  [value]="precio()" (input)="precio.set(+$any($event.target).value)" />
                <span>€/kWh</span>
              </div>
              <p class="tool-hint">Viene en tu factura. Si no lo sabes, deja 0,15.</p>
            </div>
          </section>

          <section class="tool-card" aria-labelledby="aparatos-t">
            <div class="stack" style="gap: 4px">
              <h2 id="aparatos-t">Tus aparatos</h2>
              <p class="tool-hint">Pon 0 en lo que no tengas. Los valores de partida son los de una casa típica.</p>
            </div>
            <div class="usage">
              <div class="usage__row" *ngFor="let a of aparatos" [class.is-off]="!valor(a.id)">
                <app-icon [name]="a.icon"></app-icon>
                <div>
                  <label class="usage__name" [for]="'u-' + a.id">{{ a.label }}</label>
                  <span class="usage__meta">{{ meta(a) }} · {{ cent(coste(a)) }}/mes</span>
                </div>
                <div class="input-unit" *ngIf="a.modo !== 'anual'; else incluido">
                  <input [id]="'u-' + a.id" class="input" type="number" inputmode="decimal" min="0"
                    [max]="a.modo === 'horas' ? 24 : 28" [step]="a.modo === 'horas' ? 0.5 : 1"
                    [value]="valor(a.id)" (input)="set(a.id, +$any($event.target).value)" />
                  <span>{{ a.modo === "horas" ? "h/día" : "usos/sem" }}</span>
                </div>
                <ng-template #incluido>
                  <div class="check">
                    <input [id]="'u-' + a.id" type="checkbox" [checked]="valor(a.id) > 0" (change)="set(a.id, valor(a.id) ? 0 : 1)" />
                    <span>Lo tengo</span>
                  </div>
                </ng-template>
              </div>
            </div>
          </section>
        </div>

        <aside class="tool__aside" aria-live="polite" aria-labelledby="resultado-t">
          <p class="kicker">Resultado</p>
          <div class="stack" style="gap: 8px">
            <h2 id="resultado-t">{{ eur(r().totalMes) }} al mes en estos aparatos</h2>
            <p>{{ eur(r().totalAnio) }} al año y {{ num(r().totalKwhMes) }} kWh al mes, sin contar el término de potencia.</p>
          </div>

          <div class="stack" style="gap: 12px" *ngIf="r().filas.length">
            <h3 style="font-size: 1rem">De más a menos</h3>
            <ul class="bars">
              <li class="bar" *ngFor="let f of r().filas; let first = first" [class.is-key]="first">
                <span class="bar__label">{{ f.aparato.label }}</span>
                <span class="bar__value">{{ eur(f.euroMes) }} · {{ pct(f.parte) }}</span>
                <span class="bar__track"><i [style.width.%]="(f.kwhMes / r().filas[0].kwhMes) * 100"></i></span>
              </li>
            </ul>
          </div>

          <div class="stack" style="gap: 8px" *ngIf="r().filas[0] as top">
            <h3 style="font-size: 1rem">Por dónde empezar: {{ top.aparato.label.toLowerCase() }}</h3>
            <p>{{ top.aparato.consejo }}</p>
          </div>

          <div class="actions">
            <a class="btn btn--primary" routerLink="/servicios/eficiencia-energetica">Ver eficiencia energética</a>
          </div>
          <p>¿Pagas de más por potencia? Compruébalo con la <a class="link" routerLink="/calculadora-potencia">calculadora de potencia</a>.</p>
          <p class="tool-note">Estimación con consumos típicos. Para medir el consumo real de tu casa hacemos una auditoría energética.</p>
        </aside>
      </div>
    </section>

    <section class="section section--tint">
      <div class="wrap">
        <div class="sec-head">
          <p class="kicker">Preguntas frecuentes</p>
          <h2>Dudas sobre el consumo de los aparatos</h2>
        </div>
        <div class="faq">
          <details *ngFor="let item of faqs">
            <summary>{{ item.question }}</summary>
            <p>{{ item.answer }}</p>
          </details>
        </div>
      </div>
    </section>

    <section class="section section--ink on-dark" id="asesoramiento">
      <div class="wrap form-grid">
        <div class="stack">
          <p class="kicker">Ahorro</p>
          <h2 style="font-size: clamp(1.75rem, 1.2rem + 2.2vw, 2.75rem); letter-spacing: -0.02em">
            ¿Quieres saber dónde se te va la luz?
          </h2>
          <p>Te enviamos tu cálculo junto a la solicitud y te proponemos una revisión de consumo e instalación.</p>
        </div>
        <app-contact-form variant="compact" service="Eficiencia energética" [message]="leadMessage()"></app-contact-form>
      </div>
    </section>
  `,
})
export class CalculadoraConsumoPageComponent implements OnInit {
  readonly aparatos = aparatosConsumo;
  readonly faqs = faqs;
  readonly eur = formatEur;
  readonly cent = formatEurCent;
  readonly num = formatNum;

  readonly precio = signal(0.15);
  readonly valores = signal<Record<string, number>>(
    Object.fromEntries(aparatosConsumo.map((a) => [a.id, a.porDefecto]))
  );

  readonly r = computed(() => calcularConsumo(this.valores(), this.precio()));

  readonly leadMessage = computed(() => {
    const top = this.r().filas.slice(0, 3).map((f) => `${f.aparato.label} ${formatEur(f.euroMes)}/mes`);
    return `Calculadora de consumo: ${formatEur(this.r().totalMes)}/mes estimados. Mayores consumos: ${top.join(", ")}.`;
  });

  constructor(private readonly seo: SeoService) {}

  valor(id: string): number {
    return this.valores()[id] ?? 0;
  }

  set(id: string, valor: number): void {
    this.valores.update((v) => ({ ...v, [id]: Number.isFinite(valor) && valor > 0 ? valor : 0 }));
  }

  coste(a: AparatoConsumo): number {
    const precio = Number.isFinite(this.precio()) && this.precio() > 0 ? this.precio() : 0;
    return kwhMesAparato(a, this.valor(a.id)) * precio;
  }

  meta(a: AparatoConsumo): string {
    if (a.modo === "horas") return `${formatNum(a.w ?? 0)} W`;
    if (a.modo === "usos") return `${formatNum(a.kwhUso ?? 0)} kWh por uso`;
    return `${formatNum(a.kwhAnio ?? 0)} kWh al año`;
  }

  pct(parte: number): string {
    return `${Math.round(parte * 100)} %`;
  }

  ngOnInit(): void {
    this.seo.update({
      title: "Cuánto consume cada electrodoméstico",
      description:
        "Calcula cuánto consume y cuánto cuesta al mes cada electrodoméstico de tu casa, cuál gasta más y por dónde empezar a ahorrar en la factura de la luz.",
      path: PATH,
      keywords: [
        "cuánto consume un electrodoméstico",
        "calculadora consumo eléctrico",
        "consumo termo eléctrico al mes",
        "qué aparato gasta más luz",
      ],
      schemas: [
        this.seo.createBreadcrumbSchema(
          buildBreadcrumbItems([
            { name: "Inicio", path: "/" },
            { name: "Calculadoras", path: "/herramientas" },
            { name: "Consumo de electrodomésticos", path: PATH },
          ])
        ),
        this.seo.createFaqSchema(faqs),
      ],
    });
  }
}
