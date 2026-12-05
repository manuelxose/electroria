import { CommonModule } from "@angular/common";
import { Component, OnInit, computed, signal } from "@angular/core";
import { RouterModule } from "@angular/router";
import { BreadcrumbsComponent } from "../components/breadcrumbs.component";
import { ContactFormComponent } from "../components/contact-form.component";
import {
  FACTOR_DETECTOR_ESCALERA,
  FACTOR_DETECTOR_GARAJE,
  W_LED_ESCALERA,
  W_LED_GARAJE,
  calcularLed,
} from "../content/calculadoras";
import { formatEur, formatNum } from "../content/formato";
import { buildBreadcrumbItems } from "../content/site-content";
import { SeoService } from "../services/seo.service";

const PATH = "/calculadora-ahorro-led-comunidad";

const faqs = [
  {
    question: "¿Qué supone el cálculo?",
    answer: `Que cada punto de luz pasa a LED de unos ${W_LED_ESCALERA} W en escalera y ${W_LED_GARAJE} W en garaje. Con detectores de presencia, la escalera queda encendida la mitad de horas y el garaje un 30 %.`,
  },
  {
    question: "¿Cuánto cuesta la reforma?",
    answer: "Depende del número de puntos, del tipo de luminaria y de si hay que tocar cableado o cuadros. Te damos el presupuesto cerrado tras una visita, y puedes ponerlo aquí para ver en cuánto se amortiza.",
  },
  {
    question: "¿Hace falta aprobarlo en junta?",
    answer: "Normalmente sí, como cualquier gasto de mejora de las zonas comunes. Con este cálculo y nuestro presupuesto la junta decide con datos.",
  },
];

