import { CommonModule } from "@angular/common";
import { Component, Input, OnInit, computed, signal } from "@angular/core";
import { RouterModule } from "@angular/router";
import { BreadcrumbsComponent } from "../components/breadcrumbs.component";
import { ContactFormComponent } from "../components/contact-form.component";
import { IconComponent } from "../components/icon.component";
import { formatEur, formatEurCent, formatKw } from "../content/formato";
import {
  CARGA_BASE_KW,
  MAX_MONOFASICA,
  amperios,
  aparatos,
  calcularPotencia,
  grupos,
  potenciasCargador,
  potenciasNormalizadas,
  type Periodo,
} from "../content/potencia";
import { buildBreadcrumbItems } from "../content/site-content";
import { SeoService } from "../services/seo.service";

const PATH = "/calculadora-potencia";
/** Fondo de escala del medidor, en kW. */
const ESCALA_KW = 15;
const pct = (kw: number) => (Math.min(kw, ESCALA_KW) / ESCALA_KW) * 100;

// Etiquetas de la regleta: siempre, solo en pantallas anchas o nunca (se solaparían).
const ETIQUETAS_SIEMPRE = [3.45, 5.75, 9.2, 14.49];
const ETIQUETAS_ANCHO = [2.3, 4.6, 6.9, 11.5];

const faqs = [
  {
    question: "¿Cómo calcula la potencia que necesito?",
    answer: "Suma un consumo base de 0,6 kW (frigorífico, luces, router) y la potencia típica de los aparatos que marcas como encendidos a la vez. Después elige la potencia normalizada inmediatamente superior, que es la que puede contratarse.",
  },
  {
    question: "¿Qué son la potencia punta y la valle?",
    answer: "Con la tarifa 2.0TD contratas dos potencias: punta, de lunes a viernes de 8 a 24 h, y valle, por la noche y los fines de semana. La de valle es mucho más barata, así que si cargas el coche de noche conviene subir solo esa.",
  },
  {
    question: "¿Dónde veo el precio del término de potencia?",
    answer: "En tu factura, en el apartado de potencia, en €/kW·día o €/kW·año. Si viene por año, divídelo entre 365. Los valores por defecto son orientativos.",
  },
  {
    question: "¿Puedo bajar la potencia sin más?",
    answer: "Lo pides a tu comercializadora. La distribuidora puede cobrar derechos por el cambio y no siempre se puede volver a subir sin trámites, así que conviene acertar a la primera.",
  },
  {
    question: "¿Necesito boletín para subir la potencia?",
    answer: "Si la nueva potencia supera la máxima admisible de tu certificado de instalación, o la distribuidora lo pide por la antigüedad de la instalación, sí.",
  },
];

