import { Component, DestroyRef, ElementRef, afterNextRender, computed, inject, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService, formatDay, formatMonth } from '../content/content.service';
import { SKILL_AREAS_EN, SKILL_AREAS_FR } from '../content/skills';
import { I18n, LocalizePipe } from '../i18n/i18n';
import { SeoService } from '../shared/seo.service';
import { themesOf } from '../content/themes';
import { TagList } from '../shared/tag-list';

const COPY = {
  fr: {
    title: ['Mounir Guizani.', 'Consultant senior Java & AWS.', 'Vos systèmes critiques entre de bonnes mains.'],
    lead: "Depuis dix ans, je conçois, modernise et fais tourner les applications dont les banques et les assureurs ne peuvent pas se passer : des millions d'opérations par jour, aucune place pour l'à-peu-près. J'interviens de bout en bout, de l'architecture au back-end Java, du front Angular au cloud AWS, et je livre des systèmes fiables, mesurés et faciles à faire évoluer.",
    proof: [
      { value: '10 ans', label: 'banque, refinancement, assurance' },
      { value: '~4 M / jour', label: 'créances traitées (Société Générale)' },
      { value: '6 M', label: 'clients LCL sur les canaux digitaux' },
    ],
    seeMissions: 'Voir mes missions',
    contact: 'Me contacter',
    pickArea: 'Choisir une rubrique',
    hint: 'Cliquez sur une rubrique pour voir le détail',
    statsLabel: 'En chiffres',
    years: "Années d'expérience",
    missions: 'Missions',
    sectors: "Secteurs d'activité",
    techs: 'Technos utilisées en mission',
    careerTitle: 'Mon parcours, commit par commit',
    at: 'chez',
    readMore: 'Lire la fiche →',
    latest: 'Derniers articles',
    cta: 'On construit quelque chose ensemble',
    seeProjects: 'Voir les projets',
    seo: 'Consultant senior Java · Angular · AWS : dix ans de systèmes à forte volumétrie dans la banque et l’assurance. Missions, projets et articles.',
  },
  en: {
    title: ['Mounir Guizani.', 'Senior Java & AWS consultant.', 'Your critical systems in safe hands.'],
    lead: 'For ten years I have designed, modernised and run the applications that banks and insurers cannot do without: millions of operations a day and no room for guesswork. I work end to end, from architecture to the Java back-end, from the Angular front-end to the AWS cloud, and I deliver systems that are reliable, measured and easy to evolve.',
    proof: [
      { value: '10 years', label: 'banking, refinancing, insurance' },
      { value: '~4M / day', label: 'receivables processed (Société Générale)' },
      { value: '6M', label: 'LCL customers on digital channels' },
    ],
    seeMissions: 'See my missions',
    contact: 'Contact me',
    pickArea: 'Pick an area',
    hint: 'Click an area to see the details',
    statsLabel: 'In numbers',
    years: 'Years of experience',
    missions: 'Missions',
    sectors: 'Industries',
    techs: 'Technologies used on missions',
    careerTitle: 'My career, commit by commit',
    at: 'at',
    readMore: 'Read more →',
    latest: 'Latest articles',
    cta: "Let's build something together",
    seeProjects: 'See the projects',
    seo: 'Senior Java · Angular · AWS consultant: ten years of high-volume systems in banking and insurance. Missions, projects and articles.',
  },
};