@Component({
  selector: "app-calculadora-led-page",
  standalone: true,
  imports: [CommonModule, RouterModule, BreadcrumbsComponent, ContactFormComponent],
  template: `
    <app-breadcrumbs [items]="[{ label: 'Calculadoras', path: '/herramientas' }, { label: 'Ahorro LED en comunidades' }]"></app-breadcrumbs>

    <section class="page-hero">
      <div class="wrap page-hero__copy">
        <p class="kicker">Calculadora para comunidades</p>
        <h1>¿Cuánto ahorra una comunidad pasando a LED con detectores?</h1>
        <p class="lead">
          Calcula el gasto actual en alumbrado de escaleras y garaje, cuánto bajaría con LED y detectores de presencia y
          en cuántos años se amortiza la reforma.
        </p>
      </div>
    </section>

    <section class="section" style="padding-top: 0">
      <div class="wrap tool">
        <div class="tool__main">
          <div class="peek" aria-hidden="true">
            <div class="peek__row">
              <span>Ahorro al año <strong>{{ eur(r().ahorroEur) }}</strong></span>
              <span><strong>{{ pct(r().ahorroParte) }}</strong> menos</span>
            </div>
          </div>

          <section class="tool-card" aria-labelledby="escalera-t">
            <h2 id="escalera-t">Escaleras y portal</h2>
            <div class="tool-row">
              <div class="field">
                <label for="plantas">Plantas</label>
                <input id="plantas" class="input" type="number" inputmode="numeric" min="0" step="1"
                  [value]="plantas()" (input)="plantas.set(+$any($event.target).value)" />
              </div>
              <div class="field">
                <label for="ppp">Puntos de luz por planta</label>
                <input id="ppp" class="input" type="number" inputmode="numeric" min="0" step="1"
                  [value]="puntosPorPlanta()" (input)="puntosPorPlanta.set(+$any($event.target).value)" />
              </div>
              <div class="field">
                <label for="we">Potencia actual por punto</label>
                <div class="input-unit">
                  <input id="we" class="input" type="number" inputmode="numeric" min="0" step="1"
                    [value]="wEscalera()" (input)="wEscalera.set(+$any($event.target).value)" />
                  <span>W</span>
                </div>
              </div>
              <div class="field">
                <label for="he">Horas encendidas al día</label>
                <div class="input-unit">
                  <input id="he" class="input" type="number" inputmode="decimal" min="0" max="24" step="0.5"
                    [value]="horasEscalera()" (input)="horasEscalera.set(+$any($event.target).value)" />
                  <span>h/día</span>
                </div>
              </div>
            </div>
          </section>

          <section class="tool-card" aria-labelledby="garaje-t">
            <div class="stack" style="gap: 4px">
              <h2 id="garaje-t">Garaje</h2>
              <p class="tool-hint">Si no hay garaje, pon 0 puntos de luz.</p>
            </div>
            <div class="tool-row">
              <div class="field">
                <label for="pg">Luminarias</label>
                <input id="pg" class="input" type="number" inputmode="numeric" min="0" step="1"
                  [value]="puntosGaraje()" (input)="puntosGaraje.set(+$any($event.target).value)" />
              </div>
              <div class="field">
                <label for="wg">Potencia actual por luminaria</label>
                <div class="input-unit">
                  <input id="wg" class="input" type="number" inputmode="numeric" min="0" step="1"
                    [value]="wGaraje()" (input)="wGaraje.set(+$any($event.target).value)" />
                  <span>W</span>
                </div>
              </div>
              <div class="field">
                <label for="hg">Horas encendidas al día</label>
                <div class="input-unit">
                  <input id="hg" class="input" type="number" inputmode="decimal" min="0" max="24" step="0.5"
                    [value]="horasGaraje()" (input)="horasGaraje.set(+$any($event.target).value)" />
                  <span>h/día</span>
                </div>
              </div>
            </div>
            <p class="tool-hint">Una pantalla con dos tubos fluorescentes de 36 W gasta unos 72 W.</p>
          </section>

          <section class="tool-card" aria-labelledby="mejora-t">
            <h2 id="mejora-t">La mejora</h2>
            <div class="check">
              <input id="det" type="checkbox" [checked]="detectores()" (change)="detectores.set(!detectores())" />
              <label for="det">Con detectores de presencia</label>
            </div>
            <div class="tool-row">
              <div class="field">
                <label for="precio">Precio de la energía de la comunidad</label>
                <div class="input-unit">
                  <input id="precio" class="input" type="number" inputmode="decimal" min="0" step="0.01"
                    [value]="precio()" (input)="precio.set(+$any($event.target).value)" />
                  <span>€/kWh</span>
                </div>
              </div>
              <div class="field">
                <label for="coste">Presupuesto de la reforma <span>(opcional)</span></label>
                <div class="input-unit">
                  <input id="coste" class="input" type="number" inputmode="numeric" min="0" step="50"
                    [value]="coste() || ''" (input)="coste.set(+$any($event.target).value)" />
                  <span>€</span>
                </div>
              </div>
            </div>
          </section>
        </div>

        <aside class="tool__aside" aria-live="polite" aria-labelledby="resultado-t">
          <p class="kicker">Resultado</p>
          <div class="stack" style="gap: 8px">
            <h2 id="resultado-t">La comunidad ahorraría {{ eur(r().ahorroEur) }} al año</h2>
            <p>{{ pct(r().ahorroParte) }} menos en el alumbrado de zonas comunes, {{ num(r().ahorroKwh) }} kWh al año.</p>
          </div>

          <div class="figures">
            <div class="figure">
              <span>Gasto actual</span>
              <strong>{{ eur(antesEur()) }}</strong>
            </div>
            <div class="figure">
              <span>{{ r().amortizacionAnios === null ? "Después" : "Se amortiza en" }}</span>
              <strong>{{ r().amortizacionAnios === null ? eur(despuesEur()) : anios(r().amortizacionAnios!) }}</strong>
            </div>
          </div>

          <div class="stack" style="gap: 12px">
            <h3 style="font-size: 1rem">Al año, antes y después</h3>
            <ul class="bars">
              <ng-container *ngFor="let z of zonas()">
                <li class="bar">
                  <span class="bar__label">{{ z.label }}, ahora</span>
                  <span class="bar__value">{{ eur(z.antes) }}</span>
                  <span class="bar__track"><i [style.width.%]="barPct(z.antes)"></i></span>
                </li>
                <li class="bar is-key">
                  <span class="bar__label">{{ z.label }}, con LED</span>
                  <span class="bar__value">{{ eur(z.despues) }}</span>
                  <span class="bar__track"><i [style.width.%]="barPct(z.despues)"></i></span>
                </li>
              </ng-container>
            </ul>
          </div>

          <p *ngIf="r().amortizacionAnios === null" class="tool-hint">Añade el presupuesto de la reforma para ver en cuántos años se amortiza.</p>

          <div class="actions">
            <a class="btn btn--primary" routerLink="/administradores-de-fincas">Ver planes para comunidades</a>
          </div>
          <p class="tool-note">
            Supuestos: LED de {{ wLedE }} W en escalera y {{ wLedG }} W en garaje; con detectores, escalera al {{ factorE }} % y garaje al {{ factorG }} % de las horas.
          </p>
        </aside>
      </div>
    </section>

    <section class="section section--tint">
      <div class="wrap">
        <div class="sec-head">
          <p class="kicker">Preguntas frecuentes</p>
          <h2>Dudas sobre el cambio a LED</h2>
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
            Llévalo a la junta con un presupuesto cerrado
          </h2>
          <p>Te enviamos tu cálculo junto a la solicitud y preparamos el presupuesto tras visitar la finca.</p>
        </div>
        <app-contact-form variant="compact" service="Eficiencia energética" [message]="leadMessage()"></app-contact-form>
      </div>
    </section>
  `,
})
export class CalculadoraLedPageComponent implements OnInit {
  readonly faqs = faqs;
  readonly eur = formatEur;
  readonly num = formatNum;
  readonly wLedE = W_LED_ESCALERA;
  readonly wLedG = W_LED_GARAJE;
  readonly factorE = FACTOR_DETECTOR_ESCALERA * 100;
  readonly factorG = FACTOR_DETECTOR_GARAJE * 100;

