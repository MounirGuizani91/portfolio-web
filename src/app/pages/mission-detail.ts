import { Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService, formatMonth } from '../content/content.service';
import { Article, Project } from '../content/models';
import { SeoService } from '../shared/seo.service';
import { TagList } from '../shared/tag-list';
import { NotFound } from './not-found';

@Component({
  selector: 'app-mission-detail',
  imports: [RouterLink, TagList, NotFound],
  template: `
    @if (mission(); as m) {
      <section class="container page-head">
        <p class="mono muted small"><a routerLink="/missions" class="muted">missions</a> / <span class="accent">{{ m.slug }}</span></p>
        <h1 class="display">{{ m.client }} : {{ m.summary }}</h1>
        <dl class="facts">
          <div><dt>Client</dt><dd>{{ m.client }}@if (m.sector) { · {{ m.sector }} }</dd></div>
          <div><dt>Rôle</dt><dd>{{ m.role }}</dd></div>
          <div><dt>Période</dt><dd>{{ month(m.startDate) }} – {{ month(m.endDate) }}</dd></div>
        </dl>
        <app-tag-list [tags]="m.stack ?? []" />
      </section>

      <section class="container two-cols">
        <div class="main-col">
          @if (m.context) {
            <h2 class="h2">Le contexte</h2>
            <p class="soft big">{{ m.context }}</p>
          }
          @if (m.actions?.length) {
            <h2 class="h2">Ce que j'ai fait</h2>
            <ol class="steps">
              @for (action of m.actions; track $index) {
                <li><span class="mono accent">{{ ($index + 1).toString().padStart(2, '0') }}</span> {{ action }}</li>
              }
            </ol>
          }
          @if (m.results?.length) {
            <h2 class="h2">Les résultats</h2>
            <div class="results">
              @for (r of m.results; track $index) {
                <div class="card"><p class="stat accent">{{ r.value }}</p><p class="soft small">{{ r.label }}</p></div>
              }
            </div>
          }
        </div>

        <aside class="side-col">
          @if (relatedArticles().length) {
            <div class="card">
              <p class="eyebrow accent">Articles nés de cette mission</p>
              @for (a of relatedArticles(); track a.slug) {
                <a [routerLink]="['/articles', a.slug]" class="strong plain">{{ a.title }} →</a>
              }
            </div>
          }
          @if (relatedProjects().length) {
            <div class="card">
              <p class="eyebrow accent-2">Projets liés</p>
              @for (p of relatedProjects(); track p.slug) {
                <a [routerLink]="['/projets', p.slug]" class="strong plain">{{ p.title }} →</a>
              }
            </div>
          }
          <a routerLink="/contact" class="btn btn--primary">Une mission similaire ? Parlons-en</a>
        </aside>
      </section>
    } @else {
      <app-not-found />
    }
  `,
  styles: `
    .facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1px; background: var(--border); border: 1px solid var(--border); border-radius: 14px; overflow: hidden; margin: 12px 0 0; }
    .facts div { background: var(--surface); padding: 18px 20px; }
    .facts dt { font-family: var(--font-mono); font-size: 12px; color: var(--muted); text-transform: uppercase; }
    .facts dd { margin: 4px 0 0; font-weight: 600; }
    .steps { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 12px; color: var(--text-soft); }
    .steps span { margin-right: 10px; }
    .results { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 16px; }
    .stat { font-family: var(--font-display); font-weight: 700; font-size: 32px; margin: 0; }
  `,
})
export class MissionDetail {
  /** Paramètre :slug de l'URL (withComponentInputBinding) */
  readonly slug = input.required<string>();

  private readonly content = inject(ContentService);
  private readonly seo = inject(SeoService);
  protected readonly month = formatMonth;

  protected readonly mission = computed(() => this.content.mission(this.slug()));
  protected readonly relatedArticles = computed(() =>
    (this.mission()?.relatedArticles ?? []).map((s) => this.content.article(s)).filter((a): a is Article => !!a),
  );
  protected readonly relatedProjects = computed(() =>
    (this.mission()?.relatedProjects ?? []).map((s) => this.content.project(s)).filter((p): p is Project => !!p),
  );

  constructor() {
    effect(() => {
      const m = this.mission();
      if (m) {
        this.seo.set(`${m.client} · ${m.role}`, m.summary);
      }
    });
  }
}
