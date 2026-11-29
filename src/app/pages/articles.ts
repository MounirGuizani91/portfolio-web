import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService, formatDay } from '../content/content.service';
import { I18n, LocalizePipe } from '../i18n/i18n';
import { SeoService } from '../shared/seo.service';

const COPY = {
  fr: {
    lead: "Ce que j'apprends en mission, écrit pour qu'on n'ait pas à le réapprendre.",
    search: 'Rechercher',
    placeholder: 'ex. terragrunt, lambda…',
    filter: 'Filtrer par sujet',
    all: 'tous',
    empty: 'Aucun article ne correspond. Essayez un autre mot.',
    seo: 'Articles techniques : Java, Spring Boot, AWS, Kubernetes, Terragrunt.',
  },
  en: {
    lead: "What I learn on missions, written down so nobody has to learn it twice.",
    search: 'Search',
    placeholder: 'e.g. terragrunt, lambda…',
    filter: 'Filter by topic',
    all: 'all',
    empty: 'No matching article. Try another word.',
    seo: 'Technical articles: Java, Spring Boot, AWS, Kubernetes, Terragrunt.',
  },
};

@Component({
  selector: 'app-articles',
  imports: [RouterLink, LocalizePipe],
  template: `
    <section class="container page-head head-row">
      <div>
        <p class="mono accent">$ cat ~/blog/*.md</p>
        <h1 class="display">Articles</h1>
        <p class="lead">{{ t().lead }}</p>
      </div>
      <div class="search">
        <label for="search" class="eyebrow">{{ t().search }}</label>
        <input id="search" type="search" class="input" [placeholder]="t().placeholder"
               [value]="query()" (input)="query.set($any($event.target).value)" />
      </div>
    </section>

    <section class="container" [attr.aria-label]="t().filter">
      <div class="chips">
        @for (tag of tags; track tag) {
          <button type="button" class="chip" [class.chip--active]="selected() === tag"
                  [attr.aria-pressed]="selected() === tag" (click)="selected.set(tag)">{{ tag === ALL ? t().all : tag }}</button>
        }
      </div>
    </section>

    <section class="container">
      <ul class="post-list" aria-live="polite">
        @for (a of filtered(); track a.slug) {
          <li>
            <a class="post" [routerLink]="('/articles/' + a.slug) | l">
              <span class="post__date mono muted small">{{ day(a.publishedAt) }}</span>
              <span class="post__body">
                <span class="h3">{{ a.title }}</span>
                <span class="soft">{{ a.excerpt }}</span>
              </span>
              <span class="post__meta mono small muted">{{ a.readingTime }} min</span>
            </a>
          </li>
        } @empty {
          <li class="muted mono">{{ t().empty }}</li>
        }
      </ul>
    </section>
  `,
  styles: `
    .head-row { flex-direction: row; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 24px; }
    .head-row > div:first-child { flex: 1 1 420px; min-width: 0; display: flex; flex-direction: column; gap: 16px; }
    .search { flex: 0 1 320px; display: flex; flex-direction: column; gap: 6px; }
    .chips { margin-bottom: 24px; }
    .post-list { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--border); }
    .post { display: flex; flex-wrap: wrap; gap: 12px 32px; padding: 24px 0; border-bottom: 1px solid var(--border); color: var(--text); text-decoration: none; }
    .post:hover .h3 { color: var(--accent); }
    .post__date { flex: 0 0 160px; }
    .post__body { flex: 999 1 420px; min-width: 0; display: flex; flex-direction: column; gap: 6px; }
  `,
})
export class Articles {
  protected readonly ALL = '__all__';
  private readonly content = inject(ContentService);
  private readonly i18n = inject(I18n);
  protected readonly t = computed(() => COPY[this.i18n.lang()]);

  protected readonly day = (v: string) => formatDay(v, this.i18n.lang());
  protected readonly tags = [this.ALL, ...this.content.articleTags()];
  protected readonly selected = signal(this.ALL);
  protected readonly query = signal('');

  protected readonly filtered = computed(() => {
    const tag = this.selected();
    const q = this.query().trim().toLowerCase();
    return this.content.articles.filter((a) => {
      const okTag = tag === this.ALL || (a.tags ?? []).includes(tag);
      const okQuery = !q || `${a.title} ${a.excerpt} ${(a.tags ?? []).join(' ')}`.toLowerCase().includes(q);
      return okTag && okQuery;
    });
  });

  constructor() {
    inject(SeoService).set('Articles', this.t().seo);
  }
}
