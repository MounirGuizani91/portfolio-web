import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService, formatDuration, formatMonth } from '../content/content.service';
import { I18n, LocalizePipe } from '../i18n/i18n';
import { MISSION_HIGHLIGHTS } from '../content/highlights';
import { SeoService } from '../shared/seo.service';
import { ClientBadge } from '../shared/client-badge';
import { TagList } from '../shared/tag-list';

const COPY = {
  fr: {
    lead: 'Dix ans de missions dans la banque, le refinancement et l’assurance. Pour chacune : le contexte, mon rôle, ce que j’ai livré et la stack. Filtrez par techno pour voir où je l’ai utilisée en vrai.',
    filter: 'Filtrer par techno',
    all: 'toutes',
    count: (n: number) => `${n} mission${n > 1 ? 's' : ''}`,
    with: 'avec',
    ongoing: 'En cours',
    business: 'Enjeu métier',
    tech: 'Défi technique',
    readMore: 'Lire la fiche →',
    empty: 'Aucune mission pour cette techno.',
    more: (n: number) => `+${n}`,
    moreTags: (n: number) => `+ ${n} technos`,
    less: 'moins',
    seo: 'Mes missions : contexte, rôle, stack technique et résultats.',
  },
  en: {
    lead: 'Ten years of missions in banking, refinancing and insurance. For each one: the context, my role, what I delivered and the stack. Filter by technology to see where I actually used it.',
    filter: 'Filter by technology',
    all: 'all',
    count: (n: number) => `${n} mission${n > 1 ? 's' : ''}`,
    with: 'with',
    ongoing: 'Ongoing',
    business: 'Business stakes',
    tech: 'Technical challenge',
    readMore: 'Read more →',
    empty: 'No mission with this technology.',
    more: (n: number) => `+${n}`,
    moreTags: (n: number) => `+ ${n} more`,
    less: 'less',
    seo: 'My missions: context, role, tech stack and results.',
  },
};

const VISIBLE_TAGS = 6;

