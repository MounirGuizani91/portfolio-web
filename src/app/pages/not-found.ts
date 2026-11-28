import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../shared/seo.service';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <section class="container page-head">
      <p class="mono accent">HTTP/2 404 Not Found</p>
      <h1 class="display">404 : page introuvable</h1>
      <p class="lead">Cette page n'existe pas (ou plus). Le reste du site, lui, est bien en prod.</p>
      <a routerLink="/" class="btn btn--primary">Retour à l'accueil</a>
    </section>
  `,
})
export class NotFound {
  constructor() {
    inject(SeoService).set('Page introuvable', "Cette page n'existe pas.", { noindex: true });
  }
}
