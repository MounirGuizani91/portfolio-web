import { Component, computed, inject, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { I18n, LocalizePipe } from '../i18n/i18n';
import { LiveStatus } from '../shared/live-status';

const COPY = {
  fr: { home: 'Accueil', missions: 'Missions', projects: 'Projets', education: 'Parcours', articles: 'Articles', contact: 'Me contacter', nav: 'Navigation principale', switchLabel: 'Read in English' },
  en: { home: 'Home', missions: 'Missions', projects: 'Projects', education: 'Education', articles: 'Articles', contact: 'Contact me', nav: 'Main navigation', switchLabel: 'Lire en français' },
};

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, LiveStatus, LocalizePipe],
  template: `
    <header class="site-header">
      <nav class="container nav" [attr.aria-label]="t().nav">
        <div class="brand">
          <a [routerLink]="'/' | l" class="logo" [attr.aria-label]="t().home">mg<span class="accent">.</span></a>
          <app-live-status />
        </div>
        <div class="nav__links">
          <a [routerLink]="'/' | l" routerLinkActive="is-active" [routerLinkActiveOptions]="{ exact: true }" ariaCurrentWhenActive="page">{{ t().home }}</a>
          <a [routerLink]="'/missions' | l" routerLinkActive="is-active" ariaCurrentWhenActive="page">{{ t().missions }}</a>
          <a [routerLink]="'/projets' | l" routerLinkActive="is-active" ariaCurrentWhenActive="page">{{ t().projects }}</a>
          <a [routerLink]="'/parcours' | l" routerLinkActive="is-active" ariaCurrentWhenActive="page">{{ t().education }}</a>
          <a [routerLink]="'/articles' | l" routerLinkActive="is-active" ariaCurrentWhenActive="page">{{ t().articles }}</a>
          <button type="button" class="nav__terminal mono" aria-keyshortcuts="Control+K" (click)="openTerminal.emit()">Ctrl K · terminal</button>
          <a class="lang mono" [routerLink]="i18n.switchUrl()" [attr.hreflang]="other()" [attr.lang]="other()" [attr.aria-label]="t().switchLabel">
            <span [class.lang--on]="i18n.lang() === 'fr'">FR</span><span class="lang__sep">/</span><span [class.lang--on]="i18n.lang() === 'en'">EN</span>
          </a>
          <a [routerLink]="'/contact' | l" class="btn btn--primary">{{ t().contact }}</a>
        </div>
      </nav>
    </header>
  `,
  styles: `
    .site-header { position: sticky; top: 0; z-index: 40; border-bottom: 1px solid var(--border); background: rgb(11 15 20 / 0.78); -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px); }
    .nav { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px 16px; padding-block: 12px; }
    .brand { display: flex; align-items: center; gap: 14px; }
    .logo { font-family: var(--font-display); font-weight: 700; font-size: 22px; color: var(--text); text-decoration: none; }
    .nav__links { display: flex; flex-wrap: wrap; align-items: center; gap: 20px; font-size: 15px; }
    .nav__links > a:not(.btn):not(.lang) { color: var(--muted); text-decoration: none; }
    .nav__links > a.is-active { color: var(--text); font-weight: 600; }
    .nav__terminal { background: none; color: var(--muted); border: 1px solid var(--border); border-radius: 6px; padding: 4px 8px; font-size: 13px; min-height: 44px; cursor: pointer; }
    .lang { display: inline-flex; align-items: center; gap: 4px; min-height: 44px; padding: 0 10px; border: 1px solid var(--border); border-radius: 6px; font-size: 13px; color: var(--muted); text-decoration: none; }
    .lang:hover { border-color: var(--accent); }
    .lang--on { color: var(--accent); font-weight: 600; }
    .lang__sep { opacity: 0.5; }
  `,
})
export class Header {
  readonly openTerminal = output<void>();
  protected readonly i18n = inject(I18n);
  protected readonly t = computed(() => COPY[this.i18n.lang()]);
  protected readonly other = computed(() => (this.i18n.lang() === 'fr' ? 'en' : 'fr'));
}