  readonly plantas = signal(6);
  readonly puntosPorPlanta = signal(2);
  readonly wEscalera = signal(40);
  readonly horasEscalera = signal(5);
  readonly puntosGaraje = signal(12);
  readonly wGaraje = signal(72);
  readonly horasGaraje = signal(12);
  readonly detectores = signal(true);
  readonly precio = signal(0.18);
  readonly coste = signal(0);

  readonly r = computed(() =>
    calcularLed({
      plantas: this.plantas(),
      puntosPorPlanta: this.puntosPorPlanta(),
      wEscalera: this.wEscalera(),
      horasEscalera: this.horasEscalera(),
      puntosGaraje: this.puntosGaraje(),
      wGaraje: this.wGaraje(),
      horasGaraje: this.horasGaraje(),
      detectores: this.detectores(),
      precioKwh: this.precio(),
      coste: this.coste(),
    })
  );

  readonly antesEur = computed(() => this.r().escalera.antesEur + this.r().garaje.antesEur);
  readonly despuesEur = computed(() => this.r().escalera.despuesEur + this.r().garaje.despuesEur);

  readonly zonas = computed(() =>
    [
      { label: "Escaleras", antes: this.r().escalera.antesEur, despues: this.r().escalera.despuesEur },
      { label: "Garaje", antes: this.r().garaje.antesEur, despues: this.r().garaje.despuesEur },
    ].filter((z) => z.antes > 0)
  );

  readonly leadMessage = computed(
    () =>
      `Calculadora LED comunidad: ${this.plantas()} plantas, ${this.puntosGaraje()} luminarias de garaje. ` +
      `Ahorro estimado ${formatEur(this.r().ahorroEur)}/año. Interesado en presupuesto de LED y detectores.`
  );

  constructor(private readonly seo: SeoService) {}

  barPct(valor: number): number {
    const max = Math.max(...this.zonas().map((z) => z.antes), 0);
    return max ? (valor / max) * 100 : 0;
  }

  pct(parte: number): string {
    return `${Math.round(parte * 100)} %`;
  }

  anios(n: number): string {
    return n < 1 ? "menos de 1 año" : `${formatNum(n)} años`;
  }

  ngOnInit(): void {
    this.seo.update({
      title: "Ahorro LED en comunidades de vecinos",
      description:
        "Calcula cuánto ahorra una comunidad de propietarios al cambiar el alumbrado de escaleras y garaje a LED con detectores de presencia, y en cuánto se amortiza.",
      path: PATH,
      keywords: [
        "ahorro LED comunidad de vecinos",
        "cambiar alumbrado garaje a LED",
        "detectores de presencia escalera ahorro",
        "calculadora ahorro LED",
      ],
      schemas: [
        this.seo.createBreadcrumbSchema(
          buildBreadcrumbItems([
            { name: "Inicio", path: "/" },
            { name: "Calculadoras", path: "/herramientas" },
            { name: "Ahorro LED en comunidades", path: PATH },
          ])
        ),
        this.seo.createFaqSchema(faqs),
      ],
    });
  }
}
