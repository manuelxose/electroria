import { CommonModule } from "@angular/common";
import { Component, DestroyRef, OnInit, inject } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { ActivatedRoute, RouterModule } from "@angular/router";
import { BreadcrumbsComponent } from "../components/breadcrumbs.component";
import { ContactFormComponent } from "../components/contact-form.component";
import {
  buildBreadcrumbItems,
  getLocalityBySlug,
  getServiceBySlug,
  type LocalityEntry,
  type ServiceEntry,
} from "../content/site-content";
import {
  getLocalLanding,
  landingsForLocality,
  landingsForService,
  type LocalLandingEntry,
} from "../content/local-landings";
import { SeoService } from "../services/seo.service";

@Component({
  selector: "app-local-landing-page",
  standalone: true,
  imports: [CommonModule, RouterModule, BreadcrumbsComponent, ContactFormComponent],
  template: `
    <ng-container *ngIf="landing && service && locality; else missing">
      <app-breadcrumbs
        [items]="[
          { label: 'Servicios', path: '/servicios' },
          { label: service.shortName, path: service.seo.path },
          { label: locality.name }
        ]"
      ></app-breadcrumbs>

      <section class="page-hero">
        <div class="wrap page-hero__copy">
          <p class="kicker">{{ service.shortName }} · {{ locality.name }}</p>
          <h1>{{ landing.h1 }}</h1>
          <p class="lead">{{ landing.intro[0] }}</p>
          <div class="actions">
            <a class="btn btn--primary" [href]="landing.seo.path + '#presupuesto'">Pedir presupuesto</a>
            <a class="btn btn--line" href="tel:+34682047802">Llamar al 682 04 78 02</a>
          </div>
        </div>
      </section>

      <section class="section" style="padding-top: 0">
        <div class="wrap split">
          <div class="sec-head sec-head--sm" style="margin-bottom: 0">
            <p class="kicker">Cómo lo hacemos</p>
            <h2>{{ service.shortName }} en {{ locality.name }}, paso a paso</h2>
          </div>
          <div class="stack-lg">
            <p style="font-size: 1.0625rem; color: var(--ink-2)">{{ landing.intro[1] }}</p>
            <ul class="checklist">
              <li *ngFor="let item of landing.scope">{{ item }}</li>
            </ul>
          </div>
        </div>
      </section>

      <section class="section section--tint">
        <div class="wrap">
          <div class="sec-head">
            <p class="kicker">Casos habituales</p>
            <h2>Cuándo nos llaman en {{ locality.name }}</h2>
          </div>
          <div class="cols-2">
            <article class="panel" *ngFor="let item of landing.scenarios; let i = index">
              <span class="tag" style="justify-self: start">C-0{{ i + 1 }}</span>
              <h3>{{ item.title }}</h3>
              <p>{{ item.text }}</p>
            </article>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="wrap split">
          <div class="sec-head sec-head--sm" style="margin-bottom: 0">
            <p class="kicker">Normativa y trámites</p>
            <h2>Qué exige la normativa y qué te entregamos</h2>
          </div>
          <ul class="checklist">
            <li *ngFor="let item of landing.compliance">{{ item }}</li>
          </ul>
        </div>
      </section>

      <section class="section" *ngIf="landing.budgetFactors?.length || landing.beforeVisit?.length">
        <div class="wrap cols-2">
          <div class="panel" *ngIf="landing.budgetFactors?.length">
            <span class="tag" style="justify-self: start">Presupuesto</span>
            <h2 style="font-size: 1.25rem">De qué depende el precio en {{ locality.name }}</h2>
            <ul class="checklist">
              <li *ngFor="let item of landing.budgetFactors">{{ item }}</li>
            </ul>
          </div>
          <div class="panel" *ngIf="landing.beforeVisit?.length">
            <span class="tag" style="justify-self: start">Antes de la visita</span>
            <h2 style="font-size: 1.25rem">Qué conviene tener a mano</h2>
            <ul class="checklist">
              <li *ngFor="let item of landing.beforeVisit">{{ item }}</li>
            </ul>
          </div>
        </div>
      </section>

      <section class="section section--tint">
        <div class="wrap">
          <div class="sec-head">
            <p class="kicker">Preguntas frecuentes</p>
            <h2>Preguntas sobre {{ service.shortName.toLowerCase() }} en {{ locality.name }}</h2>
          </div>
          <div class="faq">
            <details *ngFor="let item of landing.faqs">
              <summary>{{ item.question }}</summary>
              <p>{{ item.answer }}</p>
            </details>
          </div>
        </div>
      </section>

      <section class="section" id="presupuesto">
        <div class="wrap form-grid">
          <div class="stack">
            <p class="kicker">Presupuesto en {{ locality.name }}</p>
            <h2 style="font-size: clamp(1.75rem, 1.2rem + 2.2vw, 2.75rem); letter-spacing: -0.02em">
              Pide presupuesto de {{ service.shortName.toLowerCase() }} en {{ locality.name }}
            </h2>
            <p style="color: var(--ink-2)">
              Cuéntanos qué necesitas. Te respondemos en menos de 24 horas laborables.
            </p>
          </div>
          <div class="panel on-dark" style="background: var(--tint-amber); border-color: var(--tint-amber-2)">
            <app-contact-form variant="compact"></app-contact-form>
          </div>
        </div>
      </section>

      <section class="section section--tint">
        <div class="wrap">
          <div class="sec-head">
            <p class="kicker">Sigue explorando</p>
            <h2>Más sobre este servicio y esta zona</h2>
          </div>
          <ul class="chips">
            <li><a [routerLink]="service.seo.path">{{ service.name }}</a></li>
            <li><a [routerLink]="locality.seo.path">Electricista en {{ locality.name }}</a></li>
            <li *ngFor="let other of otherInLocality">
              <a [routerLink]="other.seo.path">{{ nameOf(other) }} en {{ locality.name }}</a>
            </li>
            <li *ngFor="let other of sameServiceElsewhere">
              <a [routerLink]="other.seo.path">{{ service.shortName }} en {{ nameOfLocality(other) }}</a>
            </li>
          </ul>
        </div>
      </section>
    </ng-container>

    <ng-template #missing>
      <section class="page-hero">
        <div class="wrap page-hero__copy">
          <h1>Esta página no existe</h1>
          <p class="lead">Puedes ver todos los servicios o escribirnos para revisar tu caso.</p>
          <div class="actions">
            <a class="btn btn--primary" routerLink="/servicios">Ver servicios</a>
            <a class="btn btn--line" routerLink="/contacto">Contactar</a>
          </div>
        </div>
      </section>
    </ng-template>
  `,
})
export class LocalLandingPageComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);

  landing?: LocalLandingEntry;
  service?: ServiceEntry;
  locality?: LocalityEntry;
  otherInLocality: LocalLandingEntry[] = [];
  sameServiceElsewhere: LocalLandingEntry[] = [];

  constructor(
    private readonly route: ActivatedRoute,
    private readonly seo: SeoService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      const serviceSlug = params.get("slug");
      const zoneSlug = params.get("zona");
      this.landing = getLocalLanding(serviceSlug, zoneSlug);
      this.service = getServiceBySlug(serviceSlug);
      this.locality = getLocalityBySlug(zoneSlug);

      if (!this.landing || !this.service || !this.locality) {
        this.seo.update({
          title: "Página no encontrada",
          description: "La URL solicitada no corresponde a una página activa de Electroria.",
          path: "/404",
          noIndex: true,
        });
        return;
      }

      const { landing, service, locality } = this;
      this.otherInLocality = landingsForLocality(locality.slug).filter(
        (entry) => entry.serviceSlug !== service.slug
      );
      this.sameServiceElsewhere = landingsForService(service.slug).filter(
        (entry) => entry.localitySlug !== locality.slug
      );

      this.seo.update({
        title: landing.seo.title,
        description: landing.seo.description,
        path: landing.seo.path,
        keywords: landing.seo.keywords,
        schemas: [
          this.seo.createBreadcrumbSchema(
            buildBreadcrumbItems([
              { name: "Inicio", path: "/" },
              { name: "Servicios", path: "/servicios" },
              { name: service.shortName, path: service.seo.path },
              { name: locality.name, path: landing.seo.path },
            ])
          ),
          this.seo.createServiceSchema(
            `${service.name} en ${locality.name}`,
            landing.seo.description,
            landing.seo.path,
            locality.name
          ),
          this.seo.createFaqSchema(landing.faqs),
        ],
      });
    });
  }

  nameOf(entry: LocalLandingEntry): string {
    return getServiceBySlug(entry.serviceSlug)?.shortName ?? entry.serviceSlug;
  }

  nameOfLocality(entry: LocalLandingEntry): string {
    return getLocalityBySlug(entry.localitySlug)?.name ?? entry.localitySlug;
  }
}
