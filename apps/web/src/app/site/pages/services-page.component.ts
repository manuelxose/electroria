import { BreadcrumbsComponent } from "../components/breadcrumbs.component";
import { CommonModule } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { DomSanitizer, SafeHtml } from "@angular/platform-browser";
import { RouterModule } from "@angular/router";
import {
  buildBreadcrumbItems,
  getServiceImage,
  serviceFaqs,
  serviceGroups,
  services,
  SITE_URL,
  type ServiceEntry,
} from "../content/site-content";
import { serviceIcon as serviceIconSvg } from "../services/service-icons";
import { SeoService } from "../services/seo.service";

@Component({
  selector: "app-services-page",
  standalone: true,
  imports: [CommonModule, RouterModule, BreadcrumbsComponent],
  template: `
    <app-breadcrumbs [items]="[{ label: 'Servicios' }]"></app-breadcrumbs>

    <section class="page-hero">
      <div class="wrap page-hero__copy">
        <p class="kicker">Servicios</p>
        <h1>Servicios eléctricos en Vigo y Galicia</h1>
        <p class="lead">
          Instalaciones, cuadros a medida, mantenimiento, automatización, eficiencia y
          urgencias para vivienda, comercio e industria. Elige el servicio o cuéntanos tu caso.
        </p>
        <div class="actions">
          <a class="btn btn--primary" routerLink="/contacto">Pedir presupuesto</a>
          <a class="btn btn--line" href="tel:+34682047802">Llamar al 682 04 78 02</a>
        </div>
      </div>
    </section>

    <section class="section" style="padding-top: 0" *ngFor="let group of groups">
      <div class="wrap">
        <div class="sec-head">
          <h2>{{ group.title }}</h2>
          <p>{{ group.description }}</p>
        </div>
        <div class="svc-grid">
          <article class="svc" *ngFor="let service of servicesOf(group.serviceSlugs)">
            <div class="svc__media">
              <img
                *ngIf="imageOf(service) as image"
                [src]="image"
                [alt]="service.name"
                width="1024"
                height="1024"
                loading="lazy"
                decoding="async"
              >
              <span class="tag">{{ service.badge }}</span>
            </div>
            <div class="svc__body">
              <h3>{{ service.name }}</h3>
              <p>{{ service.summary }}</p>
              <ul class="svc__list">
                <li *ngFor="let item of service.deliverables.slice(0, 3)">{{ item }}</li>
              </ul>
              <div class="svc__foot">
                <a class="link" [routerLink]="service.seo.path">Ver servicio</a>
                <a class="link" routerLink="/contacto">Pedir presupuesto</a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="section section--tint">
      <div class="wrap">
        <div class="sec-head">
          <p class="kicker">Preguntas frecuentes</p>
          <h2>Dudas habituales antes de contratar</h2>
        </div>
        <div class="faq">
          <details *ngFor="let item of faqs">
            <summary>{{ item.question }}</summary>
            <p>{{ item.answer }}</p>
          </details>
        </div>
      </div>
    </section>
  `,
})
export class ServicesPageComponent implements OnInit {
  groups = serviceGroups;
  serviceList = services;
  faqs = serviceFaqs;

  constructor(
    private readonly seo: SeoService,
    private readonly sanitizer: DomSanitizer
  ) {}

  ngOnInit(): void {
    this.seo.update({
      title: "Servicios eléctricos en Vigo y Galicia",
      description:
        "Servicios de Electroria: instalaciones eléctricas, cuadros a medida, mantenimiento preventivo, automatización industrial, eficiencia energética y emergencias 24/7.",
      path: "/servicios",
      keywords: [
        "servicios electricos vigo",
        "instalaciones electricas galicia",
        "cuadros electricos a medida",
      ],
      schemas: [
        this.seo.createBreadcrumbSchema(
          buildBreadcrumbItems([
            { name: "Inicio", path: "/" },
            { name: "Servicios", path: "/servicios" },
          ])
        ),
        this.seo.createFaqSchema(this.faqs),
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Servicios eléctricos de Electroria",
          itemListElement: services.map((service, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: service.name,
            url: `${SITE_URL}${service.seo.path}`,
          })),
        },
      ],
    });
  }

  servicesOf(slugs: string[]): ServiceEntry[] {
    return slugs
      .map((slug) => services.find((service) => service.slug === slug))
      .filter((service): service is ServiceEntry => Boolean(service));
  }

  imageOf(service: ServiceEntry): string | undefined {
    return getServiceImage(service.slug);
  }

  serviceIcon(slug: string): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(serviceIconSvg(slug));
  }
}
