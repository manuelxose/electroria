import { CommonModule } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { RouterModule } from "@angular/router";
import { BreadcrumbsComponent } from "../components/breadcrumbs.component";
import { IconComponent } from "../components/icon.component";
import { buildBreadcrumbItems } from "../content/site-content";
import { SeoService } from "../services/seo.service";

const PATH = "/herramientas";

const herramientas = [
  {
    path: "/calculadora-potencia",
    icon: "potencia",
    title: "Potencia contratada",
    text: "Qué potencia contratar en punta y en valle según lo que usas a la vez, y cuánto pagas por ella al año.",
    result: "kW y €/año",
  },
  {
    path: "/calculadora-consumo-electrodomesticos",
    icon: "enchufe",
    title: "Consumo de electrodomésticos",
    text: "Cuánto gasta cada aparato de casa al mes y cuál pesa más en la factura.",
    result: "kWh y €/mes",
  },
  {
    path: "/calculadora-carga-coche-electrico",
    icon: "coche",
    title: "Carga del coche eléctrico",
    text: "Lo que cuesta cargar en casa al mes y cada 100 km, y cuánto ahorras frente a gasolina.",
    result: "€/mes y horas",
  },
  {
    path: "/necesito-boletin-electrico",
    icon: "documento",
    title: "¿Necesito boletín?",
    text: "Un test rápido para saber si te hace falta el certificado de instalación y qué tarifa encaja.",
    result: "Sí, no o depende",
  },
  {
    path: "/calculadora-ahorro-led-comunidad",
    icon: "edificio",
    title: "Ahorro LED en comunidades",
    text: "Para administradores y presidentes: el ahorro de pasar escaleras y garaje a LED con detectores.",
    result: "€/año y amortización",
  },
];

@Component({
  selector: "app-herramientas-page",
  standalone: true,
  imports: [CommonModule, RouterModule, BreadcrumbsComponent, IconComponent],
  template: `
    <app-breadcrumbs [items]="[{ label: 'Calculadoras' }]"></app-breadcrumbs>

    <section class="page-hero">
      <div class="wrap page-hero__copy">
        <p class="kicker">Calculadoras gratuitas</p>
        <h1>Calculadoras eléctricas para tu casa, tu coche y tu comunidad</h1>
        <p class="lead">
          Las cuentas que hacemos a diario en Electroria, para que las hagas tú en un minuto antes de llamar a nadie.
        </p>
      </div>
    </section>

    <section class="section" style="padding-top: 0">
      <div class="wrap tools-grid">
        <a class="tool-link" *ngFor="let h of herramientas" [routerLink]="h.path">
          <app-icon [name]="h.icon"></app-icon>
          <div>
            <h2>{{ h.title }}</h2>
            <p>{{ h.text }}</p>
            <span class="tag">{{ h.result }}</span>
          </div>
        </a>
      </div>
    </section>
  `,
})
export class HerramientasPageComponent implements OnInit {
  readonly herramientas = herramientas;

  constructor(private readonly seo: SeoService) {}

  ngOnInit(): void {
    this.seo.update({
      title: "Calculadoras eléctricas gratuitas",
      description:
        "Calculadoras gratuitas de potencia contratada, consumo de electrodomésticos, carga del coche eléctrico, ahorro LED en comunidades y test de boletín eléctrico.",
      path: PATH,
      keywords: ["calculadora eléctrica", "calculadora potencia luz", "calculadora consumo eléctrico"],
      schemas: [
        this.seo.createBreadcrumbSchema(
          buildBreadcrumbItems([
            { name: "Inicio", path: "/" },
            { name: "Calculadoras", path: PATH },
          ])
        ),
      ],
    });
  }
}
