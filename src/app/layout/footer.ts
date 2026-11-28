import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  template: `
    <footer class="site-footer">
      <div class="container footer">
        <span>© {{ year }} Mounir Guizani</span>
        <span>
          Angular prérendu · CloudFront · Spring Boot natif sur Lambda ·
          <a routerLink="/projets/portfolio-serverless">voir l'architecture</a>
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
}
