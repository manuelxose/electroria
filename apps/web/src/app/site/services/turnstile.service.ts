import { DOCUMENT, isPlatformBrowser } from "@angular/common";
import { Inject, Injectable, PLATFORM_ID } from "@angular/core";
import { getPublicRuntimeConfig } from "src/app/infrastructure/runtime/public-runtime-config";
import { environment } from "src/environments/environment";

type TurnstileWindow = Window &
  typeof globalThis & {
    turnstile?: {
      render: (container: string | HTMLElement, options: Record<string, unknown>) => string;
      reset: (widgetId?: string) => void;
    };
  };

const SCRIPT_ID = "cf-turnstile-script";

/** Cloudflare Turnstile shared by the site's forms. */
@Injectable({ providedIn: "root" })
export class TurnstileService {
  constructor(
    @Inject(DOCUMENT) private readonly document: Document,
    @Inject(PLATFORM_ID) private readonly platformId: object
  ) {}

  /** Site key when Turnstile is enabled in this browser; empty otherwise (and always on the server). */
  siteKey(): string {
    if (!isPlatformBrowser(this.platformId)) {
      return "";
    }

    const runtime = getPublicRuntimeConfig();
    const enabled =
      runtime.turnstileEnabled ?? (environment.turnstileEnabled as boolean | undefined) ?? false;
    return enabled ? (runtime.turnstileSiteKey ?? environment.turnstileSiteKey ?? "").trim() : "";
  }

  /** Loads the script once and renders the widget into `elementId`; `onToken("")` on expiry or error. */
  mount(elementId: string, onToken: (token: string) => void, onRendered: (widgetId: string) => void): void {
    const siteKey = this.siteKey();
    if (!siteKey) {
      return;
    }

    const render = () => {
      const container = this.document.getElementById(elementId);
      const view = this.document.defaultView as TurnstileWindow | null;
      if (!container || !view?.turnstile) {
        return;
      }

      onRendered(
        view.turnstile.render(container, {
          sitekey: siteKey,
          theme: "light",
          callback: (token: string) => onToken(token),
          "expired-callback": () => onToken(""),
          "error-callback": () => onToken(""),
        })
      );
    };

    if ((this.document.defaultView as TurnstileWindow | null)?.turnstile) {
      render();
      return;
    }

    const existing = this.document.getElementById(SCRIPT_ID);
    if (existing) {
      existing.addEventListener("load", render, { once: true });
      return;
    }

    const script = this.document.createElement("script");
    script.id = SCRIPT_ID;
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.defer = true;
    script.addEventListener("load", render, { once: true });
    this.document.body.appendChild(script);
  }

  reset(widgetId: string | null): void {
    if (!widgetId || !isPlatformBrowser(this.platformId)) {
      return;
    }

    (this.document.defaultView as TurnstileWindow | null)?.turnstile?.reset(widgetId);
  }
}
