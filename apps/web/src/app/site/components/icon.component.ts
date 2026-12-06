import { Component, Input, inject } from "@angular/core";
import { DomSanitizer, SafeHtml } from "@angular/platform-browser";

// Iconos de línea propios (24×24, trazo 1,5) para aparatos y herramientas.
const ICONS: Record<string, string> = {
  placa: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="12" r="2.5"/><circle cx="15.5" cy="12" r="2.5"/>',
  horno: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 8h18"/><rect x="7" y="11" width="10" height="6" rx="1"/><path d="M7 5.5h.01M10 5.5h.01"/>',
  microondas: '<rect x="2" y="5" width="20" height="14" rx="2"/><rect x="5" y="8" width="10" height="8" rx="1"/><path d="M18.5 8.5h.01M18.5 11.5h.01M18.5 14.5v1"/>',
  lavavajillas: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M4 7h16M8 4.5h.01M11 4.5h.01M8 12h8M8 16h8"/>',
  lavadora: '<rect x="4" y="2" width="16" height="20" rx="2"/><circle cx="12" cy="13" r="5"/><path d="M8 5.5h.01M11 5.5h.01"/>',
  secadora: '<rect x="4" y="2" width="16" height="20" rx="2"/><circle cx="12" cy="13" r="5"/><path d="M9.5 13.5c1-1 1.5 1 2.5 0s1.5 1 2.5 0M8 5.5h.01"/>',
  plancha: '<path d="M3 18h17v-3a6 6 0 0 0-6-6H8.5L3 18z"/><path d="M9 9V6h6"/>',
  termo: '<rect x="6" y="2" width="12" height="16" rx="3"/><path d="M10 18v4M14 18v4M12 6v5"/>',
  clima: '<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7"/><path d="m9 4 3 2 3-2M9 20l3-2 3 2"/>',
  calefactor: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7.5 9v6M12 9v6M16.5 9v6M6 18v2M18 18v2"/>',
  coche: '<path d="M5 16V12l2-5h10l2 5v4"/><path d="M3 12h18v4a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-4z"/><path d="M7 17v2M17 17v2M7 14.5h.01M17 14.5h.01"/>',
  base: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M6 9h12M9 5v2M9 12v3"/>',
  frigorifico: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M6 9h12M9 5v2M9 12v3"/>',
  tv: '<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
  ordenador: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/>',
  luz: '<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.4 1 2.3h6c0-.9.4-1.8 1-2.3A7 7 0 0 0 12 2z"/>',
  router: '<rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 16.5h.01M11 16.5h.01M15 13V8M19 13V6"/>',
  potencia: '<path d="M3.3 19a10 10 0 1 1 17.4 0"/><path d="m12 14 4-4"/><path d="M12 14h.01"/>',
  enchufe: '<path d="M12 22v-5M9 8V2M15 8V2"/><path d="M18 8v4a6 6 0 0 1-12 0V8z"/>',
  documento: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M9 15l2 2 4-4"/>',
  edificio: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
  menos: '<path d="M5 12h14"/>',
  mas: '<path d="M12 5v14M5 12h14"/>',
  flecha: '<path d="M5 12h14M13 6l6 6-6 6"/>',
};

@Component({
  selector: "app-icon",
  standalone: true,
  template: `<span class="icon" [innerHTML]="svg" aria-hidden="true"></span>`,
})
export class IconComponent {
  private readonly sanitizer = inject(DomSanitizer);
  svg: SafeHtml = "";

  @Input() set name(value: string) {
    const inner = ICONS[value] ?? "";
    // Contenido estático propio, no viene del usuario.
    this.svg = this.sanitizer.bypassSecurityTrustHtml(
      `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`
    );
  }
}
