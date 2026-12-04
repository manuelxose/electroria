import { BreadcrumbsComponent } from "../components/breadcrumbs.component";
import { CommonModule } from "@angular/common";
import { Component, DestroyRef, Inject, OnInit, inject } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { ActivatedRoute, RouterModule } from "@angular/router";
import { firstValueFrom } from "rxjs";
import {
  BLOG_REPOSITORY,
  BlogRepository,
} from "src/app/domain/repositories/blog.repository";
import { formatSpanishDate, sanitizeLegacyArticleHtml } from "../content/blog-helpers";
import {
  BlogPostEntry,
  buildBreadcrumbItems,
  getBlogPostBySlug,
  legacyBlogPosts,
} from "../content/site-content";
import { SeoService } from "../services/seo.service";

type RelatedPostView = {
  title: string;
  summary: string;
  category: string;
  path: string;
};

type ArticleView = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  contentHtml: string;
  publishedLabel: string;
  publishedAt: string;
  updatedAt: string | null;
  readingTimeLabel: string;
  path: string;
  featuredImage: string | null;
  seoTitle: string | null;
  seoDescription: string | null;
};

@Component({
  selector: "app-article-page",
  standalone: true,
  imports: [CommonModule, RouterModule, BreadcrumbsComponent],
  template: `
    <ng-container *ngIf="article as current; else articleNotFound">
      <app-breadcrumbs
        [items]="[{ label: 'Blog', path: '/blog' }, { label: current.title }]"
      ></app-breadcrumbs>

      <article>
        <header class="page-hero" style="padding-bottom: 32px">
          <div class="wrap page-hero__copy">
            <p class="kicker">{{ current.category }}</p>
            <h1>{{ current.title }}</h1>
            <p class="lead">{{ current.summary }}</p>
            <p class="meta">{{ current.readingTimeLabel }} · {{ current.publishedLabel }}</p>
          </div>
        </header>

        <div class="wrap" *ngIf="current.featuredImage" style="margin-bottom: 48px">
          <img
            class="article-photo"
            [src]="current.featuredImage"
            [alt]="current.title"
            width="1280"
            height="720"
            fetchpriority="high"
            decoding="async"
          >
        </div>

        <div class="wrap article-layout" style="padding-bottom: 80px">
          <div class="richtext" [innerHTML]="current.contentHtml"></div>

          <aside class="aside-sticky panel" aria-label="Siguiente paso">
            <h2>¿Lo aplicamos a tu caso?</h2>
            <p>Revisamos el alcance contigo y te decimos qué haría falta, sin compromiso.</p>
            <a class="btn btn--primary" routerLink="/contacto">Pedir presupuesto</a>
            <a class="btn btn--line" href="tel:+34682047802">Llamar al 682 04 78 02</a>
          </aside>
        </div>
      </article>

      <section class="section section--tint">
        <div class="wrap">
          <div class="sec-head">
            <p class="kicker">Relacionados</p>
            <h2>Más guías sobre instalaciones y cuadros</h2>
          </div>
          <div class="post-grid">
            <article class="post" *ngFor="let item of related">
              <p class="meta">{{ item.category }}</p>
              <h3><a [routerLink]="item.path">{{ item.title }}</a></h3>
              <p>{{ item.summary }}</p>
            </article>
          </div>
        </div>
      </section>
    </ng-container>

    <ng-template #articleNotFound>
      <section class="page-hero">
        <div class="wrap page-hero__copy">
          <h1>El artículo no está disponible</h1>
          <p class="lead">Vuelve al blog o revisa nuestros servicios.</p>
          <div class="actions">
            <a class="btn btn--primary" routerLink="/blog">Volver al blog</a>
            <a class="btn btn--line" routerLink="/servicios">Ver servicios</a>
          </div>
        </div>
      </section>
    </ng-template>
  `,
})
export class ArticlePageComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);

  article?: ArticleView;
  related: RelatedPostView[] = [];

  constructor(
    private readonly route: ActivatedRoute,
    private readonly seo: SeoService,
    @Inject(BLOG_REPOSITORY) private readonly blogRepository: BlogRepository
  ) {}

  ngOnInit(): void {
    this.route.paramMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      void this.loadArticle(params.get("slug"));
    });
  }

  private async loadArticle(slug: string | null): Promise<void> {
    this.article = undefined;
    this.related = [];

    if (!slug) {
      this.setNotFoundSeo();
      return;
    }

    // El contenido del repositorio es la fuente de verdad: la API solo aporta artículos que no están aquí.
    const local = getBlogPostBySlug(slug);
    if (local) {
      this.applyArticle(this.mapLegacyPost(local));
      return;
    }

    const apiArticle = await this.loadFromApi(slug);
    if (apiArticle) {
      this.applyArticle(apiArticle);
      return;
    }

    this.setNotFoundSeo();
  }

  private async loadFromApi(slug: string): Promise<ArticleView | null> {
    try {
      const apiArticle = await this.blogRepository.detailBySlug(slug);
      if (!apiArticle) {
        return null;
      }

      const content = sanitizeLegacyArticleHtml(String(apiArticle.content ?? ""));
      const publishedAt = String(
        apiArticle.publishedAt ?? apiArticle.updatedAt ?? apiArticle.createdAt ?? ""
      );
      return {
        slug,
        title: String(apiArticle.title ?? ""),
        summary: String(apiArticle.shortDescription ?? apiArticle.excerpt ?? ""),
        category:
          Array.isArray(apiArticle.tags) && apiArticle.tags.length
            ? String(apiArticle.tags[0])
            : "Blog",
        contentHtml: content,
        publishedAt,
        publishedLabel: `Publicado el ${formatSpanishDate(publishedAt)}`,
        readingTimeLabel: `${Math.max(
          3,
          Math.ceil(content.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length / 180)
        )} min`,
        path: `/blog/${slug}`,
        featuredImage: String(apiArticle.featuredImage ?? "").trim() || null,
        seoTitle: String(apiArticle.seoTitle ?? "").trim() || null,
        seoDescription: String(apiArticle.seoDescription ?? "").trim() || null,
        updatedAt: String(apiArticle.updatedAt ?? "").trim() || null,
      };
    } catch {
      return null;
    }
  }

  private mapLegacyPost(post: BlogPostEntry): ArticleView {
    return {
      slug: post.slug,
      title: post.title,
      summary: post.summary,
      category: post.category,
      contentHtml: sanitizeLegacyArticleHtml(post.contentHtml),
      publishedAt: post.publishedAt,
      publishedLabel: `Publicado el ${formatSpanishDate(post.publishedAt)}`,
      readingTimeLabel: `${post.readingTimeMinutes} min`,
      path: post.seo.path,
      featuredImage: post.featuredImage || null,
      seoTitle: post.seo.title || null,
      seoDescription: post.seo.description || null,
      updatedAt: post.updatedAt || null,
    };
  }

  private applyArticle(article: ArticleView): void {
    this.article = article;
    this.related = legacyBlogPosts
      .filter((post) => post.slug !== article.slug)
      .sort(
        (a, b) =>
          Number(b.category === article.category) - Number(a.category === article.category)
      )
      .slice(0, 3)
      .map((post) => ({
        title: post.title,
        summary: post.summary,
        category: post.category,
        path: post.seo.path,
      }));

    const seoTitle = article.seoTitle || article.title;
    const seoDescription = article.seoDescription || article.summary;

    this.seo.update({
      title: seoTitle,
      description: seoDescription,
      path: article.path,
      type: "article",
      image: article.featuredImage ?? undefined,
      articlePublishedAt: article.publishedAt || undefined,
      articleModifiedAt:
        article.updatedAt || article.publishedAt || undefined,
      schemas: [
        this.seo.createBreadcrumbSchema(
          buildBreadcrumbItems([
            { name: "Inicio", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: article.title, path: article.path },
          ])
        ),
        this.seo.createArticleSchema(
          article.title,
          seoDescription,
          article.path,
          article.publishedAt,
          article.updatedAt || article.publishedAt,
          article.featuredImage ?? undefined
        ),
      ],
    });
  }

  private setNotFoundSeo(): void {
    this.seo.update({
      title: "Artículo no encontrado",
      description: "La URL solicitada no corresponde a un artículo disponible en Electroria.",
      path: "/404",
      noIndex: true,
    });
  }
}
