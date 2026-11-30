import { Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService, formatDuration, formatMonth } from '../content/content.service';
import { MISSION_HIGHLIGHTS } from '../content/highlights';
import { Article, Project } from '../content/models';
import { I18n, LocalizePipe } from '../i18n/i18n';
import { SeoService } from '../shared/seo.service';
import { ClientBadge } from '../shared/client-badge';
import { TagList } from '../shared/tag-list';
import { NotFound } from './not-found';

const COPY = {
  fr: {
    missions: 'missions',
    client: 'Client',
    role: 'Rôle',
    period: 'Période',
    duration: 'Durée',
    ongoing: 'En cours',
    impact: 'Impact',
    business: 'Enjeu métier',
    tech: 'Défi technique',
    context: 'Le contexte',
    done: "Ce que j'ai fait",
    stack: 'Stack technique',
    articles: 'Articles nés de cette mission',
    projects: 'Projets liés',
    cta: 'Une mission similaire ? Parlons-en',
    back: '← Toutes les missions',
  },
  en: {
    missions: 'missions',
    client: 'Client',
    role: 'Role',
    period: 'Period',
    duration: 'Duration',
    ongoing: 'Ongoing',
    impact: 'Impact',
    business: 'Business stakes',
    tech: 'Technical challenge',
    context: 'Context',
    done: 'What I did',
    stack: 'Tech stack',
    articles: 'Articles born from this mission',
    projects: 'Related projects',
    cta: "A similar mission? Let's talk",
    back: '← All missions',
  },
};

