import { Component } from "@angular/core";

/** Marca de Electroria: una "E" hecha de tres conductores y un borne de contacto. */
@Component({
  selector: "app-logo-mark",
  standalone: true,
  template: `
    <svg class="brand__mark" viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#F2A900" />
      <path fill="#14213D" d="M9 8h14v4H13v2h6v4h-6v2h10v4H9z" />
      <circle cx="23" cy="16" r="2.5" fill="#14213D" />
    </svg>
  `,
})
export class LogoMarkComponent {}
