import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n, LocalizePipe } from '../i18n/i18n';
import { SeoService } from '../shared/seo.service';

interface Step {
  years: string;
  school: string;
  place: string;
  degree: string;
  story: string;
  kept: string[];
  projects?: { slug: string; label: string }[];
  milestone?: boolean;
}

const COPY = {
  fr: {
    cmd: '$ git log --reverse --education',
    title: 'Parcours',
    lead: "Tout a commencé à 16 ans, devant mes premiers programmes. Depuis, le fil n'a jamais changé : comprendre comment les choses fonctionnent, puis les construire pour qu'elles tiennent.",
    statsLabel: 'Le parcours en chiffres',
    stats: [
      { value: '16 ans', label: 'mes premières lignes de code' },
      { value: '6 ans', label: "d'études supérieures" },
      { value: '2', label: "diplômes : ingénieur et master" },
      { value: '2', label: "stages de fin d'études en entreprise : Orange, IBM" },
    ],
    kept: "Ce que j'en ai gardé",
    projects: 'Projets et stages de cette période',
    next: 'Et ensuite',
    nextText: "Dix ans de missions dans la banque, le refinancement et l'assurance, où l'algorithmique, la rigueur et les systèmes distribués de ces années servent chaque jour.",
    seeMissions: 'Voir mes missions →',
    seeProjects: 'Voir les projets →',
    steps: [
      {
        years: '2010',
        school: 'Baccalauréat, section informatique',
        place: 'Tunisie',
        degree: 'Bac Sciences de l’informatique',
        story:
          "C'est là que tout commence : à 16 ans, j'écris mes premiers programmes et je découvre le plaisir de voir une idée devenir quelque chose qui fonctionne. Le logiciel devient une évidence.",
        kept: ['Les bases de la programmation', "Le goût de construire", 'La logique avant le code'],
      },
      {
        years: '2010 – 2012',
        school: "IPEIT – Institut Préparatoire aux Études d'Ingénieurs de Tunis",
        place: 'Tunis',
        degree: 'Classes préparatoires Mathématiques – Physique (MP)',
        story:
          "Deux années intenses de mathématiques et de physique. On y apprend à raisonner juste, à démontrer plutôt qu'à supposer, et à tenir la distance sous pression. Une rigueur qui se retrouve aujourd'hui dans chaque revue de code.",
        kept: ['Rigueur mathématique', 'Raisonnement et démonstration', 'Capacité de travail'],
      },
      {
        years: '2012 – 2015',
        school: "ENIS – École Nationale d'Ingénieurs de Sfax",
        place: 'Sfax',
        degree: "Diplôme d'ingénieur en génie informatique",
        story:
          "L'école où ma passion pour l'algorithmique prend toute sa place : structures de données, complexité, génie logiciel, bases de données, réseaux. Elle m'a donné mon diplôme d'ingénieur, conclu par un projet de fin d'études chez Orange, développé de bout en bout en autonomie.",
        kept: ['Algorithmique et complexité', 'Génie logiciel et conception', 'Premier projet livré en entreprise'],
        projects: [{ slug: 'orange-customer-care', label: 'Orange : service client et monitoring du réseau IN' }],
        milestone: true,
      },
      {
        years: '2015 – 2016',
        school: 'Polytech Nice Sophia – Université Côte d’Azur',
        place: 'Sophia Antipolis',
        degree: 'Master Informatique : Fondements et Ingénierie',
        story:
          "Le passage à l'échelle : systèmes distribués, cloud, algorithmes sur réseaux pair-à-pair. Déjà en 2015, une application cloud native sur AWS et une application temps réel full JavaScript. Le master se termine par un stage chez IBM France, avec un outil de migration livré en production.",
        kept: ['Systèmes distribués', 'Premiers pas sur AWS', 'Algorithmes à grande échelle', 'Full JavaScript (MEAN)'],
        projects: [
          { slug: 'knn-content-addressable-network', label: 'kNN distribué sur un Content Addressable Network' },
          { slug: 'tweetalytics', label: 'Tweetalytics : analyses du flux Twitter sur AWS' },
          { slug: 'dj-mixer-node', label: 'Mixeur DJ temps réel : Node.js, Express, AngularJS, MongoDB' },
          { slug: 'ibm-odm-outil-migration', label: 'IBM France : outil de migration vers ODM' },
        ],
        milestone: true,
      },
    ] as Step[],
    seo: "Mon parcours académique : bac informatique, classes préparatoires MP, diplôme d'ingénieur ENIS et master à Polytech Nice Sophia.",
  },
  en: {
    cmd: '$ git log --reverse --education',
    title: 'Education',
    lead: 'It all started at 16, in front of my first programs. The thread has never changed since: understand how things work, then build them so they hold up.',
    statsLabel: 'Education in numbers',
    stats: [
      { value: '16', label: 'my age when I wrote my first lines of code' },
      { value: '6 yrs', label: 'of higher education' },
      { value: '2', label: "degrees: engineering and master's" },
      { value: '2', label: 'final-year internships in companies: Orange, IBM' },
    ],
    kept: 'What I took away',
    projects: 'Projects and internships from this period',
    next: 'What came next',
    nextText: 'Ten years of missions in banking, refinancing and insurance, where the algorithms, rigour and distributed systems of those years are put to use every day.',
    seeMissions: 'See my missions →',
    seeProjects: 'See the projects →',
    steps: [
      {
        years: '2010',
        school: 'Baccalaureate, computer science track',
        place: 'Tunisia',
        degree: 'Computer Science Baccalaureate',
        story:
          'This is where it all begins: at 16, I write my first programs and discover the joy of turning an idea into something that works. Software becomes the obvious path.',
        kept: ['Programming fundamentals', 'The urge to build', 'Logic before code'],
      },
      {
        years: '2010 – 2012',
        school: 'IPEIT – Preparatory Institute for Engineering Studies of Tunis',
        place: 'Tunis',
        degree: 'Preparatory classes, Mathematics – Physics (MP)',
        story:
          'Two intense years of mathematics and physics. You learn to reason rigorously, to prove rather than assume, and to go the distance under pressure. A rigour I still bring to every code review.',
        kept: ['Mathematical rigour', 'Reasoning and proof', 'Work capacity'],
      },
      {
        years: '2012 – 2015',
        school: 'ENIS – National Engineering School of Sfax',
        place: 'Sfax',
        degree: 'Engineering degree in computer engineering',
        story:
          'The school where my passion for algorithms really took off: data structures, complexity, software engineering, databases, networks. It gave me my engineering degree, completed with a final-year project at Orange, built end to end on my own.',
        kept: ['Algorithms and complexity', 'Software engineering and design', 'First project delivered in a company'],
        projects: [{ slug: 'orange-customer-care', label: 'Orange: customer care and IN network monitoring' }],
        milestone: true,
      },
      {
        years: '2015 – 2016',
        school: 'Polytech Nice Sophia – Université Côte d’Azur',
        place: 'Sophia Antipolis',
        degree: "Master's degree in Computer Science: Fundamentals and Engineering",
        story:
          "Scaling up: distributed systems, cloud, algorithms over peer-to-peer networks. Back in 2015, already a cloud-native application on AWS and a real-time full JavaScript application. The master's ended with an internship at IBM France, with a migration tool delivered to production.",
        kept: ['Distributed systems', 'First steps on AWS', 'Large-scale algorithms', 'Full JavaScript (MEAN)'],
        projects: [
          { slug: 'knn-content-addressable-network', label: 'Distributed kNN over a Content Addressable Network' },
          { slug: 'tweetalytics', label: 'Tweetalytics: Twitter stream analysis on AWS' },
          { slug: 'dj-mixer-node', label: 'Real-time DJ mixer: Node.js, Express, AngularJS, MongoDB' },
          { slug: 'ibm-odm-outil-migration', label: 'IBM France: migration tool to ODM' },
        ],
        milestone: true,
      },
    ] as Step[],
    seo: "My education: computer science baccalaureate, MP preparatory classes, ENIS engineering degree and a master's at Polytech Nice Sophia.",
  },
};

