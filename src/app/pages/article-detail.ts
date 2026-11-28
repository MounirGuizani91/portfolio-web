import { Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService, formatDay } from '../content/content.service';
import { SeoService } from '../shared/seo.service';
import { TagList } from '../shared/tag-list';
import { NotFound } from './not-found';

@Component({
  selector: 'app-article-detail',
  imports: [RouterLink, TagList, NotFound],
  template: `
    @if (article(); as a) {
      <article class="container page-head reading">
        <p class="mono muted small"><a routerLink="/articles" class="muted">articles</a> / <span class="accent">{{ a.slug }}</span></p>
        <h1 class="display">{{ a.title }}</h1>
        <p class="muted small">Mounir Guizani · {{ day(a.publishedAt) }} · {{ a.readingTime }} min de lecture</p>
        <app-tag-list [tags]="a.tags ?? []" />

        <!-- HTML généré au build depuis le Markdown ; Angular le nettoie (sanitization) -->
        <div class="prose" [innerHTML]="a.html"></div>

        @if (mission(); as m) {
          <a class="card related" [routerLink]="['/missions', m.slug]">
            <span class="eyebrow accent">Appris en mission</span>
            <span class="strong">{{ m.client }} : {{ m.role }}</span>
            <span class="accent">Voir la fiche mission →</span>
          </a>
        }
      </article>
    } @else {
      <app-not-found />
    }
  `,
  styles: `
    .reading { max-width: 800px; }
    .related { border-color: var(--accent); margin-top: 40px; text-decoration: none; color: var(--text); }
  `,
})
export class ArticleDetail {
  readonly slug = input.required<string>();

  private readonly content = inject(ContentService);
  private readonly seo = inject(SeoService);
  protected readonly day = formatDay;

  protected readonly article = computed(() => this.content.article(this.slug()));
  protected readonly mission = computed(() => {
    const related = this.article()?.relatedMission;
    return related ? this.content.mission(related) : undefined;
  });

  constructor() {
    effect(() => {
      const a = this.article();
      if (a) {
        this.seo.set(a.title, a.excerpt);
      }
    });
  }
}
