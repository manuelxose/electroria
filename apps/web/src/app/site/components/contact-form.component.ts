import {
  DOCUMENT,
  CommonModule,
  isPlatformBrowser,
} from "@angular/common";
import { Component, Inject, Input, OnInit, PLATFORM_ID } from "@angular/core";
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { Router, RouterModule } from "@angular/router";
import {
  CONTACT_REPOSITORY,
  ContactRepository,
} from "src/app/domain/repositories/contact.repository";
import {
  contactBudgetRanges,
  contactPropertyTypes,
  contactServiceOptions,
  contactUrgencyOptions,
} from "../content/site-content";
import { AnalyticsService } from "../services/analytics.service";
import { TurnstileService } from "../services/turnstile.service";

@Component({
  selector: "app-contact-form",
  templateUrl: "./contact-form.component.html",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
})
export class ContactFormComponent implements OnInit {
  readonly turnstileElementId = "electroria-turnstile";

  /** "compact": nombre, email, teléfono y servicio. "full": formulario completo de contacto. */
  @Input() variant: "full" | "compact" = "full";
  /** Servicio preseleccionado (debe existir en contactServiceOptions). */
  @Input() service = "";
  /** Mensaje que se envía si el usuario no escribe otro (p. ej. resultado de una calculadora). */
  @Input() message = "";

  contactForm: FormGroup;
  isSubmitting = false;
  submitSuccess = false;
  submitError = false;
  turnstileEnabled = false;

  serviceOptions = contactServiceOptions;
  propertyTypes = contactPropertyTypes;
  urgencyOptions = contactUrgencyOptions;
  budgetRanges = contactBudgetRanges;

  private turnstileWidgetId: string | null = null;

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly analytics: AnalyticsService,
    private readonly turnstile: TurnstileService,
    @Inject(DOCUMENT) private readonly document: Document,
    @Inject(PLATFORM_ID) private readonly platformId: object,
    @Inject(CONTACT_REPOSITORY)
    private readonly contactRepository: ContactRepository
  ) {
    this.contactForm = this.fb.group({
      name: ["", [Validators.required, Validators.minLength(2)]],
      email: ["", [Validators.required, Validators.email]],
      phone: ["", [Validators.pattern(/^[+0-9()\s.-]{8,20}$/)]],
      company: [""],
      serviceType: ["", Validators.required],
      propertyType: ["", Validators.required],
      urgency: ["", Validators.required],
      budget: [""],
      message: ["", [Validators.required, Validators.minLength(20)]],
      website: [""],
      privacy: [false, Validators.requiredTrue],
      turnstileToken: [""],
    });
  }

  ngOnInit(): void {
    if (this.service) {
      this.contactForm.patchValue({ serviceType: this.service });
    }

    if (this.variant === "compact") {
      ["propertyType", "urgency", "message"].forEach((name) =>
        this.contactForm.controls[name]?.clearValidators()
      );
      this.contactForm.updateValueAndValidity({ emitEvent: false });
    }

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.turnstileEnabled = Boolean(this.turnstile.siteKey());
    if (!this.turnstileEnabled) {
      return;
    }

    const tokenControl = this.contactForm.controls["turnstileToken"];
    tokenControl?.addValidators(Validators.required);
    tokenControl?.updateValueAndValidity({ emitEvent: false });
    // Defer until *ngIf has rendered the widget container.
    setTimeout(() =>
      this.turnstile.mount(
        this.turnstileElementId,
        (token) => tokenControl?.setValue(token),
        (widgetId) => (this.turnstileWidgetId = widgetId)
      )
    );
  }

  get f() {
    return this.contactForm.controls;
  }

  async onSubmit(): Promise<void> {
    if (this.contactForm.invalid) {
      Object.values(this.contactForm.controls).forEach((control) =>
        control.markAsTouched()
      );
      return;
    }

    this.isSubmitting = true;
    this.submitSuccess = false;
    this.submitError = false;

    try {
      const service2 = [
        this.contactForm.value.propertyType,
        this.contactForm.value.urgency,
        this.contactForm.value.budget,
      ]
        .filter(Boolean)
        .join(" | ");

      await this.contactRepository.submitLead({
        name: this.contactForm.value.name,
        email: this.contactForm.value.email,
        phone: this.contactForm.value.phone || undefined,
        company: this.contactForm.value.company || undefined,
        service1: this.contactForm.value.serviceType,
        service2,
        message:
          this.contactForm.value.message
          || this.message
          || `Solicitud rápida de presupuesto: ${this.contactForm.value.serviceType}.`,
        sourcePath: this.router.url,
        sourceLabel: "formulario-web-electroria",
        propertyType: this.contactForm.value.propertyType || undefined,
        urgency: this.contactForm.value.urgency || undefined,
        budget: this.contactForm.value.budget || undefined,
        website: this.contactForm.value.website || "",
        privacy: Boolean(this.contactForm.value.privacy),
        turnstileToken: this.contactForm.value.turnstileToken || undefined,
      });

      this.isSubmitting = false;
      this.submitSuccess = true;
      this.analytics.trackEvent("quote_request_submitted", {
        service: this.contactForm.value.serviceType,
        source_path: this.router.url,
      });
      this.contactForm.reset({
        website: "",
        privacy: false,
        turnstileToken: "",
      });
      this.resetTurnstile();
      this.scrollToSuccess();
    } catch {
      this.isSubmitting = false;
      this.submitError = true;
      this.resetTurnstile();
    }
  }

  private scrollToSuccess(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    setTimeout(() => {
      this.document
        .getElementById("success-message")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  }

  private resetTurnstile(): void {
    this.turnstile.reset(this.turnstileWidgetId);
    this.contactForm.controls["turnstileToken"]?.setValue("");
  }
}
