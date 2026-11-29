import { Component, computed, inject } from '@angular/core';
import { I18n } from '../i18n/i18n';

type Tier = 'user' | 'edge' | 'compute' | 'data' | 'ci';

interface Node {
  name: string;
  sub: string;
  tier: Tier;
}

interface Lane {
  title: string;
  caption: string;
  flow: Node[];
}

const LANES: Record<'fr' | 'en', { heading: string; intro: string; legend: Record<Tier, string>; lanes: Lane[] }> = {
  fr: {
    heading: 'Comment ce site fonctionne',
    intro: 'Cinq flux, de la visite au déploiement. Chaque case est une vraie ressource AWS ou une vraie étape de pipeline, décrite en code.',
    legend: { user: 'Utilisateur', edge: 'Diffusion', compute: 'Calcul', data: 'Données', ci: 'Livraison' },
    lanes: [
      {
        title: 'Une visite',
        caption: 'Les pages sont du HTML déjà prêt, servi depuis le point de présence le plus proche : affichage immédiat, rien ne tourne côté serveur.',
        flow: [
          { name: 'Navigateur', sub: 'visiteur', tier: 'user' },
          { name: 'CloudFront', sub: 'CDN · HTTPS', tier: 'edge' },
          { name: 'S3', sub: 'pages prérendues · privé', tier: 'data' },
        ],
      },
      {
        title: 'Une interaction',
        caption: "Formulaire de contact, compteur de vues, back-office : l'API ne s'exécute que lorsqu'on l'appelle. 0 € au repos.",
        flow: [
          { name: 'Navigateur', sub: 'contact · stats', tier: 'user' },
          { name: 'API Gateway', sub: 'HTTP API · limitation', tier: 'edge' },
          { name: 'Lambda', sub: 'Spring Boot natif · GraalVM', tier: 'compute' },
          { name: 'DynamoDB + S3', sub: 'single-table · Markdown', tier: 'data' },
        ],
      },
      {
        title: 'Une publication de contenu',
        caption: 'Je saisis une mission dans le back-office, puis je publie : le site est reconstruit à partir de l’API et prérendu page par page.',
        flow: [
          { name: 'Back-office', sub: 'Angular · clé admin', tier: 'user' },
          { name: 'API', sub: 'écrit en base', tier: 'compute' },
          { name: 'GitHub Actions', sub: 'récupère le contenu', tier: 'ci' },
          { name: 'Prérendu', sub: 'Angular SSG', tier: 'ci' },
          { name: 'S3 + CloudFront', sub: 'envoi · invalidation', tier: 'edge' },
        ],
      },
      {
        title: 'Une livraison de code',
        caption: "Aucune clé AWS stockée : GitHub prouve son identité en OIDC. Dev d'abord, validation manuelle, puis prod, avec retour arrière automatique.",
        flow: [
          { name: 'git push', sub: 'main', tier: 'user' },
          { name: 'GitHub Actions', sub: 'tests · build natif', tier: 'ci' },
          { name: 'ECR', sub: 'image scannée', tier: 'data' },
          { name: 'Lambda dev', sub: 'test de santé', tier: 'compute' },
          { name: 'Lambda prod', sub: 'après validation', tier: 'compute' },
        ],
      },
      {
        title: "L'infrastructure",
        caption: 'Tout ce qui précède est décrit en Terraform et Terragrunt, avec un état partagé verrouillé et une détection de dérive chaque nuit.',
        flow: [
          { name: 'Terragrunt', sub: 'dev · prod', tier: 'ci' },
          { name: 'Terraform', sub: 'modules', tier: 'ci' },
          { name: 'AWS', sub: 'S3 · CloudFront · Lambda · DynamoDB · IAM', tier: 'edge' },
        ],
      },
    ],
  },
  en: {
    heading: 'How this site works',
    intro: 'Five flows, from a visit to a deployment. Every box is a real AWS resource or a real pipeline step, described as code.',
    legend: { user: 'User', edge: 'Delivery', compute: 'Compute', data: 'Data', ci: 'CI/CD' },
    lanes: [
      {
        title: 'A visit',
        caption: 'Pages are ready-made HTML served from the nearest point of presence: instant display, nothing runs server-side.',
        flow: [
          { name: 'Browser', sub: 'visitor', tier: 'user' },
          { name: 'CloudFront', sub: 'CDN · HTTPS', tier: 'edge' },
          { name: 'S3', sub: 'prerendered pages · private', tier: 'data' },
        ],
      },
      {
        title: 'An interaction',
        caption: 'Contact form, view counter, back-office: the API only runs when it is called. €0 when idle.',
        flow: [
          { name: 'Browser', sub: 'contact · stats', tier: 'user' },
          { name: 'API Gateway', sub: 'HTTP API · throttling', tier: 'edge' },
          { name: 'Lambda', sub: 'native Spring Boot · GraalVM', tier: 'compute' },
          { name: 'DynamoDB + S3', sub: 'single-table · Markdown', tier: 'data' },
        ],
      },
      {
        title: 'Publishing content',
        caption: 'I enter a mission in the back-office, then publish: the site is rebuilt from the API and prerendered page by page.',
        flow: [
          { name: 'Back-office', sub: 'Angular · admin key', tier: 'user' },
          { name: 'API', sub: 'writes to the database', tier: 'compute' },
          { name: 'GitHub Actions', sub: 'fetches the content', tier: 'ci' },
          { name: 'Prerender', sub: 'Angular SSG', tier: 'ci' },
          { name: 'S3 + CloudFront', sub: 'upload · invalidation', tier: 'edge' },
        ],
      },
      {
        title: 'Shipping code',
        caption: 'No stored AWS key: GitHub proves its identity with OIDC. Dev first, manual approval, then prod, with automatic rollback.',
        flow: [
          { name: 'git push', sub: 'main', tier: 'user' },
          { name: 'GitHub Actions', sub: 'tests · native build', tier: 'ci' },
          { name: 'ECR', sub: 'scanned image', tier: 'data' },
          { name: 'Lambda dev', sub: 'health check', tier: 'compute' },
          { name: 'Lambda prod', sub: 'after approval', tier: 'compute' },
        ],
      },
      {
        title: 'The infrastructure',
        caption: 'Everything above is described in Terraform and Terragrunt, with locked shared state and nightly drift detection.',
        flow: [
          { name: 'Terragrunt', sub: 'dev · prod', tier: 'ci' },
          { name: 'Terraform', sub: 'modules', tier: 'ci' },
          { name: 'AWS', sub: 'S3 · CloudFront · Lambda · DynamoDB · IAM', tier: 'edge' },
        ],
      },
    ],
  },
};