@Component({
  selector: 'app-education',
  imports: [RouterLink, LocalizePipe],
  template: `
    <section class="container page-head">
      <p class="mono accent">{{ t().cmd }}</p>
      <h1 class="display">{{ t().title }}</h1>
      <p class="lead">{{ t().lead }}</p>
    </section>

    <section class="strip" [attr.aria-label]="t().statsLabel">
      <div class="container strip__grid">
        @for (s of t().stats; track s.label; let first = $first) {
          <div><p class="stat" [class.accent]="first">{{ s.value }}</p><p class="soft small">{{ s.label }}</p></div>
        }
      </div>
    </section>

    <section class="container section">
      <ol class="path">
        @for (step of t().steps; track step.years; let i = $index) {
          <li class="step" [class.step--milestone]="step.milestone">
            <span class="step__dot" aria-hidden="true"></span>
            <article class="step__card">
              <p class="mono small step__years"><span class="accent">{{ step.years }}</span> · {{ step.place }}</p>
              <h2 class="h3 step__school">{{ step.school }}</h2>
              <p class="strong step__degree">🎓 {{ step.degree }}</p>
              <p class="soft">{{ step.story }}</p>
              <div class="step__kept">
                <p class="eyebrow">{{ t().kept }}</p>
                <ul>
                  @for (k of step.kept; track k) { <li class="mono">{{ k }}</li> }
                </ul>
              </div>
              @if (step.projects?.length) {
                <div class="step__projects">
                  <p class="eyebrow accent-2">{{ t().projects }}</p>
                  @for (p of step.projects; track p.slug) {
                    <a class="link" [routerLink]="('/projets/' + p.slug) | l">{{ p.label }} →</a>
                  }
                </div>
              }
            </article>
          </li>
        }
        <li class="step step--next">
          <span class="step__dot" aria-hidden="true"></span>
          <article class="step__card step__card--next">
            <p class="mono small accent">2016 → {{ t().next }}</p>
            <p class="soft">{{ t().nextText }}</p>
            <div class="actions">
              <a class="btn btn--primary" [routerLink]="'/missions' | l">{{ t().seeMissions }}</a>
              <a class="btn" [routerLink]="'/projets' | l">{{ t().seeProjects }}</a>
            </div>
          </article>
        </li>
      </ol>
    </section>
  `,
  styles: `
    .strip { border-block: 1px solid var(--border); background: var(--bg-raised); }
    .strip__grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 24px; padding-block: 28px; }
    .strip p { margin: 0; }
    .stat { font-family: var(--font-display); font-weight: 700; font-size: 32px; }
    .path { list-style: none; margin: 0; padding: 0 0 0 30px; border-left: 1px solid var(--border-strong); display: flex; flex-direction: column; gap: 28px; }
    .step { position: relative; }
    .step__dot { position: absolute; left: -37px; top: 26px; width: 13px; height: 13px; border-radius: 50%; background: var(--accent-2); border: 3px solid var(--bg); }
    .step--milestone .step__dot { background: var(--accent); box-shadow: 0 0 0 4px rgb(182 243 92 / 0.18); }
    .step--next .step__dot { background: var(--bg); border: 2px dashed var(--accent); }
    .step__card { border: 1px solid var(--border); background: var(--surface); border-radius: 14px; padding: 22px 24px; display: flex; flex-direction: column; gap: 10px; }
    .step__card p { margin: 0; }
    .step__card--next { border-style: dashed; border-color: rgb(182 243 92 / 0.4); }
    .step__years { color: var(--muted); }
    .step__school { margin: 0; font-size: 22px; }
    .step__kept ul { list-style: none; margin: 6px 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 6px; }
    .step__kept li { font-size: 12px; padding: 4px 10px; border-radius: 999px; border: 1px solid var(--border-strong); }
    .step__projects { display: flex; flex-direction: column; gap: 4px; padding-top: 6px; border-top: 1px solid var(--border); }
    .actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 6px; }
  `,
})
export class Education {
  private readonly i18n = inject(I18n);
  protected readonly t = computed(() => COPY[this.i18n.lang()]);

  constructor() {
    inject(SeoService).set(this.t().title, this.t().seo);
  }
}
