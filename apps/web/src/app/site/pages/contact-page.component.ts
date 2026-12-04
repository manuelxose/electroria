import { BreadcrumbsComponent } from "../components/breadcrumbs.component";
import { CommonModule } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { RouterModule } from "@angular/router";
import { ContactFormComponent } from "../components/contact-form.component";
import {
  SITE_ADDRESS,
  SITE_EMAIL,
  SITE_PHONE,
  SITE_PHONE_ALT,
  SITE_PHONE_ALT_LABEL,
  SITE_PHONE_LABEL,
  SITE_WHATSAPP,
  buildBreadcrumbItems,
  contactPageFaqs,
} from "../content/site-content";
import { SeoService } from "../services/seo.service";

@Component({
  selector: "app-contact-page",
  standalone: true,
  imports: [CommonModule, RouterModule, ContactFormComponent, BreadcrumbsComponent],
  template: `
    <app-breadcrumbs [items]="[{ label: 'Contacto' }]"></app-breadcrumbs>

    <section class="page-hero">
      <div class="wrap page-hero__grid page-hero__grid--media">
        <div class="page-hero__copy">
          <p class="kicker">Contacto</p>
          <h1>Presupuesto, revisión técnica o urgencia eléctrica</h1>
          <p class="lead">
            Cuéntanos qué necesitas: una instalación nueva, una reforma, mantenimiento o una
            avería. Si no puede esperar, llama.
          </p>
          <div class="actions">
            <a class="btn btn--primary" [href]="'tel:' + phone">Llamar al {{ phoneLabel }}</a>
            <a class="btn btn--wa" [href]="whatsapp" target="_blank" rel="noopener">WhatsApp</a>
          </div>
        </div>

        <div class="panel">
          <h2>Datos de contacto</h2>
          <address class="contact-list" style="font-style: normal">
            <p>{{ address }}</p>
            <p><a [href]="'tel:' + phone">{{ phoneLabel }}</a></p>
            <p><a [href]="'tel:' + phoneAlt">{{ phoneAltLabel }}</a></p>
            <p><a [href]="'mailto:' + email">{{ email }}</a></p>
          </address>
        </div>
      </div>
    </section>

    <section class="section section--tint" id="formulario">
      <div class="wrap form-grid">
        <div class="stack-lg">
          <div class="sec-head" style="margin-bottom: 0">
            <p class="kicker">Formulario</p>
            <h2>Cuéntanos qué necesitas</h2>
          </div>
          <div class="form-points">
            <div>
              <strong>Respuesta en menos de 24 horas laborables</strong>
              <p>Las solicitudes comerciales se contestan con una siguiente acción concreta.</p>
            </div>
            <div>
              <strong>Alcance claro antes de presupuestar</strong>
              <p>Si falta información o el trabajo no encaja, te lo decimos.</p>
            </div>
            <div>
              <strong>Urgencias y proyectos planificados</strong>
              <p>Valoramos desde una avería crítica hasta una instalación completa.</p>
            </div>
          </div>
        </div>
        <app-contact-form variant="full"></app-contact-form>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="sec-head">
          <p class="kicker">Preguntas frecuentes</p>
          <h2>Antes de contactar</h2>
        </div>
        <div class="faq">
          <details *ngFor="let item of faqs">
            <summary>{{ item.question }}</summary>
            <p>{{ item.answer }}</p>
          </details>
        </div>
      </div>
    </section>
  `,
})
export class ContactPageComponent implements OnInit {
  address = SITE_ADDRESS;
  email = SITE_EMAIL;
  phone = SITE_PHONE;
  phoneAlt = SITE_PHONE_ALT;
  phoneLabel = SITE_PHONE_LABEL;
  phoneAltLabel = SITE_PHONE_ALT_LABEL;
  whatsapp = SITE_WHATSAPP;
  faqs = contactPageFaqs;

  constructor(private readonly seo: SeoService) {}

  ngOnInit(): void {
    this.seo.update({
      title: "Contacto y presupuesto",
      description:
        "Contacta con Electroria para instalaciones eléctricas, cuadros a medida, mantenimiento, automatización y urgencias 24/7 en Vigo y Galicia.",
      path: "/contacto",
      keywords: [
        "contacto electricista vigo",
        "presupuesto instalacion electrica",
        "urgencias electricas galicia",
      ],
      schemas: [
        this.seo.createBreadcrumbSchema(
          buildBreadcrumbItems([
            { name: "Inicio", path: "/" },
            { name: "Contacto", path: "/contacto" },
          ])
        ),
        this.seo.createFaqSchema(this.faqs),
      ],
    });
  }
}
