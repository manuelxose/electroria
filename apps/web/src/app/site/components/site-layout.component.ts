import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { RouterModule, RouterOutlet } from "@angular/router";
import { SITE_PHONE, SITE_WHATSAPP } from "../content/site-content";
import { ChatWidgetEmbedComponent } from "./chat-widget-embed.component";
import { ConsentBannerComponent } from "./consent-banner.component";
import { SiteFooterComponent } from "./site-footer.component";
import { SiteHeaderComponent } from "./site-header.component";

@Component({
  selector: "app-site-layout",
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    RouterOutlet,
    SiteHeaderComponent,
    SiteFooterComponent,
    ChatWidgetEmbedComponent,
    ConsentBannerComponent,
  ],
  template: `
    <!-- preventDefault: with <base href="/"> a bare #hash would load the home page. -->
    <a class="skip-link" href="#main-content" (click)="$event.preventDefault(); main.focus()">Saltar al contenido</a>
    <app-site-header></app-site-header>

    <main id="main-content" tabindex="-1" #main>
      <router-outlet></router-outlet>
    </main>

    <app-site-footer></app-site-footer>
    <app-chat-widget-embed></app-chat-widget-embed>
    <app-consent-banner></app-consent-banner>

    <nav class="quick-bar" aria-label="Contacto rápido">
      <a class="btn btn--line" [href]="'tel:' + phone">Llamar</a>
      <a class="btn btn--wa" [href]="whatsapp" target="_blank" rel="noopener">WhatsApp</a>
      <a class="btn btn--primary" routerLink="/contacto">Presupuesto</a>
    </nav>
  `,
})
export class SiteLayoutComponent {
  readonly whatsapp = SITE_WHATSAPP;
  readonly phone = SITE_PHONE;
}
