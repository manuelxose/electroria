import { landingsForService, type LocalLandingEntry } from "../content/local-landings";
import { BreadcrumbsComponent } from "../components/breadcrumbs.component";
import { ContactFormComponent } from "../components/contact-form.component";
import { CommonModule } from "@angular/common";
import { Component, DestroyRef, OnInit, inject } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { ActivatedRoute, RouterModule } from "@angular/router";
import {
  buildBreadcrumbItems,
  getLocalityBySlug,
  getServiceBySlug,
  getServiceImage,
  services,
  type ServiceEntry,
} from "../content/site-content";
import { SeoService } from "../services/seo.service";

@Component({
  selector: "app-service-detail-page",
  standalone: true,
  imports: [CommonModule, RouterModule, BreadcrumbsComponent, ContactFormComponent],
  template: `
    <ng-container *ngIf="service as current; else missingService">
      <app-breadcrumbs
        [items]="[{ label: 'Servicios', path: '/servicios' }, { label: current.shortName }]"
      ></app-breadcrumbs>

      <section class="page-hero">
        <div class="wrap page-hero__grid page-hero__grid--media">
          <div class="page-hero__copy">
            <p class="kicker">{{ current.badge }}</p>
            <h1>{{ current.name }} en Vigo y Galicia</h1>
            <p class="lead">{{ current.heroIntro }}</p>
            <div class="actions">
              <a class="btn btn--primary" [href]="current.seo.path + '#presupuesto'">Pedir presupuesto</a>
              <a class="btn btn--line" href="tel:+34682047802">Llamar al 682 04 78 02</a>
            </div>
          </div>
          <img
            *ngIf="imageOf(current) as image"
            class="page-hero__photo"
            [src]="image"
            [alt]="current.name"
            width="1024"
            height="1024"
            fetchpriority="high"
            decoding="async"
          >
        </div>
      </section>

      <section class="section" style="padding-top: 0">
        <div class="wrap split">
          <div class="sec-head sec-head--sm" style="margin-bottom: 0">
            <p class="kicker">Alcance</p>
            <h2>{{ current.heroTitle }}</h2>
          </div>
          <ul class="checklist">
            <li *ngFor="let item of current.highlights">{{ item }}</li>
          </ul>
        </div>
      </section>

      <section class="section section--tint">
        <div class="wrap cols-2">
          <div class="panel">
            <h2>Qué entregamos</h2>
            <ul class="checklist">
              <li *ngFor="let item of current.deliverables">{{ item }}</li>
            </ul>
          </div>
          <div class="panel">
            <h2>Por qué se contrata</h2>
            <ul class="checklist">
              <li *ngFor="let item of current.differentiators">{{ item }}</li>
            </ul>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="wrap split">
          <div class="sec-head" style="margin-bottom: 0">
            <p class="kicker">Dónde encaja</p>
            <h2>Para quién es este servicio</h2>
          </div>
          <ul class="chips">
            <li *ngFor="let sector of current.sectors"><span class="tag">{{ sector }}</span></li>
          </ul>
        </div>
      </section>

      <section class="section" style="padding-top: 0" *ngIf="landings.length">
        <div class="wrap split">
          <div class="sec-head sec-head--sm" style="margin-bottom: 0">
            <p class="kicker">Por zonas</p>
            <h2>{{ current.shortName }} en tu localidad</h2>
          </div>
          <ul class="chips">
            <li *ngFor="let item of landings">
              <a [routerLink]="item.seo.path">{{ current.shortName }} en {{ zoneName(item.localitySlug) }}</a>
            </li>
          </ul>
        </div>
      </section>

      <section class="section section--tint">
        <div class="wrap">
          <div class="sec-head">
            <p class="kicker">Preguntas frecuentes</p>
            <h2>Preguntas sobre {{ current.shortName.toLowerCase() }}</h2>
          </div>
          <div class="faq">
            <details *ngFor="let item of current.faqs">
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
              Pide presupuesto de {{ current.shortName.toLowerCase() }}
            </h2>
            <p>Cuéntanos qué necesitas. Te respondemos en menos de 24 horas laborables.</p>
          </div>
          <app-contact-form variant="compact"></app-contact-form>
        </div>
      </section>

      <section class="section">
        <div class="wrap">
          <div class="sec-head">
            <p class="kicker">Relacionados</p>
            <h2>Otros servicios</h2>
          </div>
          <div class="svc-grid">
            <article class="svc" *ngFor="let item of relatedServices">
              <div class="svc__body">
                <span class="tag" style="justify-self: start; align-self: start">{{ item.badge }}</span>
                <h3>{{ item.name }}</h3>
                <p>{{ item.summary }}</p>
                <div class="svc__foot">
                  <a class="link" [routerLink]="item.seo.path">Ver servicio</a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </ng-container>

    <ng-template #missingService>
      <section class="page-hero">
        <div class="wrap page-hero__copy">
          <h1>Este servicio no existe</h1>
          <p class="lead">Puedes volver al listado de servicios o escribirnos para revisar tu caso.</p>
          <div class="actions">
            <a class="btn btn--primary" routerLink="/servicios">Ver servicios</a>
            <a class="btn btn--line" routerLink="/contacto">Contactar</a>
          </div>
        </div>
      </section>
    </ng-template>
  `,
})
export class ServiceDetailPageComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);

  service?: ServiceEntry;
  relatedServices: ServiceEntry[] = [];
  landings: LocalLandingEntry[] = [];

  zoneName(slug: string): string {
    return getLocalityBySlug(slug)?.name ?? slug;
  }

  imageOf(service: ServiceEntry): string | undefined {
    return getServiceImage(service.slug);
  }

  constructor(
    private readonly route: ActivatedRoute,
    private readonly seo: SeoService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      const slug = params.get("slug");
      this.service = getServiceBySlug(slug);
      this.landings = landingsForService(slug ?? "");
      this.relatedServices = services
        .filter((service) => service.slug !== slug)
        .slice(0, 3);

      if (!this.service) {
        this.seo.update({
          title: "Servicio no encontrado",
          description: "La URL solicitada no corresponde a un servicio activo de Electroria.",
          path: "/404",
          noIndex: true,
        });
        return;
      }

      this.seo.update({
        title: this.service.seo.title,
        description: this.service.seo.description,
        path: this.service.seo.path,
        keywords: this.service.seo.keywords,
        schemas: [
          this.seo.createBreadcrumbSchema(
            buildBreadcrumbItems([
              { name: "Inicio", path: "/" },
              { name: "Servicios", path: "/servicios" },
              { name: this.service.name, path: this.service.seo.path },
            ])
          ),
          this.seo.createServiceSchema(
            this.service.name,
            this.service.seo.description,
            this.service.seo.path
          ),
          this.seo.createFaqSchema(this.service.faqs),
        ],
      });
    });
  }
}