@Component({
  selector: 'app-missions',
  imports: [RouterLink, TagList, LocalizePipe, ClientBadge],
  template: `
    <section class="container page-head">
      <p class="mono accent">$ ls ~/missions</p>
      <h1 class="display">Missions</h1>
      <p class="lead">{{ t().lead }}</p>
    </section>

    <section class="container" [attr.aria-label]="t().filter">
      <div class="chips">
        @for (tag of shownTags(); track tag) {
          <button type="button" class="chip" [class.chip--active]="selected() === tag"
                  [attr.aria-pressed]="selected() === tag" (click)="selected.set(tag)">{{ tag === ALL ? t().all : tag }}</button>
        }
        @if (tags().length > topTags + 1) {
          <button type="button" class="chip chip--more mono" (click)="allTags.set(!allTags())" [attr.aria-expanded]="allTags()">
            {{ allTags() ? t().less : t().moreTags(tags().length - topTags - 1) }}
          </button>
        }
      </div>
      <p class="mono muted small" aria-live="polite">
        {{ t().count(filtered().length) }}
        @if (selected() !== ALL) { {{ t().with }} {{ selected() }} }
      </p>
    </section>

    <section class="container">
      <ol class="timeline">
        @for (m of filtered(); track m.slug) {
          <li class="timeline__item">
            <span class="timeline__dot" [class.timeline__dot--live]="!m.endDate" aria-hidden="true"></span>
            <article class="mission">
              <header class="mission__head">
                <div class="mission__when mono small">
                  <span>{{ month(m.startDate) }} – {{ month(m.endDate) }}</span>
                  <span class="mission__duration">{{ duration(m.startDate, m.endDate) }}</span>
                  @if (!m.endDate) { <span class="badge">● {{ t().ongoing }}</span> }
                </div>
                <div class="mission__who">
                  <app-client-badge [slug]="m.slug" [client]="m.client" [ongoing]="!m.endDate" />
                  <div>
                    <h2 class="h3 mission__client">{{ m.client }}</h2>
                    <p class="mission__role"><span class="strong">{{ m.role }}</span>@if (m.sector) { <span class="muted"> · {{ m.sector }}</span> }</p>
                  </div>
                </div>
              </header>

              <div class="mission__body">
                <div class="mission__text">
                  <p class="soft">{{ m.summary }}</p>
                  @if (highlight(m.slug); as h) {
                    <p class="mission__stake small"><span class="mono">💼 {{ t().business }}</span> {{ h.business[lang()][0] }}</p>
                    <p class="mission__stake mission__stake--tech small"><span class="mono">⚙️ {{ t().tech }}</span> {{ h.tech[lang()][0] }}</p>
                  }
                </div>
                @if (m.results?.length) {
                  <div class="mission__results">
                    @for (r of m.results!.slice(0, 2); track $index) {
                      <div class="result">
                        <span class="result__value accent">{{ r.value }}</span>
                        <span class="result__label small soft">{{ r.label }}</span>
                      </div>
                    }
                  </div>
                }
              </div>

              <footer class="mission__foot">
                <app-tag-list [tags]="(m.stack ?? []).slice(0, visible)" />
                @if ((m.stack?.length ?? 0) > visible) {
                  <span class="mono small muted">{{ t().more(m.stack!.length - visible) }}</span>
                }
                <a class="link mission__link" [routerLink]="('/missions/' + m.slug) | l">{{ t().readMore }}</a>
              </footer>
            </article>
          </li>
        } @empty {
          <li class="muted">{{ t().empty }}</li>
        }
      </ol>
    </section>
  `,
  styles: `
    .chip--more { border-style: dashed; }
    .timeline { list-style: none; margin: 24px 0 0; padding: 0 0 0 28px; border-left: 1px solid var(--border-strong); display: flex; flex-direction: column; gap: 28px; }
    .timeline__item { position: relative; }
    .timeline__dot { position: absolute; left: -35px; top: 26px; width: 13px; height: 13px; border-radius: 50%; background: var(--accent-2); border: 3px solid var(--bg); }
    .timeline__dot--live { background: var(--accent); box-shadow: 0 0 0 4px rgb(182 243 92 / 0.2); }
    .mission { border: 1px solid var(--border); background: var(--surface); border-radius: 14px; padding: 22px 24px; display: flex; flex-direction: column; gap: 14px; transition: border-color 0.2s; }
    .mission:hover { border-color: var(--border-strong); }
    .mission__head { display: flex; flex-direction: column; gap: 6px; }
    .mission__when { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 14px; color: var(--muted); }
    .mission__duration { padding: 2px 8px; border-radius: 999px; border: 1px solid var(--border-strong); color: var(--text-soft); }
    .badge { padding: 2px 8px; border-radius: 999px; background: rgb(182 243 92 / 0.12); color: var(--accent); }
    .mission__who { display: flex; align-items: center; gap: 14px; }
    .mission__client { margin: 0; font-size: 24px; }
    .mission__role { margin: 0; }
    .mission__body { display: flex; flex-wrap: wrap; gap: 16px 32px; align-items: flex-start; }
    .mission__text { flex: 999 1 380px; display: flex; flex-direction: column; gap: 10px; }
    .mission__text p { margin: 0; }
    .mission__stake { color: var(--text-soft); padding-left: 12px; border-left: 2px solid var(--accent-2); }
    .mission__stake--tech { border-left-color: var(--accent); }
    .mission__stake .mono { display: block; font-size: 11px; color: var(--muted); text-transform: uppercase; letter-spacing: 0.04em; margin-bottom: 2px; }
    .mission__results { flex: 1 1 220px; display: flex; flex-direction: column; gap: 10px; border-left: 2px solid var(--accent); padding-left: 14px; }
    .result { display: flex; flex-direction: column; }
    .result__value { font-family: var(--font-display); font-weight: 700; font-size: 22px; line-height: 1.1; }
    .mission__foot { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 16px; }
    .mission__link { margin-left: auto; }
  `,
})
export class Missions {
  protected readonly ALL = '__all__';
  protected readonly visible = VISIBLE_TAGS;
  private readonly content = inject(ContentService);
  private readonly i18n = inject(I18n);

  protected readonly t = computed(() => COPY[this.i18n.lang()]);
  protected readonly month = (v?: string | null) => formatMonth(v, this.i18n.lang());
  protected readonly duration = (s: string, e?: string | null) => formatDuration(s, e, this.i18n.lang());
  protected readonly lang = this.i18n.lang;
  protected readonly highlight = (slug: string) => MISSION_HIGHLIGHTS[slug] ?? null;
  protected readonly tags = computed(() => [this.ALL, ...this.content.missionTags()]);
  protected readonly selected = signal(this.ALL);
  protected readonly topTags = 12;
  protected readonly allTags = signal(false);
  /** Les technos les plus fréquentes d'abord ; la techno sélectionnée reste toujours visible */
  protected readonly shownTags = computed(() => {
    const all = this.tags();
    if (this.allTags()) {
      return all;
    }
    const top = all.slice(0, this.topTags + 1);
    return top.includes(this.selected()) ? top : [...top, this.selected()];
  });
  protected readonly filtered = computed(() => {
    const tag = this.selected();
    const missions = this.content.missions;
    return tag === this.ALL ? missions : missions.filter((m) => m.stack?.includes(tag));
  });

  constructor() {
    inject(SeoService).set('Missions', this.t().seo);
  }
}
