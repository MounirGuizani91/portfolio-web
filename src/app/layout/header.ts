import { Component, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LiveStatus } from '../shared/live-status';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, LiveStatus],
  template: `
    <header class="site-header">
      <nav class="container nav" aria-label="Navigation principale">
        <div class="brand">
          <a routerLink="/" class="logo" aria-label="Accueil">mg<span class="accent">.</span></a>
          <app-live-status />
        </div>
        <div class="nav__links">
          <a routerLink="/" routerLinkActive="is-active" [routerLinkActiveOptions]="{ exact: true }" ariaCurrentWhenActive="page">Accueil</a>
          <a routerLink="/missions" routerLinkActive="is-active" ariaCurrentWhenActive="page">Missions</a>
          <a routerLink="/projets" routerLinkActive="is-active" ariaCurrentWhenActive="page">Projets</a>
          <a routerLink="/articles" routerLinkActive="is-active" ariaCurrentWhenActive="page">Articles</a>
          <button type="button" class="nav__terminal mono" aria-keyshortcuts="Control+K" (click)="openTerminal.emit()">Ctrl K · terminal</button>
          <a routerLink="/contact" class="btn btn--primary">Me contacter</a>
        </div>
      </nav>
    </header>
  `,
  styles: `
    .site-header { border-bottom: 1px solid var(--border); }
    .nav { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; padding-block: 18px; }
    .brand { display: flex; align-items: center; gap: 14px; }
    .logo { font-family: var(--font-display); font-weight: 700; font-size: 22px; color: var(--text); text-decoration: none; }
    .nav__links { display: flex; flex-wrap: wrap; align-items: center; gap: 24px; font-size: 15px; }
    .nav__links > a:not(.btn) { color: var(--muted); text-decoration: none; }
    .nav__links > a.is-active { color: var(--text); font-weight: 600; }
    .nav__terminal { background: none; color: var(--muted); border: 1px solid var(--border); border-radius: 6px; padding: 4px 8px; font-size: 13px; min-height: 44px; cursor: pointer; }
  `,
})
export class Header {
  readonly openTerminal = output<void>();
}