@Component({
  selector: 'app-home',
  imports: [RouterLink, TagList, LocalizePipe],
  template: `
    <!-- HERO -->
    <section class="container hero">
      <div class="hero__text">
        <p class="mono accent">$ whoami<span class="cursor">_</span></p>
        <h1 class="display">
          {{ t().title[0] }}<br />
          <span class="muted">{{ t().title[1] }}</span><br />
          {{ t().title[2] }}
        </h1>
        <p class="lead">{{ t().lead }}</p>
        <ul class="proof" role="list">
          @for (p of t().proof; track p.value) {
            <li><strong>{{ p.value }}</strong><span>{{ p.label }}</span></li>
          }
        </ul>
        <div class="actions">
          <a [routerLink]="'/missions' | l" class="btn btn--primary">{{ t().seeMissions }}</a>
          <a [routerLink]="'/contact' | l" class="btn">{{ t().contact }}</a>
        </div>
      </div>

      <div class="skills">
        <div class="graph-box" #graphBox>
        <div class="graph" [class.graph--small]="graphScale() < 0.8" [style.transform]="'scale(' + graphScale() + ')'">
          @for (link of links; track $index) {
            <span class="graph__link" aria-hidden="true" [class.graph__link--active]="link.area === active().id"
                  [style.left.px]="link.x" [style.top.px]="link.y" [style.width.px]="link.w" [style.height.px]="link.h"></span>
          }
          <span class="graph__packet graph__packet--h" aria-hidden="true" style="left: 142px; top: 303px"></span>
          <span class="graph__packet graph__packet--h graph__packet--alt" aria-hidden="true" style="left: 362px; top: 303px"></span>
          <span class="graph__packet graph__packet--v graph__packet--alt" aria-hidden="true" style="left: 237px; top: 148px"></span>
          <span class="graph__packet graph__packet--v" aria-hidden="true" style="left: 317px; top: 350px"></span>

          <div class="graph__center">
            <strong>Mounir</strong>
            <span class="mono">status: Running</span>
          </div>
          @for (node of nodes(); track node.area.id) {
            <button type="button" class="graph__node" [class.graph__node--active]="node.area.id === active().id"
                    [attr.aria-pressed]="node.area.id === active().id" aria-controls="skill-panel"
                    [style.left.px]="node.x" [style.top.px]="node.y" [style.width.px]="node.w"
                    (click)="select(node.area.id)">
              <strong>{{ node.area.label }}</strong>
              <span class="mono">{{ node.area.kind }}</span>
            </button>
          }
        </div>
        </div>

        <div class="skills__tabs" role="group" [attr.aria-label]="t().pickArea">
          @for (area of areas(); track area.id) {
            <button type="button" class="chip" [class.chip--active]="area.id === active().id"
                    [attr.aria-pressed]="area.id === active().id" (click)="select(area.id)">{{ area.label }}</button>
          }
        </div>

        <div id="skill-panel" class="panel" aria-live="polite">
          <p class="mono small panel__cmd">$ mounir describe {{ active().id }}</p>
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
          <p class="mono small muted panel__hint">↑ {{ t().hint }}</p>
        </div>
      </div>
    </section>

    <!-- CHIFFRES (calculés à partir du vrai contenu) -->
    <section class="strip" [attr.aria-label]="t().statsLabel">
      <div class="container strip__grid">
        <div><p class="eyebrow">{{ t().years }}</p><p class="stat accent">{{ content.yearsOfExperience() }}+</p></div>
        <div><p class="eyebrow">{{ t().missions }}</p><p class="stat">{{ content.missions.length }}</p></div>
        <div><p class="eyebrow">{{ t().sectors }}</p><p class="stat">{{ content.sectorCount() }}</p></div>
        <div><p class="eyebrow">{{ t().techs }}</p><p class="stat">{{ content.missionTags().length }}</p></div>
      </div>
    </section>

    <!-- PARCOURS EN GIT LOG -->
    <section class="container section">
      <p class="mono accent">$ git log --career</p>
      <h2 class="h2">{{ t().careerTitle }}</h2>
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
              {{ m.role }} {{ t().at }} {{ m.client }}
            </p>
            <p class="soft">{{ m.summary }}</p>
            <app-tag-list [tags]="m.stack ?? []" />
            <a [routerLink]="('/missions/' + m.slug) | l" class="link">{{ t().readMore }}</a>
          </li>
        }
      </ol>
    </section>

    <!-- DERNIERS ARTICLES -->
    @if (content.articles.length) {
      <section class="container section">
        <h2 class="h2">{{ t().latest }}</h2>
        <div class="cards">
          @for (a of content.articles.slice(0, 3); track a.slug) {
            <a class="card" [routerLink]="('/articles/' + a.slug) | l">
              <p class="eyebrow accent">{{ themeLabel(a) }} · {{ a.readingTime }} min</p>
              <h3 class="h3">{{ a.title }}</h3>
              <p class="soft">{{ a.excerpt }}</p>
            </a>
          }
        </div>
      </section>
    }

    <!-- CONTACT -->
    <section class="container section cta">
      <h2 class="display">{{ t().cta }}<span class="accent">?</span></h2>
      <div class="actions">
        <a [routerLink]="'/contact' | l" class="btn btn--primary">{{ t().contact }}</a>
        <a [routerLink]="'/projets' | l" class="btn">{{ t().seeProjects }}</a>
      </div>
    </section>
  `,
  styles: `
    .hero { display: flex; flex-wrap: wrap; align-items: center; gap: 56px; padding-block: 96px 72px; }
    .hero__text { flex: 1 1 460px; min-width: 0; display: flex; flex-direction: column; gap: 22px; }
    .actions { display: flex; flex-wrap: wrap; gap: 12px; }
    .hero .display { text-wrap: balance; }
    .hero .lead { text-align: left; -webkit-hyphens: manual; hyphens: manual; text-wrap: pretty; }
    .proof { list-style: none; margin: 4px 0 6px; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
    .proof li { display: flex; flex-direction: column; gap: 4px; padding: 12px 14px; border: 1px solid var(--border); border-left: 3px solid var(--accent); border-radius: 10px; background: rgb(255 255 255 / 0.02); text-align: left; -webkit-hyphens: manual; hyphens: manual; }
    .proof strong { font-family: var(--font-display); font-size: 22px; color: var(--text); white-space: nowrap; }
    .proof span { font-size: 13px; line-height: 1.35; color: var(--muted); }
    .cursor { animation: blink 1s steps(1) infinite; }

    .skills { width: 560px; max-width: 100%; flex-shrink: 0; display: flex; flex-direction: column; gap: 16px; }
    /* La boîte garde les proportions du graphe ; le graphe est mis à l'échelle pour tenir sur téléphone. */
    .graph-box { position: relative; width: 100%; aspect-ratio: 560 / 596; overflow: hidden; }
    .graph { position: absolute; top: 0; left: 0; width: 560px; height: 596px; transform-origin: 0 0; }
    .graph--small .graph__node strong { font-size: 20px; }
    .graph--small .graph__node span { display: none; }
    .graph--small .graph__center strong { font-size: 26px; }
    .graph--small .graph__center span { font-size: 15px; }
    .graph__link { position: absolute; background: var(--border-strong); transition: background 0.2s; }
    .graph__link--active { background: var(--accent); }
    .graph__center { position: absolute; left: 200px; top: 266px; width: 160px; height: 80px; border-radius: 14px; background: var(--accent); color: var(--bg); display: flex; flex-direction: column; align-items: center; justify-content: center; animation: ring 2.4s ease-out infinite; }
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
    .panel { border-color: rgb(182 243 92 / 0.35); }
    .panel__cmd { margin: 0; color: var(--accent); font-weight: 500; }
    .panel__summary { margin: 0; color: var(--text); }
    .panel__group { display: flex; flex-direction: column; gap: 6px; }
    .panel__group .eyebrow { margin: 0; }
    .panel__hint { margin: 0; }
    .panel__items { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 6px; }
    .panel__items li { font-size: 12px; padding: 4px 10px; border-radius: 999px; border: 1px solid var(--border-strong); color: var(--text); animation: pop 0.25s ease-out both; }
    .graph__packet { position: absolute; width: 7px; height: 7px; border-radius: 50%; background: var(--accent); }
    .graph__packet--alt { background: var(--accent-2); }
    .graph__packet--h { animation: packet-h 2.6s linear infinite; }
    .graph__packet--v { animation: packet-v 3.2s linear infinite; }
    @media (max-width: 640px) { .hero { padding-block: 40px 48px; gap: 32px; } .hero .lead { font-size: 17px; line-height: 1.6; } .proof { grid-template-columns: 1fr; gap: 8px; } .proof li { flex-direction: row; align-items: baseline; gap: 12px; padding: 10px 14px; } .proof strong { font-size: 19px; min-width: 112px; } }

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
  private readonly graphBox = viewChild<ElementRef<HTMLElement>>('graphBox');
  /** Échelle du graphe de compétences : 1 sur ordinateur, réduite pour tenir sur téléphone. */
  protected readonly graphScale = signal(1);
  private readonly i18n = inject(I18n);
  protected readonly t = computed(() => COPY[this.i18n.lang()]);
  protected readonly month = (v?: string | null) => formatMonth(v, this.i18n.lang());
  protected readonly day = (v: string) => formatDay(v, this.i18n.lang());
  protected readonly themeLabel = (a: { tags?: string[] }) =>
    themesOf(a).map((t) => t.label[this.i18n.lang()]).slice(0, 2).join(' · ') || 'Article';

  protected readonly areas = computed(() => (this.i18n.lang() === 'en' ? SKILL_AREAS_EN : SKILL_AREAS_FR));
  private readonly selected = signal(SKILL_AREAS_FR[0].id);
  protected readonly active = computed(() => this.areas().find((a) => a.id === this.selected()) ?? this.areas()[0]);

  private static readonly layout = [
    { id: 'java', x: 20, y: 116, w: 150 },
    { id: 'front', x: 390, y: 116, w: 150 },
    { id: 'devops', x: 0, y: 278, w: 140 },
    { id: 'data', x: 420, y: 278, w: 140 },
    { id: 'cloud', x: 20, y: 440, w: 150 },
    { id: 'agile', x: 390, y: 440, w: 150 },
    { id: 'iac', x: 205, y: 532, w: 150 },
    { id: 'craft', x: 205, y: 20, w: 150 },
  ];

  protected readonly nodes = computed(() =>
    Home.layout.map((n) => ({ ...n, area: this.areas().find((a) => a.id === n.id)! })),
  );

  protected readonly links = [
    { area: 'devops', x: 140, y: 306, w: 60, h: 1 },
    { area: 'data', x: 360, y: 306, w: 60, h: 1 },
    { area: 'java', x: 240, y: 144, w: 1, h: 122 },
    { area: 'java', x: 170, y: 144, w: 70, h: 1 },
    { area: 'front', x: 320, y: 144, w: 1, h: 122 },
    { area: 'front', x: 320, y: 144, w: 70, h: 1 },
    { area: 'cloud', x: 240, y: 346, w: 1, h: 122 },
    { area: 'cloud', x: 170, y: 468, w: 70, h: 1 },
    { area: 'agile', x: 320, y: 346, w: 1, h: 122 },
    { area: 'agile', x: 320, y: 468, w: 70, h: 1 },
    { area: 'iac', x: 280, y: 346, w: 1, h: 186 },
    { area: 'craft', x: 280, y: 76, w: 1, h: 190 },
  ];

  protected select(id: string): void {
    this.selected.set(id);
  }

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const box = this.graphBox()?.nativeElement;
      if (!box || typeof ResizeObserver === 'undefined') return;
      const update = () => this.graphScale.set(Math.min(1, box.clientWidth / 560));
      const observer = new ResizeObserver(update);
      observer.observe(box);
      update();
      destroyRef.onDestroy(() => observer.disconnect());
    });
    inject(SeoService).set('', this.t().seo);
  }
}
