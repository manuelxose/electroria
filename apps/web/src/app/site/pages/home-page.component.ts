import { CommonModule } from "@angular/common";
import { Component, Inject, OnInit } from "@angular/core";
import { DomSanitizer, SafeHtml } from "@angular/platform-browser";
import { RouterModule } from "@angular/router";
import { firstValueFrom } from "rxjs";
import {
  BLOG_REPOSITORY,
  BlogRepository,
} from "src/app/domain/repositories/blog.repository";
import { ContactFormComponent } from "../components/contact-form.component";
import {
  competitiveAdvantages,
  coverageHighlights,
  getServiceImage,
  heroHighlights,
  homeFaqs,
  legacyBlogPosts,
  localities,
  processSteps,
  serviceCards,
  SITE_PHONE_LABEL,
  SITE_WHATSAPP,
  trustMetrics,
  type ServiceEntry,
} from "../content/site-content";
import { serviceIcon as serviceIconSvg } from "../services/service-icons";
import { SeoService } from "../services/seo.service";

@Component({
  selector: "app-home-page",
  standalone: true,
  imports: [CommonModule, RouterModule, ContactFormComponent],
  template: `
    <section class="hero">
      <div class="wrap hero__grid">
        <div class="hero__copy">
          <p class="kicker rise">Electricistas en Vigo y Galicia</p>
          <h1>Electricistas en Vigo para instalaciones, cuadros a medida y urgencias</h1>
          <p class="hero__lead rise">
            Instalaciones eléctricas, cuadros a medida y mantenimiento para vivienda,
            comercio e industria en Galicia. Cada trabajo se entrega con el cuadro
            etiquetado, pruebas y documentación.
          </p>
          <div class="actions rise">
            <a class="btn btn--primary" href="/#presupuesto">Pedir presupuesto</a>
            <a class="btn btn--line" href="tel:+34682047802">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>
              {{ phoneLabel }}
            </a>
          </div>
          <ul class="hero__checks rise">
            <li *ngFor="let item of highlights">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>
              <span>{{ item }}</span>
            </li>
          </ul>
        </div>

        <div class="hero__media">
          <img
            class="hero__photo"
            src="/assets/images/hero-panel.webp"
            alt="Cuadro eléctrico industrial con protecciones magnetotérmicas y cables etiquetados"
            width="1024"
            height="1024"
            fetchpriority="high"
            decoding="async"
          >
          <div class="dossier">
            <div class="dossier__head">
              <span>Entrega de cuadro</span>
              <span>Incluido</span>
            </div>
            <ul>
              <li><span>Cuadro y cables etiquetados</span><span>Sí</span></li>
              <li><span>Esquema unifilar</span><span>Sí</span></li>
              <li><span>Pruebas de aislamiento</span><span>Sí</span></li>
              <li><span>Boletín y certificado</span><span>Sí</span></li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="lead-strip" id="presupuesto" aria-labelledby="lead-title">
      <div class="wrap">
        <div class="lead-strip__box on-dark">
          <div class="lead-strip__head">
            <h2 id="lead-title">Pide presupuesto sin compromiso</h2>
            <p>
              Te respondemos en menos de 24 horas laborables. Si es una avería, llama al
              <a class="link" href="tel:+34682047802">{{ phoneLabel }}</a>.
            </p>
          </div>
          <app-contact-form variant="compact"></app-contact-form>
        </div>
      </div>
    </section>

    <section class="section" aria-label="En cifras">
      <div class="wrap">
        <div class="facts">
          <div class="fact" *ngFor="let item of metrics">
            <strong>{{ item.value }}</strong>
            <span>{{ item.label }}</span>
            <p>{{ item.detail }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section" style="padding-top: 0">
      <div class="wrap">
        <div class="sec-head sec-head--row">
          <div class="stack">
            <p class="kicker">Servicios</p>
            <h2>Seis servicios eléctricos, un mismo estándar de entrega</h2>
            <p>
              Instalaciones, cuadros a medida, mantenimiento, automatización, eficiencia y
              urgencias 24/7 para vivienda, comercio e industria.
            </p>
          </div>
          <a class="link" routerLink="/servicios">Ver todos los servicios</a>
        </div>

        <div class="svc-grid">
          <article class="svc" *ngFor="let service of services; let i = index">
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
              <span class="tag">S-0{{ i + 1 }}</span>
            </div>
            <div class="svc__body">
              <h3>{{ service.name }}</h3>
              <p>{{ service.summary }}</p>
              <ul class="svc__list">
                <li *ngFor="let item of service.highlights.slice(0, 2)">{{ item }}</li>
              </ul>
              <div class="svc__foot">
                <a class="link" [routerLink]="service.seo.path">
                  Ver {{ service.shortName.toLowerCase() }}
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="section section--ink on-dark">
      <div class="wrap">
        <div class="sec-head">
          <p class="kicker">Por qué Electroria</p>
          <h2>Lo que no cambia en ninguna obra</h2>
        </div>
        <div class="why-grid">
          <article class="why" *ngFor="let item of advantages; let i = index">
            <span class="tag">0{{ i + 1 }}</span>
            <h3>{{ item.title }}</h3>
            <p>{{ item.description }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="sec-head">
          <p class="kicker">Cómo trabajamos</p>
          <h2>De la primera llamada a la entrega técnica</h2>
          <p>Un proceso claro para que sepas qué se hace, cuándo y con qué documentación se cierra.</p>
        </div>
        <ol class="steps">
          <li class="step" *ngFor="let step of process; let i = index">
            <span class="tag">P-0{{ i + 1 }}</span>
            <h3>{{ step.title }}</h3>
            <p>{{ step.description }}</p>
          </li>
        </ol>
      </div>
    </section>

    <section class="section section--tint">
      <div class="wrap split">
        <div class="stack-lg">
          <div class="sec-head" style="margin-bottom: 0">
            <p class="kicker">Cobertura</p>
            <h2>Base en Vigo, trabajo en toda Galicia</h2>
            <p>Si tu zona no aparece, escríbenos: los proyectos planificados los asumimos en cualquier punto de Galicia.</p>
          </div>
          <div class="chips">
            <a *ngFor="let locality of localityLinks" [routerLink]="locality.path">
              Electricista en {{ locality.label }}
            </a>
          </div>
          <a class="link" routerLink="/zonas">Ver zonas de trabajo</a>
        </div>
        <ul class="coverage-list">
          <li *ngFor="let item of coverage">
            <h3>{{ item.title }}</h3>
            <p>{{ item.description }}</p>
          </li>
        </ul>
      </div>
    </section>

    <section class="section" *ngIf="latestPosts.length">
      <div class="wrap">
        <div class="sec-head sec-head--row">
          <div class="stack">
            <p class="kicker">Blog técnico</p>
            <h2>Guías sobre instalaciones y cuadros eléctricos</h2>
          </div>
          <a class="link" routerLink="/blog">Ver todo el blog</a>
        </div>
        <div class="post-grid">
          <article class="post" *ngFor="let post of latestPosts">
            <a class="post__img" *ngIf="post.image" [routerLink]="post.path" tabindex="-1" aria-hidden="true">
              <img [src]="post.image" [alt]="post.title" width="1280" height="720" loading="lazy" decoding="async">
            </a>
            <p class="meta">{{ formatDate(post.publishedAt) }}</p>
            <h3><a [routerLink]="post.path">{{ post.title }}</a></h3>
            <p>{{ post.summary }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section section--tint" aria-labelledby="faq-title">
      <div class="wrap">
        <div class="sec-head">
          <p class="kicker">Preguntas frecuentes</p>
          <h2 id="faq-title">Preguntas sobre instalaciones eléctricas en Vigo</h2>
        </div>
        <div class="faq">
          <details *ngFor="let item of faqs">
            <summary>{{ item.question }}</summary>
            <p>{{ item.answer }}</p>
          </details>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="cta-band on-dark">
          <div>
            <h2>¿Tienes una avería o un proyecto en mente?</h2>
            <p>Llámanos o escríbenos por WhatsApp. Revisamos el alcance contigo antes de presupuestar.</p>
          </div>
          <div class="actions">
            <a class="btn btn--primary" href="tel:+34682047802">Llamar al {{ phoneLabel }}</a>
            <a class="btn btn--wa" [href]="whatsapp" target="_blank" rel="noopener">WhatsApp</a>
            <a class="btn btn--line" routerLink="/contacto">Formulario completo</a>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class HomePageComponent implements OnInit {
  highlights = heroHighlights;
  metrics = trustMetrics;
  services = serviceCards;
  advantages = competitiveAdvantages;
  coverage = coverageHighlights;
  process = processSteps;
  faqs = homeFaqs;
  whatsapp = SITE_WHATSAPP;
  phoneLabel = SITE_PHONE_LABEL;
  localityLinks = localities.map((locality) => ({
    label: locality.name,
    path: locality.seo.path,
  }));
  latestPosts: Array<{
    title: string;
    summary: string;
    path: string;
    publishedAt: string;
    image: string | null;
  }> = legacyBlogPosts
    .map((post) => ({
      title: post.title,
      summary: post.summary,
      path: post.seo.path,
      publishedAt: post.publishedAt,
      image: post.featuredImage || null,
    }))
    .sort((left, right) => right.publishedAt.localeCompare(left.publishedAt))
    .slice(0, 3);

  imageOf(service: ServiceEntry): string | undefined {
    return getServiceImage(service.slug);
  }

  serviceIcon(slug: string): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(serviceIconSvg(slug));
  }

  constructor(
    private readonly seo: SeoService,
    private readonly sanitizer: DomSanitizer,
    @Inject(BLOG_REPOSITORY) private readonly blogRepository: BlogRepository
  ) {}

  ngOnInit(): void {
    this.seo.update({
      title: "Electricista en Vigo: instalaciones y urgencias",
      description:
        "Electricistas en Vigo y Galicia: instalaciones eléctricas, cuadros a medida, mantenimiento y urgencias 24 horas. Pide presupuesto sin compromiso.",
      path: "/",
      keywords: [
        "electricistas en vigo",
        "electricista vigo urgencias",
        "instalaciones electricas galicia",
        "cuadros electricos a medida",
        "mantenimiento electrico",
      ],
      schemas: [
        this.seo.createFaqSchema(this.faqs),
      ],
    });

    void this.loadLatestPosts();
  }

  private async loadLatestPosts(): Promise<void> {
    try {
      const snapshot = await firstValueFrom(this.blogRepository.list());
      const docs = snapshot?.docs ?? [];
      const posts = docs
        .map((doc: any) => {
          const data = typeof doc.data === "function" ? doc.data() : doc;
          return {
            title: String(data.title ?? ""),
            summary: String(data.shortDescription ?? data.excerpt ?? ""),
            path: `/blog/${String(data.slug ?? "")}`,
            publishedAt: String(data.publishedAt ?? data.createdAt ?? ""),
            image: String(data.featuredImage ?? "").trim() || null,
          };
        })
        .filter((post) => post.title && post.path !== "/blog/")
        .sort((left, right) => right.publishedAt.localeCompare(left.publishedAt))
        .slice(0, 3);

      if (posts.length) {
        this.latestPosts = posts;
      }
    } catch {
      // La home no depende del blog: sin artículos, la sección se oculta.
    }
  }

  formatDate(value: string): string {
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) {
      return "Publicado recientemente";
    }

    return parsed.toLocaleDateString("es-ES", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }
}
