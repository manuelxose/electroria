import { CommonModule } from "@angular/common";
import { Component, Input } from "@angular/core";
import { RouterModule } from "@angular/router";

export interface Crumb {
  label: string;
  path?: string;
}

@Component({
  selector: "app-breadcrumbs",
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="crumbs wrap" aria-label="Migas de pan">
      <ol>
        <li><a routerLink="/">Inicio</a></li>
        <li *ngFor="let crumb of items">
          <a *ngIf="crumb.path; else current" [routerLink]="crumb.path">{{ crumb.label }}</a>
          <ng-template #current><span aria-current="page">{{ crumb.label }}</span></ng-template>
        </li>
      </ol>
    </nav>
  `,
})
export class BreadcrumbsComponent {
  @Input() items: Crumb[] = [];
}
