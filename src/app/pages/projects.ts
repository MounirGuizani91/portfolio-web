import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService, formatMonth } from '../content/content.service';
import { I18n, LocalizePipe } from '../i18n/i18n';
import { PROJECT_KIND_LABEL, ProjectKind, projectKind } from '../content/highlights';
import { SeoService } from '../shared/seo.service';
import { TagList } from '../shared/tag-list';

const COPY = {
  fr: {
    cmd: '$ ls ~/projets',
    title: 'Projets',
    lead: "Mes projets personnels, mes projets académiques et mes stages de fin d'études en entreprise, avec pour chacun l'enjeu, l'architecture et ce que j'en ai tiré.",
    filter: 'Filtrer par type',
    all: 'Tous',
    see: 'Voir le projet →',
    soon: 'Bientôt.',
    seo: 'Mes projets : architecture, stack et code source.',
  },
  en: {
    cmd: '$ ls ~/projects',
    title: 'Projects',
    lead: 'My personal projects, my academic projects and my final-year internships in companies, each with its stakes, its architecture and what I took away from it.',
    filter: 'Filter by type',
    all: 'All',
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
      <div class="chips kinds" role="group" [attr.aria-label]="t().filter">
        @for (k of kinds; track k) {
          <button type="button" class="chip" [class.chip--active]="kind() === k" [attr.aria-pressed]="kind() === k" (click)="kind.set(k)">
            {{ k === 'all' ? t().all : label(k) }}
          </button>
        }
      </div>
      <div class="cards">
        @for (p of shown(); track p.slug) {
          <article class="card">
            <div class="card__top">
              <span class="kind mono" [class.kind--academic]="kindOf(p.slug) === 'academic'" [class.kind--internship]="kindOf(p.slug) === 'internship'">{{ label(kindOf(p.slug)) }}</span>
              <span class="eyebrow accent">{{ month(p.date) }}</span>
            </div>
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
  styles: `
    .kinds { margin-bottom: 24px; }
    .card__top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; }
    .card__top .eyebrow { margin: 0; }
    .kind { font-size: 11px; padding: 3px 10px; border-radius: 999px; color: var(--accent); border: 1px solid rgb(182 243 92 / 0.45); }
    .kind--academic { color: var(--accent-2); border-color: rgb(92 200 243 / 0.45); }
    .kind--internship { color: #f5b86b; border-color: rgb(245 184 107 / 0.45); }
  `,
})
export class Projects {
  protected readonly content = inject(ContentService);
  private readonly i18n = inject(I18n);
  protected readonly t = computed(() => COPY[this.i18n.lang()]);
  protected readonly month = (v?: string | null) => formatMonth(v, this.i18n.lang());
  protected readonly kinds: (ProjectKind | 'all')[] = ['all', 'perso', 'academic', 'internship'];
  protected readonly kind = signal<ProjectKind | 'all'>('all');
  protected readonly kindOf = projectKind;
  protected readonly label = (k: ProjectKind) => PROJECT_KIND_LABEL[k][this.i18n.lang()];
  protected readonly shown = computed(() =>
    this.content.projects.filter((p) => this.kind() === 'all' || projectKind(p.slug) === this.kind()),
  );

  constructor() {
    inject(SeoService).set(this.t().title, this.t().seo);
  }
}
