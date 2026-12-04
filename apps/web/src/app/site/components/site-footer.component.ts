import { LogoMarkComponent } from "./logo-mark.component";
import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { RouterModule } from "@angular/router";
import {
  footerLinks,
  legalLinks,
  localities,
  services,
  SITE_ADDRESS,
  SITE_EMAIL,
  SITE_NAME,
  SITE_PHONE_ALT,
  SITE_PHONE_ALT_LABEL,
  SITE_PHONE,
  SITE_PHONE_LABEL,
  SITE_TAGLINE,
  SITE_WHATSAPP,
} from "../content/site-content";

@Component({
  selector: "app-site-footer",
  standalone: true,
  imports: [CommonModule, RouterModule, LogoMarkComponent],
  template: `
    <footer class="site-footer">
      <div class="wrap footer-grid">
        <div class="footer-brand">
          <a class="brand" routerLink="/" aria-label="Electroria, inicio">
            <app-logo-mark></app-logo-mark>
            <span class="brand__name">{{ siteName }}</span>
          </a>
          <p>{{ tagline }}</p>
        </div>

        <nav class="footer-col" aria-label="Navegación del pie">
          <h2>Web</h2>
          <ul>
            <li *ngFor="let item of quickLinks"><a [routerLink]="item.path">{{ item.label }}</a></li>
            <li><a routerLink="/certificaciones">Certificaciones</a></li>
          </ul>
        </nav>

        <nav class="footer-col" aria-label="Servicios">
          <h2>Servicios</h2>
          <ul>
            <li *ngFor="let service of serviceLinks">
              <a [routerLink]="service.seo.path">{{ service.shortName }}</a>
            </li>
          </ul>
        </nav>

        <nav class="footer-col" aria-label="Cobertura">
          <h2>Dónde trabajamos</h2>
          <ul>
            <li *ngFor="let locality of localityLinks">
              <a [routerLink]="locality.path">Electricista en {{ locality.label }}</a>
            </li>
          </ul>
        </nav>

        <address class="footer-col" style="font-style: normal">
          <h2>Contacto</h2>
          <ul>
            <li><a [href]="'tel:' + phone">{{ phoneLabel }}</a></li>
            <li><a [href]="'tel:' + phoneAlt">{{ phoneAltLabel }}</a></li>
            <li><a [href]="whatsapp" target="_blank" rel="noopener">WhatsApp</a></li>
            <li><a [href]="'mailto:' + email">{{ email }}</a></li>
            <li>{{ address }}</li>
          </ul>
        </address>
      </div>

      <div class="wrap footer-bar">
        <p>© {{ year }} {{ siteName }}. Instalaciones eléctricas en Vigo y Galicia.</p>
        <nav aria-label="Legal">
          <a *ngFor="let item of legalNav" [routerLink]="item.path">{{ item.label }}</a>
        </nav>
      </div>
    </footer>
  `,
})
export class SiteFooterComponent {
  quickLinks = footerLinks;
  legalNav = legalLinks;
  serviceLinks = services;
  localityLinks = localities.map((locality) => ({
    label: locality.name,
    path: locality.seo.path,
  }));
  address = SITE_ADDRESS;
  email = SITE_EMAIL;
  phone = SITE_PHONE;
  phoneAlt = SITE_PHONE_ALT;
  phoneAltLabel = SITE_PHONE_ALT_LABEL;
  phoneLabel = SITE_PHONE_LABEL;
  whatsapp = SITE_WHATSAPP;
  siteName = SITE_NAME;
  tagline = SITE_TAGLINE;
  year = new Date().getFullYear();
}
