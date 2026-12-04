/** Artículo editorial propio (contenido como datos; las imágenes viven en assets/images/blog). */
export interface EditorialArticle {
  slug: string;
  title: string;
  summary: string;
  category: string;
  categorySlug: string;
  publishedAt: string;
  updatedAt: string;
  featuredImage: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  contentHtml: string;
}
