import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService, formatDay, formatMonth } from '../content/content.service';
import { SKILL_AREAS, SkillArea } from '../content/skills';
import { SeoService } from '../shared/seo.service';
import { TagList } from '../shared/tag-list';

@Component({
  selector: 'app-home',
  imports: [RouterLink, TagList],
  template: `
    <!-- HERO -->
    <section class="container hero">
      <div class="hero__text">
        <p class="mono accent">$ whoami<span class="cursor">_</span></p>
        <h1 class="display">
          Mounir Guizani.<br />
          <span class="muted">Je construis des applis</span><br />
          qui tiennent en prod.
        </h1>
        <p class="lead">
          Ingénieur Full Stack senior, spécialiste du back-end Java. Dix ans à concevoir et moderniser
          des systèmes à forte volumétrie dans la banque, le refinancement, la titrisation et l'assurance.
          Microservices, Angular et serverless AWS, avec une culture de l'infra as code et de la livraison continue.
        </p>
        <div class="actions">
          <a routerLink="/missions" class="btn btn--primary">Voir mes missions</a>
          <a routerLink="/contact" class="btn">Me contacter</a>
        </div>
      </div>

      <div class="skills">
        <div class="graph">
          @for (link of links; track $index) {
            <span class="graph__link" aria-hidden="true" [class.graph__link--active]="link.area === active().id"
                  [style.left.px]="link.x" [style.top.px]="link.y" [style.width.px]="link.w" [style.height.px]="link.h"></span>
          }
          <span class="graph__packet graph__packet--h" aria-hidden="true" style="left: 142px; top: 207px"></span>
          <span class="graph__packet graph__packet--h graph__packet--alt" aria-hidden="true" style="left: 362px; top: 207px"></span>
          <span class="graph__packet graph__packet--v graph__packet--alt" aria-hidden="true" style="left: 237px; top: 52px"></span>
          <span class="graph__packet graph__packet--v" aria-hidden="true" style="left: 317px; top: 254px"></span>

          <div class="graph__center">
            <strong>Mounir</strong>
            <span class="mono">status: Running</span>
          </div>
          @for (node of nodes; track node.area.id) {
            <button type="button" class="graph__node" [class.graph__node--active]="node.area.id === active().id"
                    [attr.aria-pressed]="node.area.id === active().id" aria-controls="skill-panel"
                    [style.left.px]="node.x" [style.top.px]="node.y" [style.width.px]="node.w"
                    (click)="select(node.area.id)">
              <strong>{{ node.area.label }}</strong>
              <span class="mono">{{ node.area.kind }}</span>
            </button>
          }
        </div>

        <div class="skills__tabs" role="group" aria-label="Choisir une rubrique">
          @for (area of areas; track area.id) {
            <button type="button" class="chip" [class.chip--active]="area.id === active().id"
                    [attr.aria-pressed]="area.id === active().id" (click)="select(area.id)">{{ area.label }}</button>
          }
        </div>

        <div id="skill-panel" class="panel" aria-live="polite">
          <p class="mono small panel__cmd"><span class="accent">$</span> mounir describe {{ active().id }}</p>
          <p class="panel__summary">{{ active().summary }}</p>
          @for (group of active().groups; track group.name) {
            <div class="panel__group">
              <p class="eyebrow">{{ group.name }}</p>
              <ul class="panel__items">
                @for (item of group.items; track item) {
                  <li class="mono">{{ item }}</li>
                }
              </ul>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- CHIFFRES (calculés à partir du vrai contenu) -->
    <section class="strip" aria-label="En chiffres">
      <div class="container strip__grid">
        <div><p class="eyebrow">Missions</p><p class="stat accent">{{ content.missions.length }}</p></div>
        <div><p class="eyebrow">Projets</p><p class="stat">{{ content.projects.length }}</p></div>
        <div><p class="eyebrow">Articles</p><p class="stat">{{ content.articles.length }}</p></div>
        <div><p class="eyebrow">Technos utilisées en mission</p><p class="stat">{{ content.missionTags().length }}</p></div>
      </div>
    </section>

    <!-- PARCOURS EN GIT LOG -->
    <section class="container section">
      <p class="mono accent">$ git log --career</p>
      <h2 class="h2">Mon parcours, commit par commit</h2>
      <ol class="gitlog">
        @for (m of content.missions; track m.slug; let first = $first; let last = $last) {
          <li class="gitlog__item">
            <span class="gitlog__dot" [class.gitlog__dot--head]="first" aria-hidden="true"></span>
            <p class="mono muted small">
              {{ m.slug.slice(0, 7) }} · {{ month(m.startDate) }} – {{ month(m.endDate) }}
              @if (first) { · HEAD -&gt; main }
            </p>
            <p class="gitlog__msg mono">
              <span class="accent">{{ first ? 'release:' : last ? 'init:' : 'feat:' }}</span>
              {{ m.role }} chez {{ m.client }}
            </p>
            <p class="soft">{{ m.summary }}</p>
            <app-tag-list [tags]="m.stack ?? []" />
            <a [routerLink]="['/missions', m.slug]" class="link">Lire la fiche →</a>
          </li>
        }
      </ol>
    </section>

    <!-- DERNIERS ARTICLES -->
    @if (content.articles.length) {
      <section class="container section">
        <h2 class="h2">Derniers articles</h2>
        <div class="cards">
          @for (a of content.articles.slice(0, 3); track a.slug) {
            <a class="card" [routerLink]="['/articles', a.slug]">
              <p class="eyebrow accent">{{ day(a.publishedAt) }} · {{ a.readingTime }} min</p>
              <h3 class="h3">{{ a.title }}</h3>
              <p class="soft">{{ a.excerpt }}</p>
            </a>
          }
        </div>
      </section>
    }

    <!-- CONTACT -->
    <section class="container section cta">
      <h2 class="display">On construit quelque chose ensemble<span class="accent">?</span></h2>
      <div class="actions">
        <a routerLink="/contact" class="btn btn--primary">Me contacter</a>
        <a routerLink="/projets" class="btn">Voir les projets</a>
      </div>
    </section>
  `,
  styles: `
    .hero { display: flex; flex-wrap: wrap; align-items: center; gap: 56px; padding-block: 96px 72px; }
    .hero__text { flex: 1 1 460px; min-width: 0; display: flex; flex-direction: column; gap: 22px; }
    .actions { display: flex; flex-wrap: wrap; gap: 12px; }
    .cursor { animation: blink 1s steps(1) infinite; }

    .skills { width: 560px; max-width: 100%; flex-shrink: 0; display: flex; flex-direction: column; gap: 16px; }
    .graph { position: relative; width: 560px; height: 420px; max-width: 100%; }
    .graph__link { position: absolute; background: var(--border-strong); transition: background 0.2s; }
    .graph__link--active { background: var(--accent); }
    .graph__center { position: absolute; left: 200px; top: 170px; width: 160px; height: 80px; border-radius: 14px; background: var(--accent); color: var(--bg); display: flex; flex-direction: column; align-items: center; justify-content: center; animation: ring 2.4s ease-out infinite; }
    .graph__center strong { font-family: var(--font-display); font-size: 20px; }
    .graph__center span { font-size: 12px; }
    .graph__node { position: absolute; height: 56px; box-sizing: border-box; border: 1px solid var(--border-strong); background: var(--surface); color: var(--text); border-radius: 10px; display: flex; flex-direction: column; justify-content: center; align-items: flex-start; padding: 0 14px; font: inherit; text-align: left; cursor: pointer; transition: border-color 0.2s, transform 0.2s, box-shadow 0.2s; }
    .graph__node:hover { border-color: var(--accent); transform: translateY(-2px); }
    .graph__node:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
    .graph__node--active { border-color: var(--accent); box-shadow: 0 0 0 3px rgb(182 243 92 / 0.15); }
    .graph__node strong { font-size: 15px; }
    .graph__node span { font-size: 11px; color: var(--muted); }
    .graph__node--active span { color: var(--accent); }

    .skills__tabs { display: none; flex-wrap: wrap; gap: 8px; }
    .panel { border: 1px solid var(--border-strong); background: var(--surface); border-radius: 12px; padding: 18px 20px; display: flex; flex-direction: column; gap: 12px; min-height: 236px; box-sizing: border-box; }
    .panel__cmd { margin: 0; color: var(--muted); }
    .panel__summary { margin: 0; color: var(--text); }
    .panel__group { display: flex; flex-direction: column; gap: 6px; }
    .panel__group .eyebrow { margin: 0; }
    .panel__items { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 6px; }
    .panel__items li { font-size: 12px; padding: 4px 10px; border-radius: 999px; border: 1px solid var(--border-strong); color: var(--text); animation: pop 0.25s ease-out both; }
    .graph__packet { position: absolute; width: 7px; height: 7px; border-radius: 50%; background: var(--accent); }
    .graph__packet--alt { background: var(--accent-2); }
    .graph__packet--h { animation: packet-h 2.6s linear infinite; }
    .graph__packet--v { animation: packet-v 3.2s linear infinite; }
    @media (max-width: 640px) { .graph { display: none; } .skills__tabs { display: flex; } }

    .strip { border-block: 1px solid var(--border); background: var(--bg-raised); }
    .strip__grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 24px; padding-block: 28px; }
    .stat { font-family: var(--font-display); font-weight: 700; font-size: 34px; margin: 4px 0 0; }

    .gitlog { list-style: none; margin: 32px 0 0; padding: 0; border-left: 1px solid var(--border-strong); }
    .gitlog__item { position: relative; padding: 0 0 40px 36px; display: flex; flex-direction: column; gap: 8px; align-items: flex-start; }
    .gitlog__dot { position: absolute; left: -6px; top: 6px; width: 11px; height: 11px; border-radius: 50%; background: var(--accent-2); }
    .gitlog__dot--head { background: var(--accent); }
    .gitlog__msg { font-size: 20px; margin: 0; }

    .cta { display: flex; flex-direction: column; gap: 28px; }

    @keyframes pop { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
    @keyframes blink { 50% { opacity: 0; } }
    @keyframes ring { 0% { box-shadow: 0 0 0 0 rgb(182 243 92 / 0.45); } 100% { box-shadow: 0 0 0 18px rgb(182 243 92 / 0); } }
    @keyframes packet-h { 0% { transform: translateX(0); opacity: 0; } 15%, 85% { opacity: 1; } 100% { transform: translateX(52px); opacity: 0; } }
    @keyframes packet-v { 0% { transform: translateY(0); opacity: 0; } 15%, 85% { opacity: 1; } 100% { transform: translateY(110px); opacity: 0; } }
    @media (prefers-reduced-motion: reduce) { .cursor, .graph__center, .graph__packet, .panel__items li { animation: none; } }
  `,
})
export class Home {
  protected readonly content = inject(ContentService);
  protected readonly month = formatMonth;
  protected readonly day = formatDay;

