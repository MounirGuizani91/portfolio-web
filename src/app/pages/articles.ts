import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService, formatDay } from '../content/content.service';
import { SeoService } from '../shared/seo.service';

@Component({
  selector: 'app-articles',
  imports: [RouterLink],
  template: `
    <section class="container page-head head-row">
      <div>
        <p class="mono accent">$ cat ~/blog/*.md</p>
        <h1 class="display">Articles</h1>
        <p class="lead">Ce que j'apprends en mission, écrit pour qu'on n'ait pas à le réapprendre.</p>
      </div>
      <div class="search">
        <label for="search" class="eyebrow">Rechercher</label>
        <input id="search" type="search" class="input" placeholder="ex. terragrunt, lambda…"
               [value]="query()" (input)="query.set($any($event.target).value)" />
      </div>
    </section>

    <section class="container" aria-label="Filtrer par sujet">
      <div class="chips">
        @for (tag of tags; track tag) {
          <button type="button" class="chip" [class.chip--active]="selected() === tag"
                  [attr.aria-pressed]="selected() === tag" (click)="selected.set(tag)">{{ tag }}</button>
        }
      </div>
    </section>

    <section class="container">
      <ul class="post-list" aria-live="polite">
        @for (a of filtered(); track a.slug) {
          <li>
            <a class="post" [routerLink]="['/articles', a.slug]">
              <span class="post__date mono muted small">{{ day(a.publishedAt) }}</span>
              <span class="post__body">
                <span class="h3">{{ a.title }}</span>
                <span class="soft">{{ a.excerpt }}</span>
              </span>
              <span class="post__meta mono small muted">{{ a.readingTime }} min</span>
            </a>
          </li>
        } @empty {
          <li class="muted mono">Aucun article ne correspond. Essayez un autre mot.</li>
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
  protected readonly ALL = 'tous';
  private readonly content = inject(ContentService);

  protected readonly day = formatDay;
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
    inject(SeoService).set('Articles', 'Articles techniques : Java, Spring Boot, AWS, Kubernetes, Terragrunt.');
  }
}
