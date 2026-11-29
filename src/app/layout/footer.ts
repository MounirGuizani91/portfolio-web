import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n, LocalizePipe } from '../i18n/i18n';

const COPY = {
  fr: { stack: 'Angular prérendu · CloudFront · Spring Boot natif sur Lambda', archi: "voir l'architecture" },
  en: { stack: 'Prerendered Angular · CloudFront · native Spring Boot on Lambda', archi: 'see the architecture' },
};

@Component({
  selector: 'app-footer',
  imports: [RouterLink, LocalizePipe],
  template: `
    <footer class="site-footer">
      <div class="container footer">
        <span>© {{ year }} Mounir Guizani</span>
        <span>
          {{ t().stack }} ·
          <a [routerLink]="'/projets/portfolio-serverless' | l">{{ t().archi }}</a>
        </span>
      </div>
    </footer>
  `,
  styles: `
    .site-footer { border-top: 1px solid var(--border); margin-top: 96px; }
    .footer { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; padding-block: 32px; font-family: var(--font-mono); font-size: 12px; color: var(--muted); }
  `,
})
export class Footer {
  protected readonly year = new Date().getFullYear();
  private readonly i18n = inject(I18n);
  protected readonly t = computed(() => COPY[this.i18n.lang()]);
}
