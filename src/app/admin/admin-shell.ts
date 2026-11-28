import { Component, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { SeoService } from '../shared/seo.service';
import { AdminApi, errorMessage } from './admin-api';

/** Lien pour relancer la publication du site (pipeline portfolio-web). */
export const PUBLISH_URL = 'https://github.com/MounirGuizani91/portfolio-web/actions/workflows/deploy.yml';

/**
 * Back-office : rendu uniquement dans le navigateur (la clé vit dans le sessionStorage).
 * ngSkipHydration : la coquille prérendue est remplacée côté client, sans écart d'hydratation.
 */
@Component({
  selector: 'app-admin-shell',
  imports: [FormsModule, RouterLink, RouterLinkActive, RouterOutlet],
  host: { ngSkipHydration: 'true' },
  template: `
    <section class="container admin">
      @if (!browser) {
        <p class="muted">Chargement du back-office…</p>
      } @else if (!api.connected()) {
        <form class="card login" (ngSubmit)="login()">
          <p class="mono accent">$ sudo admin</p>
          <h1 class="h2">Back-office</h1>
          <label for="admin-key">Clé d'administration</label>
          <input id="admin-key" class="input mono" type="password" autocomplete="off"
                 [(ngModel)]="key" name="key" required />
          @if (error()) { <p class="error" role="alert">{{ error() }}</p> }
          <button type="submit" class="btn btn--primary" [disabled]="!key || loading()">
            {{ loading() ? 'Vérification…' : 'Se connecter' }}
          </button>
          <p class="muted small">La clé est stockée dans AWS SSM (<span class="mono">/portfolio/&lt;env&gt;/admin-key</span>) et reste dans cet onglet uniquement.</p>
        </form>
      } @else {
        <nav class="admin-nav" aria-label="Back-office">
          <a routerLink="/admin" [routerLinkActiveOptions]="{ exact: true }" routerLinkActive="is-active">Tableau de bord</a>
          <a routerLink="/admin/missions" routerLinkActive="is-active">Missions</a>
          <a routerLink="/admin/projets" routerLinkActive="is-active">Projets</a>
          <a routerLink="/admin/articles" routerLinkActive="is-active">Articles</a>
          <a routerLink="/admin/messages" routerLinkActive="is-active">Messages</a>
          <span class="spacer"></span>
          <a class="btn" [href]="publishUrl" target="_blank" rel="noopener">Publier le site ↗</a>
          <button type="button" class="btn" (click)="api.logout()">Se déconnecter</button>
        </nav>
        <router-outlet />
      }
    </section>
  `,
  styles: `
    .admin { padding-block: 40px 0; }
    .login { max-width: 460px; margin: 40px auto; }
    .login label { font-size: 14px; color: var(--text-soft); }
    .admin-nav { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 20px; padding-bottom: 20px; margin-bottom: 28px; border-bottom: 1px solid var(--border); }
    .admin-nav > a:not(.btn) { color: var(--muted); text-decoration: none; }
    .admin-nav > a.is-active { color: var(--text); font-weight: 600; }
    .spacer { flex: 1; }
    .error { color: #ff9b8a; margin: 0; }
  `,
})
export class AdminShell {
  protected readonly api = inject(AdminApi);
  protected readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  protected readonly publishUrl = PUBLISH_URL;

  protected key = '';
  protected readonly loading = signal(false);
  protected readonly error = signal('');

  constructor() {
    inject(SeoService).set('Back-office', 'Administration du portfolio.', { noindex: true });
  }

  protected login(): void {
    this.loading.set(true);
    this.error.set('');
    this.api.login(this.key.trim()).subscribe({
      next: () => {
        this.loading.set(false);
        this.key = '';
      },
      error: (e) => {
        this.loading.set(false);
        this.error.set(errorMessage(e));
      },
    });
  }
}
