import { CommonModule } from "@angular/common";
import { Component, OnInit, computed, signal } from "@angular/core";
import { RouterModule } from "@angular/router";
import { BreadcrumbsComponent } from "../components/breadcrumbs.component";
import { ContactFormComponent } from "../components/contact-form.component";
import { calcularCargaCoche, tiposCoche } from "../content/calculadoras";
import { formatEur, formatEurCent, formatKw, formatNum } from "../content/formato";
import { buildBreadcrumbItems } from "../content/site-content";
import { SeoService } from "../services/seo.service";

const PATH = "/calculadora-carga-coche-electrico";

const faqs = [
  {
    question: "¿Qué incluye el cálculo?",
    answer: "La energía que gasta el coche según tus kilómetros y su consumo, más un 10 % que se pierde al cargar. El precio sale del reparto entre horas valle y punta que indiques.",
  },
  {
    question: "¿Por qué cargar de noche?",
    answer: "Con la tarifa 2.0TD la energía en horas valle (de 0 a 8 h y los fines de semana) es bastante más barata que en punta. Un cargador con programación horaria lo hace solo.",
  },
  {
    question: "¿Qué cargador necesito?",
    answer: "Para la mayoría de usos, uno monofásico de 7,4 kW recupera de sobra los kilómetros de un día en pocas horas de la noche. Con pocos kilómetros, incluso uno de 3,7 kW basta.",
  },
  {
    question: "¿Tengo que subir la potencia contratada?",
    answer: "Si cargas de noche, normalmente basta con subir la potencia en valle, que es la barata. Compruébalo con nuestra calculadora de potencia.",
  },
];

