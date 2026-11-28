import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService, formatMonth } from '../content/content.service';
import { SeoService } from '../shared/seo.service';
import { TagList } from '../shared/tag-list';

@Component({
  selector: 'app-projects',
  imports: [RouterLink, TagList],
  template: `
    <section class="container page-head">
      <p class="mono accent">$ ls ~/projets</p>
      <h1 class="display">Projets</h1>
      <p class="lead">Ce portfolio et mes projets académiques, code et architecture à l'appui.</p>
    </section>
    <section class="container">
      <div class="cards">
        @for (p of content.projects; track p.slug) {
          <article class="card">
            <p class="eyebrow accent">{{ month(p.date) }}</p>
            <h2 class="h3">{{ p.title }}</h2>
            <p class="soft">{{ p.summary }}</p>
            <app-tag-list [tags]="p.stack ?? []" />
            <a class="link card__foot" [routerLink]="['/projets', p.slug]">Voir le projet →</a>
          </article>
        } @empty {
          <p class="muted">Bientôt.</p>
        }
      </div>
    </section>
  `,
})
export class Projects {
  protected readonly content = inject(ContentService);
  protected readonly month = formatMonth;

  constructor() {
    inject(SeoService).set('Projets', 'Mes projets personnels : architecture, stack et code source.');
  }
}