/** Schéma d'architecture de ce portfolio (fiche projet « portfolio-serverless »). */
@Component({
  selector: 'app-architecture-diagram',
  template: `
    <section class="archi" [attr.aria-label]="d().heading">
      <p class="mono accent small">$ terraform graph | dot</p>
      <h2 class="h2">{{ d().heading }}</h2>
      <p class="soft">{{ d().intro }}</p>

      <ul class="legend" aria-hidden="true">
        @for (tier of tiers; track tier) {
          <li><span class="swatch" [attr.data-tier]="tier"></span>{{ d().legend[tier] }}</li>
        }
      </ul>

      <ol class="lanes">
        @for (lane of d().lanes; track lane.title; let i = $index) {
          <li class="lane">
            <div class="lane__head">
              <span class="lane__n mono">{{ (i + 1).toString().padStart(2, '0') }}</span>
              <h3 class="h3 lane__title">{{ lane.title }}</h3>
            </div>
            <div class="flow">
              @for (node of lane.flow; track $index; let last = $last) {
                <div class="node" [attr.data-tier]="node.tier">
                  <strong>{{ node.name }}</strong>
                  <span class="mono">{{ node.sub }}</span>
                </div>
                @if (!last) { <span class="arrow" aria-hidden="true">→</span> }
              }
            </div>
            <p class="lane__caption soft small">{{ lane.caption }}</p>
          </li>
        }
      </ol>
    </section>
  `,
  styles: `
    :host { display: block; }
    .archi { display: flex; flex-direction: column; gap: 12px; }
    .archi > p, .archi > h2 { margin: 0; }
    .legend { list-style: none; margin: 4px 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 8px 18px; font-size: 13px; color: var(--muted); }
    .legend li { display: inline-flex; align-items: center; gap: 6px; }
    .swatch { width: 10px; height: 10px; border-radius: 3px; background: var(--c); }
    [data-tier='user'] { --c: #9aa7b4; }
    [data-tier='edge'] { --c: var(--accent-2); }
    [data-tier='compute'] { --c: var(--accent); }
    [data-tier='data'] { --c: #f3b35c; }
    [data-tier='ci'] { --c: #c49cff; }
    .lanes { list-style: none; margin: 8px 0 0; padding: 0; display: flex; flex-direction: column; gap: 14px; }
    .lane { border: 1px solid var(--border); background: var(--surface); border-radius: 14px; padding: 18px 20px; display: flex; flex-direction: column; gap: 14px; }
    .lane__head { display: flex; align-items: baseline; gap: 12px; }
    .lane__n { color: var(--accent); font-size: 13px; }
    .lane__title { margin: 0; font-size: 18px; }
    .flow { display: flex; flex-wrap: wrap; align-items: stretch; gap: 8px; }
    .node { flex: 1 1 120px; min-width: 0; display: flex; flex-direction: column; gap: 4px; padding: 10px 12px; border-radius: 10px; border: 1px solid var(--border-strong); border-top: 3px solid var(--c); background: var(--bg-raised); }
    .node strong { font-size: 14px; }
    .node span { font-size: 11px; color: var(--muted); overflow-wrap: anywhere; }
    .arrow { align-self: center; color: var(--accent); font-family: var(--font-mono); }
    .lane__caption { margin: 0; }
    @media (max-width: 720px) {
      .flow { flex-direction: column; }
      .arrow { transform: rotate(90deg); }
    }
  `,
})
export class ArchitectureDiagram {
  private readonly i18n = inject(I18n);
  protected readonly d = computed(() => LANES[this.i18n.lang()]);
  protected readonly tiers: Tier[] = ['user', 'edge', 'compute', 'data', 'ci'];
}