@Component({
  selector: "app-calculadora-carga-coche-page",
  standalone: true,
  imports: [CommonModule, RouterModule, BreadcrumbsComponent, ContactFormComponent],
  template: `
    <app-breadcrumbs [items]="[{ label: 'Calculadoras', path: '/herramientas' }, { label: 'Carga del coche eléctrico' }]"></app-breadcrumbs>

    <section class="page-hero">
      <div class="wrap page-hero__copy">
        <p class="kicker">Calculadora gratuita</p>
        <h1>¿Cuánto cuesta cargar un coche eléctrico en casa?</h1>
        <p class="lead">
          Con tus kilómetros, tu coche y tus precios de la luz: lo que pagas al mes, cada 100 km, cuántas horas de carga
          necesitas y cuánto ahorras frente a gasolina o diésel.
        </p>
      </div>
    </section>

    <section class="section" style="padding-top: 0">
      <div class="wrap tool">
        <div class="tool__main">
          <section class="tool-card" aria-labelledby="coche-t">
            <h2 id="coche-t">Tu coche y tus kilómetros</h2>
            <div class="field">
              <label for="km">Kilómetros al mes</label>
              <div class="input-unit">
                <input id="km" class="input" type="number" inputmode="numeric" min="0" step="50"
                  [value]="kmMes()" (input)="kmMes.set(+$any($event.target).value)" />
                <span>km/mes</span>
              </div>
              <input type="range" min="200" max="4000" step="50" [value]="kmMes()"
                (input)="kmMes.set(+$any($event.target).value)" aria-label="Kilómetros al mes" />
              <p class="tool-hint">{{ num(kmMes() / 30) }} km al día de media.</p>
            </div>
            <div class="field">
              <span class="field__label" id="tipo-t">Tipo de coche</span>
              <div class="seg seg--block" role="radiogroup" aria-labelledby="tipo-t">
                <label *ngFor="let t of tipos" [class.is-on]="kwh100() === t.kwh100">
                  <input type="radio" name="tipo" [checked]="kwh100() === t.kwh100" (change)="kwh100.set(t.kwh100)" />
                  {{ t.label }}
                </label>
              </div>
            </div>
            <div class="field">
              <label for="consumo">Consumo del coche</label>
              <div class="input-unit">
                <input id="consumo" class="input" type="number" inputmode="decimal" min="0" step="0.5"
                  [value]="kwh100()" (input)="kwh100.set(+$any($event.target).value)" />
                <span>kWh/100 km</span>
              </div>
            </div>
          </section>

          <section class="tool-card" aria-labelledby="horario-t">
            <h2 id="horario-t">Cuándo cargas</h2>
            <div class="field">
              <label for="valle">Carga en horas valle: {{ valle() }} %</label>
              <input id="valle" type="range" min="0" max="100" step="10" [value]="valle()"
                (input)="valle.set(+$any($event.target).value)" />
              <p class="tool-hint">Valle: de 0 a 8 h entre semana y todo el fin de semana.</p>
            </div>
            <details class="tool-details">
              <summary>Precios de la energía <span>{{ cent(precioValle()) }} valle · {{ cent(precioPunta()) }} punta</span></summary>
              <div class="tool-row">
                <div class="field">
                  <label for="pv">Precio valle</label>
                  <div class="input-unit">
                    <input id="pv" class="input" type="number" inputmode="decimal" min="0" step="0.01"
                      [value]="precioValle()" (input)="precioValle.set(+$any($event.target).value)" />
                    <span>€/kWh</span>
                  </div>
                </div>
                <div class="field">
                  <label for="pp">Precio punta</label>
                  <div class="input-unit">
                    <input id="pp" class="input" type="number" inputmode="decimal" min="0" step="0.01"
                      [value]="precioPunta()" (input)="precioPunta.set(+$any($event.target).value)" />
                    <span>€/kWh</span>
                  </div>
                </div>
              </div>
              <p class="tool-hint">Valores orientativos. Pon los de tu factura para afinar.</p>
            </details>
          </section>

          <section class="tool-card" aria-labelledby="comb-t">
            <h2 id="comb-t">Para comparar con gasolina o diésel</h2>
            <div class="tool-row">
              <div class="field">
                <label for="l100">Consumo</label>
                <div class="input-unit">
                  <input id="l100" class="input" type="number" inputmode="decimal" min="0" step="0.1"
                    [value]="litros100()" (input)="litros100.set(+$any($event.target).value)" />
                  <span>l/100 km</span>
                </div>
              </div>
              <div class="field">
                <label for="pl">Precio del combustible</label>
                <div class="input-unit">
                  <input id="pl" class="input" type="number" inputmode="decimal" min="0" step="0.01"
                    [value]="precioLitro()" (input)="precioLitro.set(+$any($event.target).value)" />
                  <span>€/l</span>
                </div>
              </div>
            </div>
          </section>
        </div>

        <aside class="tool__aside" aria-live="polite" aria-labelledby="resultado-t">
          <p class="kicker">Resultado</p>
          <div class="stack" style="gap: 8px">
            <h2 id="resultado-t">Cargar en casa te cuesta {{ eur(r().costeMes) }} al mes</h2>
            <p>{{ cent(r().coste100km) }} cada 100 km, frente a {{ cent(comb100()) }} con combustible.</p>
          </div>

          <div class="figures">
            <div class="figure">
              <span>Energía al mes</span>
              <strong>{{ num(r().kwhMes) }} kWh</strong>
            </div>
            <div class="figure">
              <span>Ahorro al año</span>
              <strong>{{ eur(r().ahorroAnual) }}</strong>
            </div>
          </div>

          <div class="stack" style="gap: 12px">
            <h3 style="font-size: 1rem">Al mes</h3>
            <ul class="bars">
              <li class="bar is-key">
                <span class="bar__label">Coche eléctrico cargando en casa</span>
                <span class="bar__value">{{ eur(r().costeMes) }}</span>
                <span class="bar__track"><i [style.width.%]="barPct(r().costeMes)"></i></span>
              </li>
              <li class="bar">
                <span class="bar__label">Gasolina o diésel</span>
                <span class="bar__value">{{ eur(r().combustibleMes) }}</span>
                <span class="bar__track"><i [style.width.%]="barPct(r().combustibleMes)"></i></span>
              </li>
            </ul>
          </div>

          <div class="stack" style="gap: 12px">
            <h3 style="font-size: 1rem">Horas de carga al día</h3>
            <ul class="bars">
              <li class="bar" *ngFor="let h of r().horasDia">
                <span class="bar__label">Cargador de {{ kw(h.kw) }}</span>
                <span class="bar__value">{{ horas(h.horas) }}</span>
              </li>
            </ul>
          </div>

          <div class="actions">
            <a class="btn btn--primary" routerLink="/punto-de-recarga">Ver precios del punto de recarga</a>
          </div>
          <p>¿Te dará la potencia? Compruébalo con la <a class="link" routerLink="/calculadora-potencia">calculadora de potencia</a>.</p>
          <p class="tool-note">Estimación orientativa: el consumo real cambia con la velocidad, el clima y el tipo de conducción.</p>
        </aside>
      </div>
    </section>

    <section class="section section--tint">
      <div class="wrap">
        <div class="sec-head">
          <p class="kicker">Preguntas frecuentes</p>
          <h2>Dudas sobre la carga en casa</h2>
          <p>
            Todo lo técnico y normativo, en nuestra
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
            Instala tu punto de recarga con nosotros
          </h2>
          <p>Te enviamos tu cálculo junto a la solicitud y concretamos la visita en menos de 24 horas laborables.</p>
        </div>
        <app-contact-form variant="compact" service="Punto de recarga" [message]="leadMessage()"></app-contact-form>
      </div>
    </section>
  `,
})
export class CalculadoraCargaCochePageComponent implements OnInit {
  readonly tipos = tiposCoche;
  readonly faqs = faqs;
  readonly eur = formatEur;
  readonly cent = formatEurCent;
  readonly num = formatNum;
  readonly kw = formatKw;