/** Medidor: carga a la vez frente a la potencia contratada y la recomendada. */
@Component({
  selector: "app-load-meter",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="meter">
      <div class="meter__label">
        <span>{{ label }}</span>
        <span>{{ fmtKw(periodo.cargaKw) }} a la vez</span>
      </div>
      <div class="meter__flags" aria-hidden="true">
        <span class="meter__flag meter__flag--rec" [ngClass]="flagClass(recPct)" [style.left.%]="recPct">
          <span class="tag">{{ periodo.recomendadaKw === null ? "Más de " + fmtKw(max) : "Recomendada " + fmtKw(periodo.recomendadaKw) }}</span>
        </span>
        <span class="meter__flag meter__flag--now" [ngClass]="flagClass(nowPct)" [style.left.%]="nowPct">
          <span class="tag">Contratada {{ fmtKw(actualKw) }}</span>
        </span>
      </div>
      <div class="meter__track" role="img" [attr.aria-label]="ariaLabel">
        <div class="meter__fill" [style.width.%]="fillPct">
          <span
            class="meter__seg"
            *ngFor="let s of periodo.segmentos"
            [style.width.%]="(s.kw / periodo.cargaKw) * 100"
            [attr.title]="s.label + ' · ' + fmtKw(s.kw)"
          ></span>
        </div>
        <span *ngIf="overWidth > 0" class="meter__over" [style.left.%]="nowPct" [style.width.%]="overWidth"></span>
        <span class="meter__mark meter__mark--rec" [style.left.%]="recPct"></span>
        <span class="meter__mark meter__mark--now" [style.left.%]="nowPct"></span>
      </div>
      <div class="meter__scale" aria-hidden="true">
        <span
          *ngFor="let t of ticks"
          class="meter__tick"
          [class.is-mid]="t.mid"
          [style.left.%]="t.left"
        ><span *ngIf="t.label">{{ t.label }}</span></span>
      </div>
      <ul class="meter__legend" aria-hidden="true">
        <li><i></i>A la vez</li>
        <li *ngIf="overWidth > 0"><i class="is-over"></i>Por encima de tu potencia: salta</li>
        <li><i class="is-rec"></i>Recomendada</li>
      </ul>
    </div>
  `,
})
export class LoadMeterComponent {
  @Input({ required: true }) periodo!: Periodo;
  @Input({ required: true }) actualKw!: number;
  @Input() label = "Potencia";

  readonly max = MAX_MONOFASICA;
  readonly fmtKw = formatKw;
  readonly ticks = potenciasNormalizadas.map((kw) => ({
    left: pct(kw),
    mid: ETIQUETAS_ANCHO.includes(kw),
    label: ETIQUETAS_SIEMPRE.includes(kw) || ETIQUETAS_ANCHO.includes(kw) ? formatKw(kw).replace(" kW", "") : "",
  }));

  get fillPct(): number {
    return pct(this.periodo.cargaKw);
  }

  get nowPct(): number {
    return pct(this.actualKw);
  }

  get recPct(): number {
    return pct(this.periodo.recomendadaKw ?? ESCALA_KW);
  }

  get overWidth(): number {
    return Math.max(0, this.fillPct - this.nowPct);
  }

  get ariaLabel(): string {
    const rec = this.periodo.recomendadaKw;
    return `${this.label}: ${formatKw(this.periodo.cargaKw)} a la vez frente a ${formatKw(this.actualKw)} contratados. ${
      rec === null ? `Supera ${formatKw(MAX_MONOFASICA)}.` : `Recomendada ${formatKw(rec)}.`
    }`;
  }

  flagClass(left: number): string {
    return left < 18 ? "meter__flag--start" : left > 82 ? "meter__flag--end" : "";
  }
}

@Component({
  selector: "app-calculadora-potencia-page",
  standalone: true,
  imports: [CommonModule, RouterModule, BreadcrumbsComponent, ContactFormComponent, IconComponent, LoadMeterComponent],
  template: `
    <app-breadcrumbs [items]="[{ label: 'Calculadoras', path: '/herramientas' }, { label: 'Potencia contratada' }]"></app-breadcrumbs>

    <section class="page-hero">
      <div class="wrap page-hero__copy">
        <p class="kicker">Calculadora gratuita</p>
        <h1>Calculadora de potencia contratada: cuánta necesitas y cuánto ahorras</h1>
        <p class="lead">
          Marca lo que puede estar encendido a la vez en el peor momento del día. Te decimos qué potencia contratar,
          en punta y en valle, y cuánto pagarías al año por ella.
        </p>
      </div>
    </section>

    <section class="section" style="padding-top: 0">
      <div class="wrap tool">
        <div class="tool__main">
          <div class="peek" aria-hidden="true">
            <div class="peek__row">
              <span>A la vez <strong>{{ fmtKw(r().punta.cargaKw) }}</strong></span>
              <span>Contratada <strong>{{ fmtKw(actualP1()) }}</strong></span>
            </div>
            <div class="peek__bar">
              <i [class.is-over]="r().punta.cargaKw > actualP1()" [style.width.%]="peekPct(r().punta.cargaKw)"></i>
              <b [style.left.%]="peekPct(actualP1())"></b>
            </div>
            <div class="peek__row">
              <span>{{ headline() }}</span>
            </div>
          </div>

          <section class="tool-card" aria-labelledby="contrato-t">
            <h2 id="contrato-t">Tu contrato</h2>
            <div class="tool-row">
              <div class="field">
                <label for="p1">{{ dos() ? "Potencia en punta" : "Potencia contratada" }}</label>
                <select id="p1" class="select" (change)="actualP1.set(+$any($event.target).value)">
                  <option *ngFor="let kw of potencias" [value]="kw" [selected]="kw === actualP1()">
                    {{ fmtKw(kw) }} · {{ amp(kw) }} A
                  </option>
                </select>
              </div>
              <div class="field" *ngIf="dos()">
                <label for="p2">Potencia en valle</label>
                <select id="p2" class="select" (change)="actualP2.set(+$any($event.target).value)">
                  <option *ngFor="let kw of potencias" [value]="kw" [selected]="kw === actualP2()">
                    {{ fmtKw(kw) }} · {{ amp(kw) }} A
                  </option>
                </select>
              </div>
            </div>
            <div class="check">
              <input id="dos" type="checkbox" [checked]="dos()" (change)="toggleDos()" />
              <label for="dos">Tengo potencias distintas en punta y en valle</label>
            </div>
            <details class="tool-details">
              <summary>Precios de tu factura <span>{{ cent(precioP1()) }} · {{ cent(precioP2()) }} kW/día</span></summary>
              <div class="tool-row">
                <div class="field">
                  <label for="pp1">Precio potencia punta</label>
                  <div class="input-unit">
                    <input id="pp1" class="input" type="number" inputmode="decimal" min="0" step="0.001"
                      [value]="precioP1()" (input)="precioP1.set(+$any($event.target).value)" />
                    <span>€/kW·día</span>
                  </div>
                </div>
                <div class="field">
                  <label for="pp2">Precio potencia valle</label>
                  <div class="input-unit">
                    <input id="pp2" class="input" type="number" inputmode="decimal" min="0" step="0.001"
                      [value]="precioP2()" (input)="precioP2.set(+$any($event.target).value)" />
                    <span>€/kW·día</span>
                  </div>
                </div>
              </div>
              <p class="tool-hint">Vienen en tu factura. Si va en €/kW·año, divide entre 365.</p>
            </details>
          </section>

          <section class="tool-card" aria-labelledby="aparatos-t">
            <div class="stack" style="gap: 4px">
              <h2 id="aparatos-t">¿Qué puede estar encendido a la vez?</h2>
              <p class="tool-hint">Piensa en el peor momento: la cena con el horno, la lavadora y el termo.</p>
            </div>

            <div class="opt opt--fixed">
              <app-icon name="base"></app-icon>
              <span class="opt__name">Frigorífico, luces y router, siempre</span>
              <span class="opt__kw">{{ fmtKw(base) }}</span>
            </div>

            <fieldset class="tool-group" *ngFor="let g of grupos">
              <legend>{{ g.label }}</legend>
              <div class="opt-grid">
                <label class="opt" *ngFor="let a of porGrupo(g.id)" [class.is-on]="on(a.id)">
                  <input type="checkbox" [checked]="on(a.id)" (change)="toggle(a.id)" />
                  <app-icon [name]="a.icon"></app-icon>
                  <span class="opt__name">{{ a.label }}</span>
                  <span class="opt__kw">{{ fmtKw(a.id === "coche" ? cocheKw() : a.kw) }}</span>
                </label>
              </div>

              <ng-container *ngFor="let a of porGrupo(g.id)">
                <div class="opt-extra" *ngIf="a.multiple && on(a.id)">
                  <span class="tool-hint">{{ a.label }} a la vez</span>
                  <span class="stepper">
                    <button type="button" (click)="cambiar(a.id, -1)" [disabled]="cantidad(a.id) <= 1" [attr.aria-label]="'Quitar una unidad de ' + a.label">
                      <app-icon name="menos"></app-icon>
                    </button>
                    <output [attr.aria-label]="cantidad(a.id) + ' unidades'">{{ cantidad(a.id) }}</output>
                    <button type="button" (click)="cambiar(a.id, 1)" [disabled]="cantidad(a.id) >= 6" [attr.aria-label]="'Añadir una unidad de ' + a.label">
                      <app-icon name="mas"></app-icon>
                    </button>
                  </span>
                </div>
              </ng-container>

              <div class="stack" *ngIf="g.id === 'coche' && on('coche')" style="gap: 16px">
                <div class="field">
                  <span class="field__label" id="cargador-t">Potencia del cargador</span>
                  <div class="seg" role="radiogroup" aria-labelledby="cargador-t">
                    <label *ngFor="let kw of cargadores" [class.is-on]="cocheKw() === kw">
                      <input type="radio" name="cargador" [checked]="cocheKw() === kw" (change)="cocheKw.set(kw)" />
                      {{ fmtKw(kw) }}
                    </label>
                  </div>
                </div>
                <div class="field">
                  <span class="field__label" id="horario-t">¿Cuándo cargas?</span>
                  <div class="seg" role="radiogroup" aria-labelledby="horario-t">
                    <label [class.is-on]="cocheNoche()">
                      <input type="radio" name="horario" [checked]="cocheNoche()" (change)="cocheNoche.set(true)" />
                      De noche
                    </label>
                    <label [class.is-on]="!cocheNoche()">
                      <input type="radio" name="horario" [checked]="!cocheNoche()" (change)="cocheNoche.set(false)" />
                      A cualquier hora
                    </label>
                  </div>
                </div>
              </div>
            </fieldset>
          </section>
        </div>

        <aside class="tool__aside" aria-live="polite" aria-labelledby="resultado-t">
          <p class="kicker">Resultado</p>
          <div class="stack" style="gap: 8px">
            <h2 id="resultado-t">{{ headline() }}</h2>
            <p>{{ explanation() }}</p>
          </div>

          <div class="figures">
            <ng-container *ngIf="r().iguales; else dosFiguras">
              <div class="figure">
                <span>A la vez</span>
                <strong>{{ fmtKw(r().punta.cargaKw) }}</strong>
              </div>
              <div class="figure">
                <span>Recomendada</span>
                <strong>{{ r().punta.recomendadaKw === null ? "Trifásica" : fmtKw(r().punta.recomendadaKw!) }}</strong>
                <span class="tag" *ngIf="r().punta.recomendadaKw !== null">{{ amp(r().punta.recomendadaKw!) }} A</span>
              </div>
            </ng-container>
            <ng-template #dosFiguras>
              <div class="figure">
                <span>Punta</span>
                <strong>{{ r().punta.recomendadaKw === null ? "Trifásica" : fmtKw(r().punta.recomendadaKw!) }}</strong>
                <span class="tag" *ngIf="r().punta.recomendadaKw !== null">{{ amp(r().punta.recomendadaKw!) }} A</span>
              </div>
              <div class="figure">
                <span>Valle</span>
                <strong>{{ r().valle.recomendadaKw === null ? "Trifásica" : fmtKw(r().valle.recomendadaKw!) }}</strong>
                <span class="tag" *ngIf="r().valle.recomendadaKw !== null">{{ amp(r().valle.recomendadaKw!) }} A</span>
              </div>
            </ng-template>
          </div>

          <app-load-meter *ngIf="r().iguales" [periodo]="r().punta" [actualKw]="actualP1()"></app-load-meter>
          <ng-container *ngIf="!r().iguales">
            <app-load-meter [periodo]="r().punta" [actualKw]="actualP1()" label="Punta · lun–vie, 8–24 h"></app-load-meter>
            <app-load-meter [periodo]="r().valle" [actualKw]="p2()" label="Valle · noches y fines de semana"></app-load-meter>
          </ng-container>

          <div class="stack" style="gap: 12px" *ngIf="r().costeRecomendado !== null">
            <h3 style="font-size: 1rem">Coste de la potencia al año</h3>
            <ul class="bars">
              <li class="bar">
                <span class="bar__label">Lo que tienes</span>
                <span class="bar__value">{{ eur(r().costeActual) }}</span>
                <span class="bar__track"><i [style.width.%]="costePct(r().costeActual)"></i></span>
              </li>
              <li class="bar is-key">
                <span class="bar__label">Con la recomendada</span>
                <span class="bar__value">{{ eur(r().costeRecomendado!) }}</span>
                <span class="bar__track"><i [style.width.%]="costePct(r().costeRecomendado!)"></i></span>
              </li>
            </ul>
            <p *ngIf="r().diferenciaAnual! > 0">Ahorras <strong>{{ eur(r().diferenciaAnual!) }} al año</strong> en el término de potencia.</p>
            <p *ngIf="r().diferenciaAnual! < 0">Pagarías {{ eur(-r().diferenciaAnual!) }} más al año, a cambio de que no salte el limitador.</p>
          </div>

          <div class="actions">
            <a *ngIf="hayQueSubir(); else revisar" class="btn btn--primary" routerLink="/boletin-electrico">Ver precio del boletín</a>
            <ng-template #revisar><a class="btn btn--line" href="/calculadora-potencia#asesoramiento">Que lo revise un electricista</a></ng-template>
          </div>
          <p *ngIf="on('coche')">
            ¿Vas a instalar el cargador? Mira los <a class="link" routerLink="/punto-de-recarga">precios del punto de recarga</a>.
          </p>
          <p class="tool-note">Estimación con consumos típicos. Para una cifra exacta revisamos tu curva de consumo y tu instalación.</p>
        </aside>
      </div>
    </section>

    <section class="section section--tint">
      <div class="wrap">
        <div class="sec-head">
          <p class="kicker">Preguntas frecuentes</p>
          <h2>Dudas sobre la potencia contratada</h2>
          <p>
            Lo explicamos a fondo en la guía
            <a class="link" routerLink="/blog/potencia-contratada-factura-luz-como-ajustarla">potencia contratada y factura de la luz</a>.
            Y si quieres saber qué aparato gasta más, prueba la
            <a class="link" routerLink="/calculadora-consumo-electrodomesticos">calculadora de consumo</a>.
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

    <section class="section section--ink on-dark" id="asesoramiento">
      <div class="wrap form-grid">
        <div class="stack">
          <p class="kicker">Asesoramiento</p>
          <h2 style="font-size: clamp(1.75rem, 1.2rem + 2.2vw, 2.75rem); letter-spacing: -0.02em">
            ¿Quieres que lo revisemos contigo?
          </h2>
          <p>Te enviamos tu resultado junto a la solicitud y te decimos si la instalación admite el cambio.</p>
        </div>
        <app-contact-form variant="compact" service="Cambio de potencia" [message]="leadMessage()"></app-contact-form>
      </div>
    </section>
  `,
})
export class CalculadoraPotenciaPageComponent implements OnInit {
  readonly grupos = grupos;
  readonly potencias = potenciasNormalizadas;
  readonly cargadores = potenciasCargador;
  readonly base = CARGA_BASE_KW;
  readonly faqs = faqs;
  readonly fmtKw = formatKw;
  readonly eur = formatEur;
  readonly amp = amperios;

  readonly cantidades = signal<Record<string, number>>({ placa: 1, lavadora: 1 });
  readonly cocheKw = signal(7.4);
  readonly cocheNoche = signal(true);
  readonly actualP1 = signal(4.6);
  readonly actualP2 = signal(4.6);
  readonly dos = signal(false);
  readonly precioP1 = signal(0.1);
  readonly precioP2 = signal(0.04);

  readonly p2 = computed(() => (this.dos() ? this.actualP2() : this.actualP1()));

  readonly r = computed(() =>
    calcularPotencia({
      cantidades: this.cantidades(),
      cocheKw: this.cocheKw(),
      cocheNoche: this.cocheNoche(),
      actualP1: this.actualP1(),
      actualP2: this.p2(),
      precioP1: this.precioP1(),
      precioP2: this.precioP2(),
    })
  );

  readonly hayQueSubir = computed(() => {
    const { punta, valle } = this.r();
    return [punta.veredicto, valle.veredicto].some((v) => v === "subir");
  });

  readonly headline = computed(() => {
    const { punta, valle, iguales } = this.r();
    if (punta.veredicto === "trifasica" || valle.veredicto === "trifasica") return `Necesitas más de ${formatKw(MAX_MONOFASICA)}`;
    if (!iguales) return `Contrata ${formatKw(punta.recomendadaKw!)} en punta y ${formatKw(valle.recomendadaKw!)} en valle`;
    if (punta.veredicto === "bajar") return `Puedes bajar a ${formatKw(punta.recomendadaKw!)}`;
    if (punta.veredicto === "subir") return `Te conviene subir a ${formatKw(punta.recomendadaKw!)}`;
    return "Tu potencia está bien ajustada";
  });

  readonly explanation = computed(() => {
    const { punta, valle, iguales } = this.r();
    if (punta.veredicto === "trifasica" || valle.veredicto === "trifasica")
      return "Supera lo habitual en monofásico. Puede convenirte un suministro trifásico o repartir consumos: lo vemos contigo.";
    const prefijo = iguales ? "" : "Cargando el coche de noche, la punta no necesita tanta potencia y la de valle es mucho más barata. ";
    if (this.hayQueSubir())
      return `${prefijo}Con esos aparatos a la vez saltaría el limitador. Si la nueva potencia supera la máxima admisible de tu instalación, necesitarás un boletín nuevo.`;
    if (punta.veredicto === "bajar" || valle.veredicto === "bajar")
      return `${prefijo}Antes de bajarla, comprueba que no usas más aparatos a la vez de los que has marcado: si te quedas corto, saltará el limitador.`;
    return `${prefijo}Con lo que usas a la vez no hace falta cambiarla. El ahorro está en mover consumos a horas valle.`;
  });

  readonly leadMessage = computed(() => {
    const { punta, valle } = this.r();
    const kw = (n: number | null) => (n === null ? `más de ${formatKw(MAX_MONOFASICA)}` : formatKw(n));
    return (
      `Calculadora de potencia: contratada ${formatKw(this.actualP1())}` +
      (this.dos() ? ` punta / ${formatKw(this.actualP2())} valle` : "") +
      `. A la vez ${formatKw(punta.cargaKw)} en punta y ${formatKw(valle.cargaKw)} en valle. ` +
      `Recomendada ${kw(punta.recomendadaKw)} punta / ${kw(valle.recomendadaKw)} valle.`
    );
  });

  constructor(private readonly seo: SeoService) {}

  porGrupo(id: string) {
    return aparatos.filter((a) => a.grupo === id);
  }

  cantidad(id: string): number {
    return this.cantidades()[id] ?? 0;
  }

  on(id: string): boolean {
    return this.cantidad(id) > 0;
  }

  toggle(id: string): void {
    this.cantidades.update((c) => ({ ...c, [id]: c[id] ? 0 : 1 }));
  }

  cambiar(id: string, delta: number): void {
    this.cantidades.update((c) => ({ ...c, [id]: Math.min(6, Math.max(1, (c[id] ?? 0) + delta)) }));
  }

  toggleDos(): void {
    this.dos.update((v) => !v);
    this.actualP2.set(this.actualP1());
  }

  cent(precio: number): string {
    return formatEurCent(Number.isFinite(precio) ? precio : 0);
  }

  peekPct(kw: number): number {
    return pct(kw);
  }

  costePct(valor: number): number {
    const r = this.r();
    const max = Math.max(r.costeActual, r.costeRecomendado ?? 0);
    return max ? (valor / max) * 100 : 0;
  }

  ngOnInit(): void {
    this.seo.update({
      title: "Calculadora de potencia contratada",
      description:
        "Calcula gratis qué potencia contratar en punta y en valle según los aparatos que usas a la vez, y cuánto pagarías o ahorrarías al año en la factura de la luz.",
      path: PATH,
      keywords: [
        "calculadora potencia contratada",
        "qué potencia contratar",
        "potencia punta y valle 2.0TD",
        "cuánta potencia necesito en casa",
      ],
      schemas: [
        this.seo.createBreadcrumbSchema(
          buildBreadcrumbItems([
            { name: "Inicio", path: "/" },
            { name: "Calculadoras", path: "/herramientas" },
            { name: "Potencia contratada", path: PATH },
          ])
        ),
        this.seo.createFaqSchema(faqs),
      ],
    });
  }
}
