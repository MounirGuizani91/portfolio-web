import { Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService, formatMonth } from '../content/content.service';
import { Mission } from '../content/models';
import { I18n, LocalizePipe } from '../i18n/i18n';
import { PROJECT_KIND_LABEL, projectKind } from '../content/highlights';
import { ArchitectureDiagram, DIAGRAMS } from '../shared/architecture-diagram';
import { SeoService } from '../shared/seo.service';
import { TagList } from '../shared/tag-list';
import { NotFound } from './not-found';

const COPY = {
  fr: { projects: 'projets', code: 'Code sur GitHub', demo: 'Démo', related: 'Lié à mes missions' },
  en: { projects: 'projects', code: 'Code on GitHub', demo: 'Demo', related: 'Related missions' },
};

@Component({
  selector: 'app-project-detail',
  imports: [RouterLink, TagList, NotFound, ArchitectureDiagram, LocalizePipe],
  template: `
    @if (project(); as p) {
      <section class="container page-head">
        <p class="mono muted small"><a [routerLink]="'/projets' | l" class="muted">{{ t().projects }}</a> / <span class="accent">{{ p.slug }}</span></p>
        <span class="kind mono" [class.kind--academic]="kind() === 'academic'" [class.kind--internship]="kind() === 'internship'">{{ kindLabel() }}</span>
        <h1 class="display">{{ p.title }}</h1>
        <p class="lead">{{ p.summary }}</p>
        <app-tag-list [tags]="p.stack ?? []" />
        <div class="actions">
          @if (p.repoUrl) { <a [href]="p.repoUrl" class="btn btn--primary" rel="noopener" target="_blank">{{ t().code }}</a> }
          @if (p.demoUrl) { <a [href]="p.demoUrl" class="btn" rel="noopener" target="_blank">{{ t().demo }}</a> }
        </div>
      </section>
      @if (diagram()) {
        <section class="container diagram">
          <app-architecture-diagram [slug]="p.slug" />
        </section>
      }
      <section class="container two-cols">
        <div class="main-col">
          @if (p.content) { <p class="soft big pre">{{ p.content }}</p> }
          <p class="muted small">{{ month(p.date) }}</p>
        </div>
        @if (missions().length) {
          <aside class="side-col">
            <div class="card">
              <p class="eyebrow accent">{{ t().related }}</p>
              @for (m of missions(); track m.slug) {
                <a [routerLink]="('/missions/' + m.slug) | l" class="strong plain">{{ m.client }} →</a>
              }
            </div>
          </aside>
        }
      </section>
    } @else {
      <app-not-found />
    }
  `,
  styles: `
    .actions { display: flex; flex-wrap: wrap; gap: 12px; }
    .pre { white-space: pre-line; }
    .kind { font-size: 12px; padding: 3px 10px; border-radius: 999px; color: var(--accent); border: 1px solid rgb(182 243 92 / 0.45); }
    .kind--academic { color: var(--accent-2); border-color: rgb(92 200 243 / 0.45); }
    .kind--internship { color: #f5b86b; border-color: rgb(245 184 107 / 0.45); }
    .diagram { padding-block: 16px 8px; }
  `,
})
export class ProjectDetail {
  readonly slug = input.required<string>();

  private readonly content = inject(ContentService);
  private readonly seo = inject(SeoService);
  private readonly i18n = inject(I18n);
  protected readonly t = computed(() => COPY[this.i18n.lang()]);
  protected readonly month = (v?: string | null) => formatMonth(v, this.i18n.lang());

  protected readonly project = computed(() => this.content.project(this.slug()));
  protected readonly kind = computed(() => projectKind(this.slug()));
  protected readonly kindLabel = computed(() => PROJECT_KIND_LABEL[this.kind()][this.i18n.lang()]);
  protected readonly diagram = computed(() => this.slug() in DIAGRAMS);
  protected readonly missions = computed(() =>
    (this.project()?.relatedMissions ?? []).map((s) => this.content.mission(s)).filter((m): m is Mission => !!m),
  );

  constructor() {
    effect(() => {
      const p = this.project();
      if (p) {
        this.seo.set(p.title, p.summary);
      }
    });
  }
}