@Component({
  selector: 'app-mission-detail',
  imports: [RouterLink, TagList, NotFound, LocalizePipe, ClientBadge],
  template: `
    @if (mission(); as m) {
      <section class="container page-head">
        <p class="mono muted small"><a [routerLink]="'/missions' | l" class="muted">{{ t().missions }}</a> / <span class="accent">{{ m.slug }}</span></p>
        <div class="title-row">
          <app-client-badge [slug]="m.slug" [client]="m.client" [ongoing]="!m.endDate" [size]="64" />
          <h1 class="display title">{{ m.client }}</h1>
        </div>
        <p class="lead">{{ m.summary }}</p>
        <dl class="facts">
          <div><dt>{{ t().client }}</dt><dd>{{ m.client }}@if (m.sector) { <span class="muted"> · {{ m.sector }}</span> }</dd></div>
          <div><dt>{{ t().role }}</dt><dd>{{ m.role }}</dd></div>
          <div><dt>{{ t().period }}</dt><dd>{{ month(m.startDate) }} – {{ month(m.endDate) }}</dd></div>
          <div>
            <dt>{{ t().duration }}</dt>
            <dd>{{ duration(m.startDate, m.endDate) }}@if (!m.endDate) { <span class="badge">● {{ t().ongoing }}</span> }</dd>
          </div>
        </dl>
      </section>

      @if (m.results?.length) {
        <section class="container impact" [attr.aria-label]="t().impact">
          <p class="eyebrow accent">{{ t().impact }}</p>
          <div class="results">
            @for (r of m.results; track $index) {
              <div class="result"><p class="stat accent">{{ r.value }}</p><p class="soft small">{{ r.label }}</p></div>
            }
          </div>
        </section>
      }

      @if (highlights(); as h) {
        <section class="container stakes">
          <div class="stake stake--business">
            <p class="eyebrow">💼 {{ t().business }}</p>
            <ul>
              @for (b of h.business[lang()]; track $index) { <li>{{ b }}</li> }
            </ul>
          </div>
          <div class="stake stake--tech">
            <p class="eyebrow">⚙️ {{ t().tech }}</p>
            <ul>
              @for (b of h.tech[lang()]; track $index) { <li>{{ b }}</li> }
            </ul>
          </div>
        </section>
      }

      <section class="container two-cols">
        <div class="main-col">
          @if (m.context) {
            <h2 class="h2">{{ t().context }}</h2>
            <p class="soft big">{{ m.context }}</p>
          }
          @if (m.actions?.length) {
            <h2 class="h2">{{ t().done }}</h2>
            <ol class="steps">
              @for (action of m.actions; track $index) {
                <li><span class="mono accent step__n">{{ ($index + 1).toString().padStart(2, '0') }}</span><span>{{ action }}</span></li>
              }
            </ol>
          }
        </div>

        <aside class="side-col">
          <div class="card">
            <p class="eyebrow accent">{{ t().stack }}</p>
            <app-tag-list [tags]="m.stack ?? []" />
          </div>
          @if (relatedArticles().length) {
            <div class="card">
              <p class="eyebrow accent">{{ t().articles }}</p>
              @for (a of relatedArticles(); track a.slug) {
                <a [routerLink]="('/articles/' + a.slug) | l" class="strong plain">{{ a.title }} →</a>
              }
            </div>
          }
          @if (relatedProjects().length) {
            <div class="card">
              <p class="eyebrow accent-2">{{ t().projects }}</p>
              @for (p of relatedProjects(); track p.slug) {
                <a [routerLink]="('/projets/' + p.slug) | l" class="strong plain">{{ p.title }} →</a>
              }
            </div>
          }
          <a [routerLink]="'/contact' | l" class="btn btn--primary">{{ t().cta }}</a>
          <a [routerLink]="'/missions' | l" class="link">{{ t().back }}</a>
        </aside>
      </section>
    } @else {
      <app-not-found />
    }
  `,
  styles: `
    .title-row { display: flex; align-items: center; gap: 18px; }
    .title { margin: 0; }
    .facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 1px; background: var(--border); border: 1px solid var(--border); border-radius: 14px; overflow: hidden; margin: 12px 0 0; width: 100%; }
    .facts div { background: var(--surface); padding: 18px 20px; }
    .facts dt { font-family: var(--font-mono); font-size: 12px; color: var(--muted); text-transform: uppercase; }
    .facts dd { margin: 4px 0 0; font-weight: 600; display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
    .badge { font-family: var(--font-mono); font-size: 12px; font-weight: 400; padding: 2px 8px; border-radius: 999px; background: rgb(182 243 92 / 0.12); color: var(--accent); }
    .impact { display: flex; flex-direction: column; gap: 12px; padding-block: 8px 16px; }
    .impact .eyebrow { margin: 0; }
    .results { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; }
    .result { border: 1px solid var(--border); border-left: 3px solid var(--accent); background: var(--surface); border-radius: 12px; padding: 18px 20px; }
    .result p { margin: 0; }
    .stat { font-family: var(--font-display); font-weight: 700; font-size: 30px; line-height: 1.15; }
    .stakes { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 16px; padding-block: 8px 8px; }
    .stake { border: 1px solid var(--border); background: var(--surface); border-radius: 14px; padding: 20px 22px; border-top: 3px solid var(--c); }
    .stake--business { --c: var(--accent-2); }
    .stake--tech { --c: var(--accent); }
    .stake .eyebrow { margin: 0 0 10px; color: var(--c); }
    .stake ul { margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 8px; color: var(--text-soft); }
    .steps { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 14px; color: var(--text-soft); }
    .steps li { display: flex; gap: 14px; align-items: baseline; padding-bottom: 14px; border-bottom: 1px solid var(--border); }
    .steps li:last-child { border-bottom: 0; }
    .step__n { flex: 0 0 auto; }
  `,
})
export class MissionDetail {
  /** Paramètre :slug de l'URL (withComponentInputBinding) */
  readonly slug = input.required<string>();

  private readonly content = inject(ContentService);
  private readonly seo = inject(SeoService);
  private readonly i18n = inject(I18n);
  protected readonly t = computed(() => COPY[this.i18n.lang()]);
  protected readonly month = (v?: string | null) => formatMonth(v, this.i18n.lang());
  protected readonly duration = (s: string, e?: string | null) => formatDuration(s, e, this.i18n.lang());

  protected readonly mission = computed(() => this.content.mission(this.slug()));
  protected readonly lang = this.i18n.lang;
  protected readonly highlights = computed(() => MISSION_HIGHLIGHTS[this.slug()] ?? null);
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
