import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n, LocalizePipe } from '../i18n/i18n';
import { SeoService } from '../shared/seo.service';

const COPY = {
  fr: {
    title: '404 : page introuvable',
    lead: "Cette page n'existe pas (ou plus). Le reste du site, lui, est bien en prod.",
    home: "Retour à l'accueil",
    seoTitle: 'Page introuvable',
    seo: "Cette page n'existe pas.",
  },
  en: {
    title: '404: page not found',
    lead: "This page doesn't exist (or no longer does). The rest of the site is very much in production.",
    home: 'Back to home',
    seoTitle: 'Page not found',
    seo: 'This page does not exist.',
  },
};

@Component({
  selector: 'app-not-found',
  imports: [RouterLink, LocalizePipe],
  template: `
    <section class="container page-head">
      <p class="mono accent">HTTP/2 404 Not Found</p>
      <h1 class="display">{{ t().title }}</h1>
      <p class="lead">{{ t().lead }}</p>
      <a [routerLink]="'/' | l" class="btn btn--primary">{{ t().home }}</a>
    </section>
  `,
})
export class NotFound {
  private readonly i18n = inject(I18n);
  protected readonly t = computed(() => COPY[this.i18n.lang()]);

  constructor() {
    inject(SeoService).set(this.t().seoTitle, this.t().seo, { noindex: true });
  }
}
