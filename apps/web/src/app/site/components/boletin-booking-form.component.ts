import { CommonModule, DOCUMENT } from "@angular/common";
import { HttpErrorResponse } from "@angular/common/http";
import { Component, Inject, Input, OnInit, inject } from "@angular/core";
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from "@angular/forms";
import { RouterModule } from "@angular/router";
import {
  BOOKING_REPOSITORY,
  BoletinTier,
  BookingRepository,
  BookingSlot,
} from "src/app/domain/repositories/booking.repository";
import { AnalyticsService } from "../services/analytics.service";
import { TurnstileService } from "../services/turnstile.service";

export type BookingTierOption = { id: BoletinTier; name: string; price: number };

const MAX_DAYS_AHEAD = 60; // Same window the API enforces.
const isoDay = (offsetDays: number) =>
  new Date(Date.now() + offsetDays * 86_400_000).toLocaleDateString("en-CA");

@Component({
  selector: "app-boletin-booking-form",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div *ngIf="errorMessage" class="alert alert--bad" role="alert">
      <h3>No se ha podido iniciar la reserva</h3>
      <p>{{ errorMessage }}</p>
    </div>

    <div *ngIf="ignored" class="alert alert--ok" role="status">
      <h3>Solicitud recibida</h3>
      <p>Te llamaremos para concretar la visita.</p>
    </div>

    <form *ngIf="!ignored" [formGroup]="form" (ngSubmit)="onSubmit()" class="form" novalidate>
      <div class="form__row">
        <div class="field">
          <label for="bk-tier">Tipo de boletín</label>
          <select id="bk-tier" formControlName="tier" class="select">
            <option *ngFor="let t of tiers" [value]="t.id">{{ t.name }} · desde {{ t.price }} € + IVA</option>
          </select>
        </div>
        <div class="field">
          <label for="bk-municipality">Municipio</label>
          <input id="bk-municipality" type="text" formControlName="municipality" class="input" autocomplete="address-level2"
            [class.is-invalid]="invalid('municipality')" [attr.aria-invalid]="invalid('municipality')"
            [attr.aria-describedby]="invalid('municipality') ? 'bk-municipality-err' : null" />
          <p class="error" id="bk-municipality-err" *ngIf="invalid('municipality')">Escribe el municipio.</p>
        </div>
      </div>

      <div class="field field--full">
        <label for="bk-address">Dirección del inmueble</label>
        <input id="bk-address" type="text" formControlName="address" class="input" autocomplete="street-address"
          placeholder="Calle, número, piso"
          [class.is-invalid]="invalid('address')" [attr.aria-invalid]="invalid('address')"
          [attr.aria-describedby]="invalid('address') ? 'bk-address-err' : null" />
        <p class="error" id="bk-address-err" *ngIf="invalid('address')">Escribe la dirección donde haremos la revisión.</p>
      </div>

      <div class="form__row">
        <div class="field">
          <label for="bk-date">Fecha preferida</label>
          <input id="bk-date" type="date" formControlName="preferredDate" class="input" [min]="minDate" [max]="maxDate"
            [class.is-invalid]="invalid('preferredDate')" [attr.aria-invalid]="invalid('preferredDate')"
            [attr.aria-describedby]="invalid('preferredDate') ? 'bk-date-err' : null" />
          <p class="error" id="bk-date-err" *ngIf="invalid('preferredDate')">Elige una fecha entre mañana y los próximos {{ maxDaysAhead }} días.</p>
        </div>
        <div class="field">
          <label for="bk-slot">Franja</label>
          <select id="bk-slot" formControlName="slot" class="select">
            <option value="manana">Mañana (9:00–14:00)</option>
            <option value="tarde">Tarde (15:00–19:00)</option>
          </select>
        </div>
      </div>

      <div class="form__row">
        <div class="field">
          <label for="bk-name">Nombre</label>
          <input id="bk-name" type="text" formControlName="name" class="input" autocomplete="name"
            [class.is-invalid]="invalid('name')" [attr.aria-invalid]="invalid('name')"
            [attr.aria-describedby]="invalid('name') ? 'bk-name-err' : null" />
          <p class="error" id="bk-name-err" *ngIf="invalid('name')">Escribe tu nombre.</p>
        </div>
        <div class="field">
          <label for="bk-phone">Teléfono</label>
          <input id="bk-phone" type="tel" formControlName="phone" class="input" autocomplete="tel"
            [class.is-invalid]="invalid('phone')" [attr.aria-invalid]="invalid('phone')"
            [attr.aria-describedby]="invalid('phone') ? 'bk-phone-err' : null" />
          <p class="error" id="bk-phone-err" *ngIf="invalid('phone')">Escribe un teléfono válido: te llamamos para confirmar.</p>
        </div>
      </div>

      <div class="field field--full">
        <label for="bk-email">Email</label>
        <input id="bk-email" type="email" formControlName="email" class="input" autocomplete="email" placeholder="nombre@correo.com"
          [class.is-invalid]="invalid('email')" [attr.aria-invalid]="invalid('email')"
          [attr.aria-describedby]="invalid('email') ? 'bk-email-err' : null" />
        <p class="error" id="bk-email-err" *ngIf="invalid('email')">Escribe un email válido.</p>
      </div>

      <div class="field field--full">
        <label for="bk-notes">Algo que debamos saber <span>(opcional)</span></label>
        <textarea id="bk-notes" rows="3" formControlName="notes" class="textarea"
          placeholder="Para qué necesitas el boletín, potencia que quieres, acceso al cuadro…"></textarea>
      </div>

      <div class="field" aria-hidden="true" style="display: none">
        <label for="bk-website">Web</label>
        <input id="bk-website" type="text" formControlName="website" class="input" tabindex="-1" autocomplete="off" />
      </div>

      <div class="form__wide">
        <div *ngIf="turnstileEnabled" class="form__full">
          <div [id]="turnstileElementId"></div>
          <p class="error" *ngIf="invalid('turnstileToken')">Completa la verificación antes de continuar.</p>
        </div>

        <div class="stack" style="gap: 8px">
          <div class="check">
            <input id="bk-privacy" type="checkbox" formControlName="privacy" [attr.aria-invalid]="invalid('privacy')" />
            <label for="bk-privacy">
              He leído la <a routerLink="/privacidad">política de privacidad</a> y acepto que
              Electroria use mis datos para gestionar esta reserva.
            </label>
          </div>
          <p class="error" *ngIf="invalid('privacy')">Debes aceptar la política de privacidad.</p>
        </div>

        <button type="submit" class="btn btn--primary" [disabled]="isSubmitting">
          <span *ngIf="!isSubmitting">Reservar y pagar señal de {{ depositEur }} €</span>
          <span *ngIf="isSubmitting">Abriendo el pago seguro…</span>
        </button>
        <p style="margin: 0; font-size: 0.875rem">
          Pago seguro con Stripe. La señal se descuenta del precio final del boletín.
        </p>
      </div>
    </form>
  `,
})
export class BoletinBookingFormComponent implements OnInit {
  readonly turnstileElementId = "boletin-turnstile";
  readonly maxDaysAhead = MAX_DAYS_AHEAD;
  readonly minDate = isoDay(1);
  readonly maxDate = isoDay(MAX_DAYS_AHEAD);

  @Input({ required: true }) tiers: readonly BookingTierOption[] = [];
  /** Must match BOLETIN_DEPOSIT_CENTS in the API. */
  @Input({ required: true }) depositEur = 0;
  @Input() set tier(value: BoletinTier | null) {
    if (value) {
      this.form.controls.tier.setValue(value);
    }
  }

  readonly form = inject(FormBuilder).nonNullable.group({
    tier: ["vivienda" as BoletinTier, Validators.required],
    municipality: ["", [Validators.required, Validators.minLength(2)]],
    address: ["", [Validators.required, Validators.minLength(5)]],
    preferredDate: ["", [Validators.required, (c: AbstractControl) => this.dateInRange(c)]],
    slot: ["manana" as BookingSlot, Validators.required],
    name: ["", [Validators.required, Validators.minLength(2)]],
    phone: ["", [Validators.required, Validators.pattern(/^[+0-9()\s.-]{8,20}$/)]],
    email: ["", [Validators.required, Validators.email]],
    notes: [""],
    website: [""],
    privacy: [false, Validators.requiredTrue],
    turnstileToken: [""],
  });

  isSubmitting = false;
  ignored = false;
  errorMessage = "";
  turnstileEnabled = false;
  private turnstileWidgetId: string | null = null;

  constructor(
    private readonly analytics: AnalyticsService,
    private readonly turnstile: TurnstileService,
    @Inject(DOCUMENT) private readonly document: Document,
    @Inject(BOOKING_REPOSITORY) private readonly bookings: BookingRepository
  ) {}

  ngOnInit(): void {
    this.turnstileEnabled = Boolean(this.turnstile.siteKey());
    if (!this.turnstileEnabled) {
      return;
    }

    const token = this.form.controls.turnstileToken;
    token.addValidators(Validators.required);
    token.updateValueAndValidity({ emitEvent: false });
    // Defer until *ngIf has rendered the widget container.
    setTimeout(() =>
      this.turnstile.mount(
        this.turnstileElementId,
        (value) => token.setValue(value),
        (widgetId) => (this.turnstileWidgetId = widgetId)
      )
    );
  }

  invalid(name: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[name];
    return control.touched && control.invalid;
  }

  async onSubmit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      // After change detection has rendered aria-invalid.
      setTimeout(() =>
        this.document.querySelector<HTMLElement>("app-boletin-booking-form [aria-invalid='true']")?.focus()
      );
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = "";
    const value = this.form.getRawValue();

    try {
      const result = await this.bookings.createBoletinBooking({
        tier: value.tier,
        name: value.name,
        email: value.email,
        phone: value.phone,
        address: value.address,
        municipality: value.municipality,
        preferredDate: value.preferredDate,
        slot: value.slot,
        notes: value.notes || undefined,
        website: value.website,
        privacy: true,
        turnstileToken: value.turnstileToken || undefined,
      });

      if (!result.checkoutUrl) {
        this.ignored = true;
        this.isSubmitting = false;
        return;
      }

      this.analytics.trackEvent("boletin_booking_checkout_started", { tier: value.tier });
      // Keep the button disabled while the browser leaves for Stripe.
      this.document.defaultView?.location.assign(result.checkoutUrl);
    } catch (error) {
      this.isSubmitting = false;
      this.errorMessage = this.describeError(error);
      this.turnstile.reset(this.turnstileWidgetId);
      this.form.controls.turnstileToken.setValue("");
    }
  }

  private dateInRange(control: AbstractControl): ValidationErrors | null {
    const value = String(control.value || "");
    return !value || (value >= this.minDate && value <= this.maxDate) ? null : { range: true };
  }

  private describeError(error: unknown): string {
    const code = error instanceof HttpErrorResponse ? error.error?.code : undefined;
    switch (code) {
      case "INVALID_DATE":
        return `Elige una fecha entre mañana y los próximos ${MAX_DAYS_AHEAD} días.`;
      case "PAYMENTS_NOT_CONFIGURED":
      case "PAYMENT_PROVIDER_ERROR":
        return "El pago online no está disponible ahora mismo. Llámanos o escríbenos por WhatsApp y te damos cita.";
      case "RATE_LIMITED":
        return "Has hecho varios intentos seguidos. Espera unos minutos o llámanos.";
      default:
        return "Revisa los datos e inténtalo de nuevo en unos minutos, o llámanos si es urgente.";
    }
  }
}
