import { BreadcrumbsComponent } from "../components/breadcrumbs.component";
import { CommonModule } from "@angular/common";
import { Component, Inject, OnInit } from "@angular/core";
import { RouterModule } from "@angular/router";
import { firstValueFrom } from "rxjs";
import {
  BLOG_REPOSITORY,
  BlogRepository,
} from "src/app/domain/repositories/blog.repository";
import {
  blogCategories,
  blogListIntro,
  buildBreadcrumbItems,
  legacyBlogPosts,
} from "../content/site-content";
import { SeoService } from "../services/seo.service";

type BlogCardView = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  path: string;
  publishedAt: string;
  readingTimeLabel: string;
  image: string | null;
};

@Component({
  selector: "app-blog-page",
  standalone: true,
  imports: [CommonModule, RouterModule, BreadcrumbsComponent],
  template: `
    <app-breadcrumbs [items]="[{ label: 'Blog' }]"></app-breadcrumbs>

    <section class="page-hero">
      <div class="wrap page-hero__copy">
        <p class="kicker">Blog</p>
        <h1>{{ title }}</h1>
        <p class="lead">{{ description }}</p>
        <div class="chips">
          <a *ngFor="let category of categories" [routerLink]="'/blog/categoria/' + category.slug">
            {{ category.label }}
          </a>
        </div>
      </div>
    </section>

    <section class="section" style="padding-top: 0">
      <div class="wrap">
        <div class="alert alert--bad" role="alert" *ngIf="loadError" style="margin-bottom: 24px">
          <p>{{ loadError }}</p>
        </div>
        <div class="post-grid">
          <article class="post" *ngFor="let post of posts">
            <a class="post__img" *ngIf="post.image" [routerLink]="post.path" tabindex="-1" aria-hidden="true">
              <img [src]="post.image" [alt]="post.title" width="1280" height="720" loading="lazy" decoding="async">
            </a>
            <p class="meta">{{ post.category }} · {{ post.readingTimeLabel }} · {{ formatDate(post.publishedAt) }}</p>
            <h2><a [routerLink]="post.path">{{ post.title }}</a></h2>
            <p>{{ post.summary }}</p>
          </article>
        </div>
      </div>
    </section>
  `,
})
export class BlogPageComponent implements OnInit {
  title = blogListIntro.title;
  description = blogListIntro.description;
  categories = blogCategories;
  posts: BlogCardView[] = legacyBlogPosts.map((post) => ({
    slug: post.slug,
    title: post.title,
    summary: post.summary,
    category: post.category,
    path: post.seo.path,
    publishedAt: post.publishedAt,
    readingTimeLabel: `${post.readingTimeMinutes} min`,
    image: post.featuredImage || null,
  }));
  loadError = "";

  constructor(
    private readonly seo: SeoService,
    @Inject(BLOG_REPOSITORY) private readonly blogRepository: BlogRepository
  ) {}

  async ngOnInit(): Promise<void> {
    this.seo.update({
      title: "Blog de instalaciones y cuadros eléctricos",
      description:
        "Artículos de Electroria sobre instalaciones eléctricas, cuadros, normativa y mantenimiento para vivienda, comercio e industria en Galicia.",
      path: "/blog",
      keywords: [
        "blog instalaciones electricas",
        "cuadros electricos normativa",
        "instalacion electrica vivienda guia",
      ],
      schemas: [
        this.seo.createBreadcrumbSchema(
          buildBreadcrumbItems([
            { name: "Inicio", path: "/" },
            { name: "Blog", path: "/blog" },
          ])
        ),
      ],
    });

    try {
      const snapshot = await firstValueFrom(this.blogRepository.list());
      const docs = snapshot?.docs ?? [];
      const merged = new Map<string, BlogCardView>();

      this.posts.forEach((post) => merged.set(post.slug, post));

      docs.forEach((doc: any) => {
        const data = typeof doc.data === "function" ? doc.data() : doc;
        const slug = String(data.slug ?? "");
        if (!slug || merged.has(slug)) {
          return; // el contenido local manda sobre el de la API
        }

        merged.set(slug, {
          slug,
          title: String(data.title ?? ""),
          summary: String(data.shortDescription ?? data.excerpt ?? ""),
          category:
            Array.isArray(data.tags) && data.tags.length ? String(data.tags[0]) : "Blog",
          path: `/blog/${slug}`,
          publishedAt: String(data.publishedAt ?? data.updatedAt ?? data.createdAt ?? ""),
          readingTimeLabel: `${this.estimateReadingTimeLabel(String(data.content ?? ""))}`,
          image: String(data.featuredImage ?? "").trim() || null,
        });
      });

      this.posts = Array.from(merged.values()).sort((left, right) =>
        right.publishedAt.localeCompare(left.publishedAt)
      );
    } catch {
      // Sin API se muestran los artículos incluidos en la web; no es un error para el visitante.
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

  private estimateReadingTimeLabel(value: string): string {
    const words = value.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
    return `${Math.max(3, Math.ceil(words / 180))} min`;
  }
}
