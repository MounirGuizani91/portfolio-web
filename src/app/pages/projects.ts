import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService, formatMonth } from '../content/content.service';
import { I18n, LocalizePipe } from '../i18n/i18n';
import { SeoService } from '../shared/seo.service';
import { TagList } from '../shared/tag-list';

const COPY = {
  fr: {
    cmd: '$ ls ~/projets',
    title: 'Projets',
    lead: "Ce portfolio et mes projets académiques, code et architecture à l'appui.",
    see: 'Voir le projet →',
    soon: 'Bientôt.',
    seo: 'Mes projets : architecture, stack et code source.',
  },
  en: {
    cmd: '$ ls ~/projects',
    title: 'Projects',
    lead: 'This portfolio and my academic projects, with code and architecture.',
    see: 'See the project →',
    soon: 'Coming soon.',
    seo: 'My projects: architecture, stack and source code.',
  },
};

@Component({
  selector: 'app-projects',
  imports: [RouterLink, TagList, LocalizePipe],
  template: `
    <section class="container page-head">
      <p class="mono accent">{{ t().cmd }}</p>
      <h1 class="display">{{ t().title }}</h1>
      <p class="lead">{{ t().lead }}</p>
    </section>
    <section class="container">
      <div class="cards">
        @for (p of content.projects; track p.slug) {
          <article class="card">
            <p class="eyebrow accent">{{ month(p.date) }}</p>
            <h2 class="h3">{{ p.title }}</h2>
            <p class="soft">{{ p.summary }}</p>
            <app-tag-list [tags]="p.stack ?? []" />
            <a class="link card__foot" [routerLink]="('/projets/' + p.slug) | l">{{ t().see }}</a>
          </article>
        } @empty {
          <p class="muted">{{ t().soon }}</p>
        }
      </div>
    </section>
  `,
})
export class Projects {
  protected readonly content = inject(ContentService);
  private readonly i18n = inject(I18n);
  protected readonly t = computed(() => COPY[this.i18n.lang()]);
  protected readonly month = (v?: string | null) => formatMonth(v, this.i18n.lang());

  constructor() {
    inject(SeoService).set(this.t().title, this.t().seo);
  }
}
