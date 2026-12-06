import { Routes } from "@angular/router";
import { SiteLayoutComponent } from "./site/components/site-layout.component";

export const routes: Routes = [
  {
    path: "",
    component: SiteLayoutComponent,
    children: [
      {
        path: "",
        loadComponent: () =>
          import("./site/pages/home-page.component").then((m) => m.HomePageComponent),
      },
      {
        path: "servicios",
        loadComponent: () =>
          import("./site/pages/services-page.component").then((m) => m.ServicesPageComponent),
      },
      {
        path: "servicios/:slug",
        loadComponent: () =>
          import("./site/pages/service-detail-page.component").then(
            (m) => m.ServiceDetailPageComponent
          ),
      },
      {
        path: "servicios/:slug/:zona",
        loadComponent: () =>
          import("./site/pages/local-landing-page.component").then(
            (m) => m.LocalLandingPageComponent
          ),
      },
      {
        path: "empresa",
        loadComponent: () =>
          import("./site/pages/info-page.component").then((m) => m.InfoPageComponent),
        data: { pageKey: "empresa" },
      },
      {
        path: "zonas",
        loadComponent: () =>
          import("./site/pages/info-page.component").then((m) => m.InfoPageComponent),
        data: { pageKey: "zonas" },
      },
      {
        path: "zonas/:slug",
        loadComponent: () =>
          import("./site/pages/locality-page.component").then(
            (m) => m.LocalityPageComponent
          ),
      },
      {
        path: "proyectos",
        loadComponent: () =>
          import("./site/pages/info-page.component").then((m) => m.InfoPageComponent),
        data: { pageKey: "proyectos" },
      },
      {
        path: "certificaciones",
        loadComponent: () =>
          import("./site/pages/info-page.component").then((m) => m.InfoPageComponent),
        data: { pageKey: "certificaciones" },
      },
      {
        path: "blog",
        loadComponent: () =>
          import("./site/pages/blog-page.component").then((m) => m.BlogPageComponent),
      },
      {
        path: "blog/categoria/:slug",
        loadComponent: () =>
          import("./site/pages/blog-category-page.component").then(
            (m) => m.BlogCategoryPageComponent
          ),
      },
      {
        path: "blog/:slug",
        loadComponent: () =>
          import("./site/pages/article-page.component").then((m) => m.ArticlePageComponent),
      },
      {
        path: "contacto",
        loadComponent: () =>
          import("./site/pages/contact-page.component").then((m) => m.ContactPageComponent),
      },
      {
        path: "boletin-electrico",
        loadComponent: () =>
          import("./site/pages/boletin-page.component").then((m) => m.BoletinPageComponent),
      },
      {
        path: "herramientas",
        loadComponent: () =>
          import("./site/pages/herramientas-page.component").then((m) => m.HerramientasPageComponent),
      },
      {
        path: "calculadora-consumo-electrodomesticos",
        loadComponent: () =>
          import("./site/pages/calculadora-consumo-page.component").then((m) => m.CalculadoraConsumoPageComponent),
      },
      {
        path: "calculadora-carga-coche-electrico",
        loadComponent: () =>
          import("./site/pages/calculadora-carga-coche-page.component").then((m) => m.CalculadoraCargaCochePageComponent),
      },
      {
        path: "necesito-boletin-electrico",
        loadComponent: () =>
          import("./site/pages/necesito-boletin-page.component").then((m) => m.NecesitoBoletinPageComponent),
      },
      {
        path: "calculadora-ahorro-led-comunidad",
        loadComponent: () =>
          import("./site/pages/calculadora-led-page.component").then((m) => m.CalculadoraLedPageComponent),
      },
      {
        path: "calculadora-potencia",
        loadComponent: () =>
          import("./site/pages/calculadora-potencia-page.component").then(
            (m) => m.CalculadoraPotenciaPageComponent
          ),
      },
      {
        path: "administradores-de-fincas",
        loadComponent: () =>
          import("./site/pages/administradores-fincas-page.component").then(
            (m) => m.AdministradoresFincasPageComponent
          ),
      },
      {
        path: "revision-instalacion-electrica-vivienda",
        loadComponent: () =>
          import("./site/pages/revision-vivienda-page.component").then((m) => m.RevisionViviendaPageComponent),
      },
      {
        path: "punto-de-recarga",
        loadComponent: () =>
          import("./site/pages/punto-recarga-page.component").then((m) => m.PuntoRecargaPageComponent),
      },
      {
        path: "aviso-legal",
        loadComponent: () =>
          import("./site/pages/info-page.component").then((m) => m.InfoPageComponent),
        data: { pageKey: "aviso-legal" },
      },
      {
        path: "privacidad",
        loadComponent: () =>
          import("./site/pages/info-page.component").then((m) => m.InfoPageComponent),
        data: { pageKey: "privacidad" },
      },
      {
        path: "cookies",
        loadComponent: () =>
          import("./site/pages/info-page.component").then((m) => m.InfoPageComponent),
        data: { pageKey: "cookies" },
      },
      {
        path: "404",
        loadComponent: () =>
          import("./site/pages/not-found-page.component").then((m) => m.NotFoundPageComponent),
      },
      {
        path: "**",
        loadComponent: () =>
          import("./site/pages/not-found-page.component").then((m) => m.NotFoundPageComponent),
      },
    ],
  },
];
