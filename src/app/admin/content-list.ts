import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Observable, map } from 'rxjs';
import { AdminApi, errorMessage } from './admin-api';

export type ContentType = 'missions' | 'projets' | 'articles';

interface Row {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  published: boolean;
}

const LABELS: Record<ContentType, { title: string; one: string }> = {
  missions: { title: 'Missions', one: 'une mission' },
  projets: { title: 'Projets', one: 'un projet' },
  articles: { title: 'Articles', one: 'un article' },
};

/** Liste des missions, projets ou articles (type donné par la route), brouillons compris. */
@Component({
  selector: 'app-admin-content-list',
  imports: [RouterLink],
  template: `
    <div class="head">
      <h1 class="h2">{{ labels().title }}</h1>
      <a class="btn btn--primary" [routerLink]="['/admin', type, 'edit']">Ajouter {{ labels().one }}</a>
    </div>
    @if (error()) { <p class="error" role="alert">{{ error() }}</p> }
    @if (rows(); as list) {
      <ul class="rows">
        @for (r of list; track r.slug) {
          <li>
            <a class="row" [routerLink]="['/admin', type, 'edit']" [queryParams]="{ slug: r.slug }">
              <span class="mono small muted date">{{ r.date }}</span>
              <span class="body">
                <span class="strong">{{ r.title }}</span>
                <span class="muted small">{{ r.subtitle }}</span>
              </span>
              <span class="tag" [class.draft]="!r.published">{{ r.published ? 'publié' : 'brouillon' }}</span>
            </a>
          </li>
        } @empty {
          <li class="muted">Rien pour l'instant.</li>
        }
      </ul>
    } @else if (!error()) {
      <p class="muted">Chargement…</p>
    }
  `,
  styles: `
    .head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px; margin-bottom: 20px; }
    .head .h2 { margin: 0; }
    .rows { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--border); }
    .row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 16px 4px; border-bottom: 1px solid var(--border); color: var(--text); text-decoration: none; }
    .row:hover .strong { color: var(--accent); }
    .date { flex: 0 0 90px; }
    .body { flex: 999 1 320px; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
    .draft { color: #ffcf7a; border-color: #ffcf7a; }
    .error { color: #ff9b8a; }
  `,
})
export class AdminContentList {
  private readonly api = inject(AdminApi);
  protected readonly type = inject(ActivatedRoute).snapshot.data['type'] as ContentType;
  protected readonly labels = computed(() => LABELS[this.type]);
  protected readonly rows = signal<Row[] | null>(null);
  protected readonly error = signal('');

  constructor() {
    this.load().subscribe({
      next: (rows) => this.rows.set(rows),
      error: (e) => this.error.set(errorMessage(e)),
    });
  }

  private load(): Observable<Row[]> {
    switch (this.type) {
      case 'missions':
        return this.api.missions().pipe(
          map((list) => list.map((m) => ({ slug: m.slug, title: `${m.client} — ${m.role}`, subtitle: m.summary, date: m.startDate, published: m.published }))),
        );
      case 'projets':
        return this.api.projects().pipe(
          map((list) => list.map((p) => ({ slug: p.slug, title: p.title, subtitle: p.summary, date: p.date, published: p.published }))),
        );
      case 'articles':
        return this.api.articles().pipe(
          map((list) => list.map((a) => ({ slug: a.slug, title: a.title, subtitle: a.excerpt, date: a.publishedAt, published: a.published }))),
        );
    }
  }
}
