import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService, formatDay } from '../content/content.service';
import { I18n, LocalizePipe } from '../i18n/i18n';
import { THEMES, themesOf } from '../content/themes';
import { SeoService } from '../shared/seo.service';

const COPY = {
  fr: {
    lead: "Ce que j'apprends en mission, écrit pour qu'on n'ait pas à le réapprendre.",
    search: 'Rechercher',
    placeholder: 'ex. terragrunt, lambda…',
    filter: 'Filtrer par sujet',
    themes: 'Thématiques',
    allThemes: 'Tous les articles',
    all: 'tous',
    empty: 'Aucun article ne correspond. Essayez un autre mot.',
    seo: 'Articles techniques : Java, Spring Boot, AWS, Kubernetes, Terragrunt.',
  },
  en: {
    lead: "What I learn on missions, written down so nobody has to learn it twice.",
    search: 'Search',
    placeholder: 'e.g. terragrunt, lambda…',
    filter: 'Filter by topic',
    themes: 'Themes',
    allThemes: 'All articles',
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

    <section class="container" [attr.aria-label]="t().themes">
      <div class="themes" role="group">
        <button type="button" class="theme" [class.theme--on]="theme() === ALL" [attr.aria-pressed]="theme() === ALL" (click)="theme.set(ALL)">
          {{ t().allThemes }} <span class="theme__n mono">{{ total() }}</span>
        </button>
        @for (th of themeList(); track th.id) {
          <button type="button" class="theme" [class.theme--on]="theme() === th.id" [attr.aria-pressed]="theme() === th.id"
                  [style.--c]="th.color" (click)="theme.set(th.id)">
            <span class="theme__dot" aria-hidden="true"></span>{{ th.label[lang()] }} <span class="theme__n mono">{{ th.count }}</span>
          </button>
        }
      </div>
    </section>

    <section class="container" [attr.aria-label]="t().filter">
      <div class="chips chips--small">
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
                <span class="post__themes">
                  @for (th of themes(a); track th.id) {
                    <span class="badge mono" [style.--c]="th.color">{{ th.label[lang()] }}</span>
                  }
                </span>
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
    .themes { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 14px; }
    .theme { --c: var(--text); display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 8px 16px; border-radius: 12px; border: 1px solid var(--border-strong); background: var(--surface); color: var(--text); font: inherit; font-weight: 600; cursor: pointer; transition: border-color 0.2s; }
    .theme:hover { border-color: var(--c); }
    .theme--on { border-color: var(--c); background: color-mix(in srgb, var(--c) 12%, var(--surface)); }
    .theme__dot { width: 9px; height: 9px; border-radius: 50%; background: var(--c); }
    .theme__n { font-size: 12px; font-weight: 400; color: var(--muted); }
    .chips { margin-bottom: 24px; }
    .chips--small .chip { font-size: 12px; min-height: 32px; padding: 4px 12px; }
    .post__themes { display: flex; flex-wrap: wrap; gap: 6px; }
    .badge { font-size: 11px; padding: 2px 8px; border-radius: 999px; color: var(--c); border: 1px solid color-mix(in srgb, var(--c) 45%, transparent); }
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
  protected readonly theme = signal(this.ALL);
  protected readonly query = signal('');
  protected readonly lang = this.i18n.lang;
  protected readonly themes = themesOf;
  protected readonly total = computed(() => this.content.articles.length);
  /** Thématiques présentes dans les articles, avec leur nombre d'articles */
  protected readonly themeList = computed(() =>
    THEMES.map((th) => ({ ...th, count: this.content.articles.filter((a) => themesOf(a).includes(th)).length })).filter((th) => th.count > 0),
  );

  protected readonly filtered = computed(() => {
    const tag = this.selected();
    const q = this.query().trim().toLowerCase();
    return this.content.articles.filter((a) => {
      const theme = this.theme();
      const okTheme = theme === this.ALL || themesOf(a).some((th) => th.id === theme);
      const okTag = okTheme && (tag === this.ALL || (a.tags ?? []).includes(tag));
      const okQuery = !q || `${a.title} ${a.excerpt} ${(a.tags ?? []).join(' ')}`.toLowerCase().includes(q);
      return okTag && okQuery;
    });
  });

  constructor() {
    inject(SeoService).set('Articles', this.t().seo);
  }
}
