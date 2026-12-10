import { getLocalLanding } from "../content/local-landings";
import { nearbyLocalities } from "../content/local-seo";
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
  type LocalityEntry,
  type ServiceEntry,
} from "../content/site-content";
import { SeoService } from "../services/seo.service";

@Component({
  selector: "app-locality-page",
  standalone: true,
  imports: [CommonModule, RouterModule, BreadcrumbsComponent, ContactFormComponent],
  template: `
    <ng-container *ngIf="locality as current; else missingLocality">
      <app-breadcrumbs
        [items]="[{ label: 'Cobertura', path: '/zonas' }, { label: current.name }]"
      ></app-breadcrumbs>

      <section class="page-hero">
        <div class="wrap page-hero__copy">
          <p class="kicker">{{ current.eyebrow }}</p>
          <h1>{{ current.title }}</h1>
          <p class="lead">{{ current.intro }}</p>
          <div class="actions">
            <a class="btn btn--primary" [href]="current.seo.path + '#presupuesto'">Pedir presupuesto</a>
            <a class="btn btn--line" href="tel:+34682047802">Llamar al 682 04 78 02</a>
          </div>
        </div>
      </section>

      <section class="section" style="padding-top: 0">
        <div class="wrap cols-3">
          <div class="panel" *ngFor="let item of current.highlights; let i = index">
            <span class="tag" style="justify-self: start">0{{ i + 1 }}</span>
            <h2 style="font-size: 1.0625rem; line-height: 1.35">{{ item }}</h2>
          </div>
        </div>
      </section>

      <section class="section" style="padding-top: 0" *ngIf="current.context?.length">
        <div class="wrap split">
          <div class="sec-head sec-head--sm" style="margin-bottom: 0">
            <p class="kicker">Contexto local</p>
            <h2>Trabajar en {{ current.name }}</h2>
          </div>
          <div class="stack-lg">
            <p *ngFor="let paragraph of current.context" style="font-size: 1.0625rem; color: var(--ink-2)">
              {{ paragraph }}
            </p>
          </div>
        </div>
      </section>

      <section class="section section--tint">
        <div class="wrap">
          <div class="sec-head">
            <p class="kicker">Servicios en {{ current.name }}</p>
            <h2>Qué hacemos en {{ current.name }}</h2>
          </div>
          <div class="svc-grid">
            <article class="svc" *ngFor="let service of coveredServices">
              <div class="svc__media">
                <img
                  *ngIf="imageOf(service) as image"
                  [src]="image"
                  [alt]="service.name + ' en ' + current.name"
                  width="1024"
                  height="1024"
                  loading="lazy"
                  decoding="async"
                >
              </div>
              <div class="svc__body">
                <h3>{{ service.name }}</h3>
                <p>{{ service.summary }}</p>
                <div class="svc__foot">
                  <a class="link" [routerLink]="landingPath(service, current.slug) || service.seo.path">
                    {{ service.shortName }} en {{ current.name }}
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="wrap">
          <div class="sec-head">
            <p class="kicker">Preguntas frecuentes</p>
            <h2>Preguntas sobre electricistas en {{ current.name }}</h2>
          </div>
          <div class="faq">
            <details *ngFor="let item of current.faqs">
              <summary>{{ item.question }}</summary>
              <p>{{ item.answer }}</p>
            </details>
          </div>
        </div>
      </section>

      <section class="section section--tint" *ngIf="nearby.length">
        <div class="wrap">
          <div class="sec-head sec-head--sm">
            <p class="kicker">Zonas cercanas</p>
            <h2>También trabajamos cerca de {{ current.name }}</h2>
          </div>
          <div class="chips">
            <a class="chip" *ngFor="let zone of nearby" [routerLink]="zone.seo.path">Electricista en {{ zone.name }}</a>
          </div>
        </div>
      </section>

      <section class="section section--ink on-dark" id="presupuesto">
        <div class="wrap form-grid">
          <div class="stack">
            <p class="kicker">Presupuesto en {{ current.name }}</p>
            <h2 style="font-size: clamp(1.75rem, 1.2rem + 2.2vw, 2.75rem); letter-spacing: -0.02em">
              Cuéntanos qué necesitas en {{ current.name }}
            </h2>
            <p>Revisamos alcance, plazo y presupuesto contigo. Respuesta en menos de 24 horas laborables.</p>
          </div>
          <app-contact-form variant="compact"></app-contact-form>
        </div>
      </section>
    </ng-container>

    <ng-template #missingLocality>
      <section class="page-hero">
        <div class="wrap page-hero__copy">
          <h1>La zona solicitada no existe</h1>
          <p class="lead">Revisa la página de cobertura o contacta directamente.</p>
          <div class="actions">
            <a class="btn btn--primary" routerLink="/zonas">Ver cobertura</a>
            <a class="btn btn--line" routerLink="/contacto">Contactar</a>
          </div>
        </div>
      </section>
    </ng-template>
  `,
})
export class LocalityPageComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);

  locality?: LocalityEntry;
  coveredServices: ServiceEntry[] = [];
  nearby: LocalityEntry[] = [];

  constructor(
    private readonly route: ActivatedRoute,
    private readonly seo: SeoService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      const slug = params.get("slug");
      this.locality = getLocalityBySlug(slug);
      this.coveredServices = (this.locality?.servicesCovered ?? [])
        .map((serviceSlug) => getServiceBySlug(serviceSlug))
        .filter((service): service is ServiceEntry => Boolean(service));

      this.nearby = this.locality ? nearbyLocalities(this.locality.slug) : [];

      if (!this.locality) {
        this.seo.update({
          title: "Zona no encontrada",
          description: "La zona solicitada no existe en la cobertura de Electroria.",
          path: "/404",
          noIndex: true,
        });
        return;
      }

      this.seo.update({
        title: this.locality.seo.title,
        description: this.locality.seo.description,
        path: this.locality.seo.path,
        keywords: this.locality.seo.keywords,
        schemas: [
          this.seo.createBreadcrumbSchema(
            buildBreadcrumbItems([
              { name: "Inicio", path: "/" },
              { name: "Cobertura", path: "/zonas" },
              { name: this.locality.name, path: this.locality.seo.path },
            ])
          ),
          this.seo.createFaqSchema(this.locality.faqs),
          this.seo.createServiceSchema(
            `Electricista en ${this.locality.name}`,
            this.locality.seo.description,
            this.locality.seo.path,
            this.locality.name
          ),
        ],
      });
    });
  }

  landingPath(service: ServiceEntry, zone: string): string | undefined {
    return getLocalLanding(service.slug, zone)?.seo.path;
  }

  imageOf(service: ServiceEntry): string | undefined {
    return getServiceImage(service.slug);
  }
}
