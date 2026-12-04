import { BreadcrumbsComponent } from "../components/breadcrumbs.component";
import { CommonModule } from "@angular/common";
import { Component, DestroyRef, OnInit, inject } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { ActivatedRoute, RouterModule } from "@angular/router";
import { buildBreadcrumbItems, getInfoPageByKey } from "../content/site-content";
import { SeoService } from "../services/seo.service";

@Component({
  selector: "app-info-page",
  standalone: true,
  imports: [CommonModule, RouterModule, BreadcrumbsComponent],
  template: `
    <ng-container *ngIf="page as current; else missingPage">
      <app-breadcrumbs [items]="[{ label: current.eyebrow }]"></app-breadcrumbs>

      <section class="page-hero">
        <div class="wrap page-hero__grid" [class.page-hero__grid--media]="current.image">
          <div class="page-hero__copy">
            <p class="kicker">{{ current.eyebrow }}</p>
            <h1>{{ current.title }}</h1>
            <p class="lead">{{ current.intro }}</p>
            <div class="chips" *ngIf="current.heroChips?.length">
              <a *ngFor="let chip of current.heroChips" [routerLink]="chip.path">{{ chip.label }}</a>
            </div>
          </div>
          <img
            *ngIf="current.image"
            class="page-hero__photo"
            [src]="current.image"
            [alt]="current.title"
            width="1024"
            height="1024"
            fetchpriority="high"
            decoding="async"
          >
        </div>
      </section>

      <section class="section" style="padding-top: 0" *ngIf="current.highlights?.length">
        <div class="wrap cols-3">
          <div class="panel" *ngFor="let item of current.highlights; let i = index">
            <span class="tag" style="justify-self: start">0{{ i + 1 }}</span>
            <h2>{{ item.title }}</h2>
            <p>{{ item.description }}</p>
          </div>
        </div>
      </section>

      <section class="section" style="padding-top: 0" *ngFor="let section of current.sections">
        <div class="wrap split" style="border-top: 1px solid var(--line); padding-top: 48px">
          <h2 style="font-size: clamp(1.5rem, 1.1rem + 1.6vw, 2.25rem); letter-spacing: -0.02em">
            {{ section.title }}
          </h2>
          <div class="stack-lg">
            <p *ngFor="let paragraph of section.paragraphs" style="color: var(--ink-2); font-size: 1.0625rem">
              {{ paragraph }}
            </p>
            <ul class="checklist" *ngIf="section.bullets?.length">
              <li *ngFor="let item of section.bullets">{{ item }}</li>
            </ul>
            <ul class="zone-links" *ngIf="section.links?.length">
              <li *ngFor="let link of section.links">
                <a [routerLink]="link.path">{{ link.label }}</a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section class="section section--tint" *ngIf="current.faqs?.length">
        <div class="wrap">
          <div class="sec-head">
            <p class="kicker">Preguntas frecuentes</p>
            <h2>Preguntas frecuentes</h2>
          </div>
          <div class="faq">
            <details *ngFor="let item of current.faqs">
              <summary>{{ item.question }}</summary>
              <p>{{ item.answer }}</p>
            </details>
          </div>
        </div>
      </section>

      <section class="section" *ngIf="current.ctaLabel && current.ctaPath">
        <div class="wrap">
          <div class="cta-band on-dark">
            <div>
              <h2>¿Lo vemos aplicado a tu caso?</h2>
              <p>Revisamos el alcance contigo y te decimos qué haría falta, sin compromiso.</p>
            </div>
            <div class="actions">
              <a class="btn btn--primary" [routerLink]="current.ctaPath">{{ current.ctaLabel }}</a>
              <a class="btn btn--line" routerLink="/servicios">Ver servicios</a>
            </div>
          </div>
        </div>
      </section>
    </ng-container>

    <ng-template #missingPage>
      <section class="page-hero">
        <div class="wrap page-hero__copy">
          <h1>La página solicitada no existe</h1>
          <p class="lead">Vuelve al inicio o explora los servicios principales.</p>
          <div class="actions">
            <a class="btn btn--primary" routerLink="/">Ir al inicio</a>
            <a class="btn btn--line" routerLink="/servicios">Ver servicios</a>
          </div>
        </div>
      </section>
    </ng-template>
  `,
})
export class InfoPageComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);

  page = getInfoPageByKey("empresa");

  constructor(
    private readonly route: ActivatedRoute,
    private readonly seo: SeoService
  ) {}

  ngOnInit(): void {
    this.route.data.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((data) => {
      const pageKey = String(data["pageKey"] || "");
      this.page = getInfoPageByKey(pageKey);

      if (!this.page) {
        this.seo.update({
          title: "Página no encontrada",
          description: "La URL solicitada no corresponde a una página pública de Electroria.",
          path: "/404",
          noIndex: true,
        });
        return;
      }

      this.seo.update({
        title: this.page.seo.title,
        description: this.page.seo.description,
        path: this.page.seo.path,
        keywords: this.page.seo.keywords,
        schemas: [
          this.seo.createBreadcrumbSchema(
            buildBreadcrumbItems([
              { name: "Inicio", path: "/" },
              { name: this.page.eyebrow, path: this.page.seo.path },
            ])
          ),
          ...(this.page.faqs?.length ? [this.seo.createFaqSchema(this.page.faqs)] : []),
        ],
      });
    });
  }
}
