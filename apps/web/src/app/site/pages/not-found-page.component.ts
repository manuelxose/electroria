import { CommonModule } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { RouterModule } from "@angular/router";
import { SeoService } from "../services/seo.service";

@Component({
  selector: "app-not-found-page",
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <section class="page-hero">
      <div class="wrap page-hero__copy" style="padding-block: 48px">
        <p class="kicker">Error 404</p>
        <h1>Esta página no existe o se ha movido</h1>
        <p class="lead">
          Puede que el enlace sea antiguo. Prueba con estos accesos o llámanos y te ayudamos.
        </p>
        <div class="actions">
          <a class="btn btn--primary" routerLink="/">Ir al inicio</a>
          <a class="btn btn--line" routerLink="/servicios">Ver servicios</a>
          <a class="btn btn--line" routerLink="/contacto">Contactar</a>
        </div>
      </div>
    </section>
  `,
})
export class NotFoundPageComponent implements OnInit {
  constructor(private readonly seo: SeoService) {}

  ngOnInit(): void {
    this.seo.update({
      title: "404 | Página no encontrada",
      description: "La URL solicitada no existe o ya no está disponible en la nueva web de Electroria.",
      path: "/404",
      noIndex: true,
    });
  }
}
