import { DOCUMENT } from '@angular/common';
import { Injectable, Pipe, PipeTransform, computed, effect, inject, signal } from '@angular/core';
import { NavigationStart, Router } from '@angular/router';

export type Lang = 'fr' | 'en';

const EN_PREFIX = /^\/en(?=\/|$|\?|#)/;

/**
 * Langue du site, déduite de l'URL : / en français, /en/... en anglais.
 * Chaque langue a ses propres pages prérendues (SEO, liens partageables).
 */
@Injectable({ providedIn: 'root' })
export class I18n {
  private readonly document = inject(DOCUMENT);
  private readonly url = signal(this.document.location?.pathname || '/');

  readonly lang = computed<Lang>(() => (EN_PREFIX.test(this.url()) ? 'en' : 'fr'));

  /** Chemin de la page courante sans préfixe de langue (ex. /missions/lcl). */
  readonly path = computed(() => this.url().split(/[?#]/)[0].replace(EN_PREFIX, '') || '/');

  constructor() {
    // NavigationStart : la langue est connue avant que les pages ne soient créées
    inject(Router).events.subscribe((e) => {
      if (e instanceof NavigationStart) {
        this.url.set(e.url);
      }
    });
    effect(() => {
      this.document.documentElement.lang = this.lang();
    });
  }

  /** '/missions' -> '/en/missions' en anglais, inchangé en français. */
  link(path: string, lang: Lang = this.lang()): string {
    if (lang === 'fr') {
      return path;
    }
    return path === '/' ? '/en' : `/en${path}`;
  }

  /** URL de la page courante dans l'autre langue. */
  switchUrl(): string {
    return this.link(this.path(), this.lang() === 'fr' ? 'en' : 'fr');
  }
}

/** Lien localisé : [routerLink]="'/missions' | l" */
@Pipe({ name: 'l', pure: false })
export class LocalizePipe implements PipeTransform {
  private readonly i18n = inject(I18n);

  transform(path: string): string {
    return this.i18n.link(path);
  }
}
