import { CommonModule, isPlatformBrowser } from "@angular/common";
import { Component, Inject, OnInit, PLATFORM_ID } from "@angular/core";
import { RouterModule } from "@angular/router";
import { AnalyticsService } from "../services/analytics.service";

@Component({
  selector: "app-consent-banner",
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <aside
      *ngIf="visible"
      class="consent"
      role="region"
      aria-label="Cookies y medición"
    >
      <p>
        Medimos las visitas de forma anónima para mejorar la web. Las cookies
        analíticas solo se cargan si aceptas.
      </p>
      <div class="consent__actions">
        <button class="btn btn--dark btn--sm" type="button" (click)="decide('granted')">
          Aceptar
        </button>
        <button class="btn btn--line btn--sm" type="button" (click)="decide('denied')">
          Solo las necesarias
        </button>
      </div>
      <a routerLink="/cookies">Política de cookies</a>
    </aside>
  `,
})
export class ConsentBannerComponent implements OnInit {
  visible = false;

  constructor(
    private readonly analytics: AnalyticsService,
    @Inject(PLATFORM_ID) private readonly platformId: object
  ) {}

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.analytics.bootstrap();
    this.visible = this.analytics.hasConsent() === null && this.analytics.isEnabled();
  }

  decide(decision: "granted" | "denied"): void {
    this.analytics.grantConsent(decision);
    this.visible = false;
  }
}
