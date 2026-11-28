import { Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService, formatMonth } from '../content/content.service';
import { Mission } from '../content/models';
import { SeoService } from '../shared/seo.service';
import { TagList } from '../shared/tag-list';
import { NotFound } from './not-found';

@Component({
  selector: 'app-project-detail',
  imports: [RouterLink, TagList, NotFound],
  template: `
    @if (project(); as p) {
      <section class="container page-head">
        <p class="mono muted small"><a routerLink="/projets" class="muted">projets</a> / <span class="accent">{{ p.slug }}</span></p>
        <h1 class="display">{{ p.title }}</h1>
        <p class="lead">{{ p.summary }}</p>
        <app-tag-list [tags]="p.stack ?? []" />
        <div class="actions">
          @if (p.repoUrl) { <a [href]="p.repoUrl" class="btn btn--primary" rel="noopener" target="_blank">Code sur GitHub</a> }
          @if (p.demoUrl) { <a [href]="p.demoUrl" class="btn" rel="noopener" target="_blank">Démo</a> }
        </div>
      </section>
      <section class="container two-cols">
        <div class="main-col">
          @if (p.content) { <p class="soft big pre">{{ p.content }}</p> }
          <p class="muted small">{{ month(p.date) }}</p>
        </div>
        @if (missions().length) {
          <aside class="side-col">
            <div class="card">
              <p class="eyebrow accent">Lié à mes missions</p>
              @for (m of missions(); track m.slug) {
                <a [routerLink]="['/missions', m.slug]" class="strong plain">{{ m.client }} →</a>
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
  `,
})
export class ProjectDetail {
  readonly slug = input.required<string>();

  private readonly content = inject(ContentService);
  private readonly seo = inject(SeoService);
  protected readonly month = formatMonth;

  protected readonly project = computed(() => this.content.project(this.slug()));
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