  readonly kmMes = signal(1000);
  readonly kwh100 = signal(16);
  readonly valle = signal(90);
  readonly precioValle = signal(0.1);
  readonly precioPunta = signal(0.2);
  readonly litros100 = signal(6.5);
  readonly precioLitro = signal(1.55);

  readonly r = computed(() =>
    calcularCargaCoche({
      kmMes: this.kmMes(),
      kwh100: this.kwh100(),
      fraccionValle: this.valle() / 100,
      precioValle: this.precioValle(),
      precioPunta: this.precioPunta(),
      litros100: this.litros100(),
      precioLitro: this.precioLitro(),
    })
  );

  readonly comb100 = computed(() => (this.kmMes() ? (this.r().combustibleMes / this.kmMes()) * 100 : 0));

  readonly leadMessage = computed(
    () =>
      `Calculadora de carga: ${this.kmMes()} km/mes, ${this.kwh100()} kWh/100 km, ${this.valle()} % en valle. ` +
      `Coste estimado ${formatEur(this.r().costeMes)}/mes. Interesado en instalar punto de recarga.`
  );

  constructor(private readonly seo: SeoService) {}

  barPct(valor: number): number {
    const max = Math.max(this.r().costeMes, this.r().combustibleMes);
    return max ? (valor / max) * 100 : 0;
  }

  horas(h: number): string {
    if (!Number.isFinite(h) || h <= 0) return "0 min";
    const totalMin = Math.round(h * 60);
    const hh = Math.floor(totalMin / 60);
    const mm = totalMin % 60;
    return hh ? `${hh} h ${mm.toString().padStart(2, "0")} min` : `${mm} min`;
  }

  ngOnInit(): void {
    this.seo.update({
      title: "Cuánto cuesta cargar un coche eléctrico en casa",
      description:
        "Calcula cuánto cuesta cargar tu coche eléctrico en casa al mes y cada 100 km, cuántas horas de carga necesitas y cuánto ahorras frente a gasolina o diésel.",
      path: PATH,
      keywords: [
        "cuánto cuesta cargar un coche eléctrico en casa",
        "calculadora carga coche eléctrico",
        "coste carga coche eléctrico 100 km",
        "coche eléctrico vs gasolina ahorro",
      ],
      schemas: [
        this.seo.createBreadcrumbSchema(
          buildBreadcrumbItems([
            { name: "Inicio", path: "/" },
            { name: "Calculadoras", path: "/herramientas" },
            { name: "Carga del coche eléctrico", path: PATH },
          ])
        ),
        this.seo.createFaqSchema(faqs),
      ],
    });
  }
}
