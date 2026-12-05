import { CommonModule } from "@angular/common";
import { Component, OnInit, computed, signal } from "@angular/core";
import { RouterModule } from "@angular/router";
import { BreadcrumbsComponent } from "../components/breadcrumbs.component";
import { ContactFormComponent } from "../components/contact-form.component";
import {
  CARGA_BASE_KW,
  aparatos,
  calcularPotencia,
  potenciasNormalizadas,
} from "../content/potencia";
import { buildBreadcrumbItems } from "../content/site-content";
import { SeoService } from "../services/seo.service";

const PATH = "/calculadora-potencia";

const faqs = [
  {
    question: "¿Cómo calcula la potencia que necesito?",
    answer: "Suma un consumo base de 0,6 kW (frigorífico, luces, router) y la potencia típica de los aparatos que marcas como usados a la vez. Después elige la potencia normalizada inmediatamente superior.",
  },
  {
    question: "¿Dónde veo el precio del término de potencia?",
    answer: "En tu factura, en el apartado de potencia, expresado en €/kW·día o €/kW·año. Si viene por año, divídelo entre 365. Si contratas dos potencias (punta y valle), usa la de punta.",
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

@Component({
  selector: "app-calculadora-potencia-page",
  standalone: true,
  imports: [CommonModule, RouterModule, BreadcrumbsComponent, ContactFormComponent],
  template: `
    <app-breadcrumbs [items]="[{ label: 'Calculadora de potencia' }]"></app-breadcrumbs>

    <section class="page-hero">
      <div class="wrap page-hero__copy">
        <p class="kicker">Herramienta gratuita</p>
        <h1>Calculadora de potencia contratada: cuánta necesitas y cuánto puedes ahorrar</h1>
        <p class="lead">
          Marca los aparatos que usas a la vez en el peor momento del día y te decimos qué potencia te conviene
          y cuánto ahorrarías al año si la ajustas.
        </p>
      </div>
    </section>

    <section class="section" style="padding-top: 0">
      <div class="wrap cols-2">
        <form class="panel stack" (submit)="$event.preventDefault()" aria-label="Datos para calcular la potencia">
          <div class="form__row">
            <div class="field">
              <label for="potencia-actual">Potencia contratada ahora</label>
              <select id="potencia-actual" class="select" (change)="actual.set(+$any($event.target).value)">
                <option *ngFor="let kw of potencias" [value]="kw" [selected]="kw === actual()">{{ fmt(kw) }} kW</option>
              </select>
            </div>
            <div class="field">
              <label for="precio-potencia">Precio de la potencia (€/kW·día)</label>
              <input
                id="precio-potencia"
                class="input"
                type="number"
                inputmode="decimal"
                min="0"
                step="0.001"
                [value]="precio()"
                (input)="precio.set(+$any($event.target).value)"
                aria-describedby="precio-ayuda"
              />
              <p id="precio-ayuda" style="margin: 4px 0 0; font-size: 0.875rem">Viene en tu factura. Si no lo sabes, deja 0,10.</p>
            </div>
          </div>

          <fieldset class="stack" style="border: 0; padding: 0; margin: 0; gap: 12px">
            <legend style="font-weight: 500; margin-bottom: 12px">¿Qué puede estar encendido a la vez?</legend>
            <div class="check" *ngFor="let aparato of aparatos">
              <input
                type="checkbox"
                [id]="'ap-' + aparato.id"
                [checked]="seleccion().includes(aparato.id)"
                (change)="toggle(aparato.id)"
              />
              <label [for]="'ap-' + aparato.id">{{ aparato.label }} <span>({{ fmt(aparato.kw) }} kW)</span></label>
            </div>
          </fieldset>
        </form>

        <div class="panel stack" aria-live="polite" style="align-self: start">
          <p class="kicker">Resultado</p>
          <p style="margin: 0">
            Carga simultánea estimada:
            <strong>{{ fmt(resultado().cargaKw) }} kW</strong>
            <span> (incluye {{ fmt(cargaBase) }} kW de consumo base)</span>
          </p>

          <ng-container [ngSwitch]="resultado().veredicto">
            <ng-container *ngSwitchCase="'bajar'">
              <h2>Puedes bajar a {{ fmt(resultado().recomendadaKw!) }} kW</h2>
              <p>
                Ahorro estimado:
                <strong style="font-size: 2rem; font-variant-numeric: tabular-nums">{{ resultado().ahorroAnual }} € al año</strong>
                en el término de potencia.
              </p>
              <p>Antes de bajarla, comprueba que no usas más aparatos a la vez de los que has marcado: si te quedas corto, saltará el limitador.</p>
            </ng-container>

            <ng-container *ngSwitchCase="'ajustada'">
              <h2>Tu potencia está bien ajustada</h2>
              <p>Con lo que usas a la vez, {{ fmt(actual()) }} kW es la potencia normalizada adecuada. El ahorro está en desplazar consumos a horas valle.</p>
            </ng-container>

            <ng-container *ngSwitchCase="'subir'">
              <h2>Te convendría subir a {{ fmt(resultado().recomendadaKw!) }} kW</h2>
              <p>Con esos aparatos a la vez es probable que salte el limitador. Si la nueva potencia supera la máxima admisible de tu instalación, necesitarás un boletín eléctrico nuevo.</p>
              <a class="btn btn--primary" routerLink="/boletin-electrico">Ver precio del boletín</a>
            </ng-container>

            <ng-container *ngSwitchCase="'trifasica'">
              <h2>Necesitas más de {{ fmt(maxMonofasica) }} kW</h2>
              <p>Eso supera lo habitual en monofásico. Puede que te convenga un suministro trifásico o repartir consumos: lo vemos contigo.</p>
              <a class="btn btn--primary" href="#asesoramiento">Pedir asesoramiento</a>
            </ng-container>
          </ng-container>

          <p *ngIf="seleccion().includes('coche')" style="font-size: 0.875rem">
            Con coche eléctrico, carga de noche: en la tarifa 2.0TD puedes contratar más potencia en valle, que es más barata.
            <a class="link" routerLink="/punto-de-recarga">Ver precios del punto de recarga</a>.
          </p>
          <p style="font-size: 0.875rem">
            Estimación orientativa con consumos típicos. Para una cifra exacta revisamos tu curva de consumo y tu instalación.
          </p>
        </div>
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
  readonly aparatos = aparatos;
  readonly potencias = potenciasNormalizadas;
  readonly cargaBase = CARGA_BASE_KW;
  readonly maxMonofasica = potenciasNormalizadas[potenciasNormalizadas.length - 1];
  readonly faqs = faqs;

  readonly actual = signal(4.6);
  readonly precio = signal(0.1);
  readonly seleccion = signal<string[]>(["placa", "lavadora"]);

  readonly resultado = computed(() =>
    calcularPotencia(this.seleccion(), this.actual(), this.precio())
  );

  readonly leadMessage = computed(() => {
    const r = this.resultado();
    return (
      `Calculadora de potencia: contratada ${this.fmt(this.actual())} kW, ` +
      `carga estimada ${this.fmt(r.cargaKw)} kW, ` +
      `recomendada ${r.recomendadaKw === null ? "más de 14,49" : this.fmt(r.recomendadaKw)} kW (${r.veredicto}).`
    );
  });

  constructor(private readonly seo: SeoService) {}

  toggle(id: string): void {
    this.seleccion.update((ids) =>
      ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id]
    );
  }

  fmt(kw: number): string {
    return kw.toLocaleString("es-ES", { maximumFractionDigits: 3 });
  }

  ngOnInit(): void {
    this.seo.update({
      title: "Calculadora de potencia contratada",
      description:
        "Calcula gratis qué potencia contratada necesitas según los aparatos que usas a la vez y cuánto ahorrarías al año en la factura de la luz.",
      path: PATH,
      keywords: [
        "calculadora potencia contratada",
        "qué potencia contratar",
        "cuánta potencia necesito en casa",
        "bajar potencia luz ahorro",
      ],
      schemas: [
        this.seo.createBreadcrumbSchema(
          buildBreadcrumbItems([
            { name: "Inicio", path: "/" },
            { name: "Calculadora de potencia", path: PATH },
          ])
        ),
        this.seo.createFaqSchema(faqs),
      ],
    });
  }
}