  protected readonly areas = SKILL_AREAS;
  private readonly selected = signal(SKILL_AREAS[0].id);
  protected readonly active = computed(() => SKILL_AREAS.find((a) => a.id === this.selected()) ?? SKILL_AREAS[0]);

  private static area(id: string): SkillArea {
    return SKILL_AREAS.find((a) => a.id === id)!;
  }

  protected readonly nodes = [
    { area: Home.area('java'), x: 20, y: 20, w: 150 },
    { area: Home.area('front'), x: 390, y: 20, w: 150 },
    { area: Home.area('devops'), x: 0, y: 182, w: 140 },
    { area: Home.area('data'), x: 420, y: 182, w: 140 },
    { area: Home.area('cloud'), x: 20, y: 344, w: 150 },
    { area: Home.area('agile'), x: 390, y: 344, w: 150 },
  ];

  protected readonly links = [
    { area: 'devops', x: 140, y: 210, w: 60, h: 1 },
    { area: 'data', x: 360, y: 210, w: 60, h: 1 },
    { area: 'java', x: 240, y: 48, w: 1, h: 122 },
    { area: 'java', x: 170, y: 48, w: 70, h: 1 },
    { area: 'front', x: 320, y: 48, w: 1, h: 122 },
    { area: 'front', x: 320, y: 48, w: 70, h: 1 },
    { area: 'cloud', x: 240, y: 250, w: 1, h: 122 },
    { area: 'cloud', x: 170, y: 372, w: 70, h: 1 },
    { area: 'agile', x: 320, y: 250, w: 1, h: 122 },
    { area: 'agile', x: 320, y: 372, w: 70, h: 1 },
  ];

  protected select(id: string): void {
    this.selected.set(id);
  }

  constructor() {
    inject(SeoService).set(
      '',
      'Ingénieur Full Stack senior Java · Angular · AWS : dix ans de systèmes à forte volumétrie dans la banque et l’assurance. Missions, projets et articles.',
    );
  }
}
