import { Component, computed, inject, input } from '@angular/core';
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

interface Diagram {
  heading: string;
  intro: string;
  lanes: Lane[];
}

const LEGEND: Record<'fr' | 'en', Record<Tier, string>> = {
  fr: { user: 'Utilisateur', edge: 'Réseau · diffusion', compute: 'Calcul', data: 'Données', ci: 'Livraison · démarche' },
  en: { user: 'User', edge: 'Network · delivery', compute: 'Compute', data: 'Data', ci: 'Delivery · approach' },
};

const PORTFOLIO: Record<'fr' | 'en', Diagram> = {
  fr: {
    heading: 'Comment ce site fonctionne',
    intro: 'Cinq flux, de la visite au déploiement. Chaque case est une vraie ressource AWS ou une vraie étape de pipeline, décrite en code.',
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

const TWEETALYTICS: Record<'fr' | 'en', Diagram> = {
  fr: {
    heading: 'Comment Tweetalytics fonctionne',
    intro: 'Une application cloud native : collecte continue, analyses périodiques et hébergement géré par AWS.',
    lanes: [
      {
        title: 'La collecte',
        caption: "L'application s'abonne au flux public de Twitter et conserve les tweets à analyser.",
        flow: [
          { name: 'Twitter', sub: 'flux public', tier: 'user' },
          { name: 'API Twitter', sub: 'streaming', tier: 'edge' },
          { name: 'Collecteur', sub: 'Java 7', tier: 'compute' },
          { name: 'Stockage', sub: 'tweets collectés', tier: 'data' },
        ],
      },
      {
        title: "L'analyse périodique",
        caption: 'À intervalles réguliers, un traitement relit les données collectées et produit les analyses.',
        flow: [
          { name: 'Planificateur', sub: 'tâche périodique', tier: 'ci' },
          { name: 'Analyses', sub: 'Java 7', tier: 'compute' },
          { name: 'Résultats', sub: 'indicateurs', tier: 'data' },
        ],
      },
      {
        title: "L'hébergement sur AWS",
        caption: 'Elastic Beanstalk déploie l’application et gère la montée en charge et la supervision : aucun serveur à administrer.',
        flow: [
          { name: 'Maven', sub: 'build · packaging', tier: 'ci' },
          { name: 'Elastic Beanstalk', sub: 'déploiement géré', tier: 'edge' },
          { name: 'Instances AWS', sub: 'montée en charge', tier: 'compute' },
        ],
      },
    ],
  },
  en: {
    heading: 'How Tweetalytics works',
    intro: 'A cloud-native application: continuous collection, periodic analysis and AWS-managed hosting.',
    lanes: [
      {
        title: 'Collection',
        caption: 'The application subscribes to the public Twitter stream and keeps the tweets to analyse.',
        flow: [
          { name: 'Twitter', sub: 'public stream', tier: 'user' },
          { name: 'Twitter API', sub: 'streaming', tier: 'edge' },
          { name: 'Collector', sub: 'Java 7', tier: 'compute' },
          { name: 'Storage', sub: 'collected tweets', tier: 'data' },
        ],
      },
      {
        title: 'Periodic analysis',
        caption: 'At regular intervals, a job reads the collected data and produces the analyses.',
        flow: [
          { name: 'Scheduler', sub: 'periodic job', tier: 'ci' },
          { name: 'Analyses', sub: 'Java 7', tier: 'compute' },
          { name: 'Results', sub: 'indicators', tier: 'data' },
        ],
      },
      {
        title: 'Hosting on AWS',
        caption: 'Elastic Beanstalk deploys the application and handles scaling and monitoring: no server to manage.',
        flow: [
          { name: 'Maven', sub: 'build · packaging', tier: 'ci' },
          { name: 'Elastic Beanstalk', sub: 'managed deployment', tier: 'edge' },
          { name: 'AWS instances', sub: 'scaling', tier: 'compute' },
        ],
      },
    ],
  },
};

const KNN_CAN: Record<'fr' | 'en', Diagram> = {
  fr: {
    heading: 'Le kNN sur CAN, en trois temps',
    intro: 'Répartir les points dans un espace découpé en zones entre les pairs, puis chercher les voisins sans tout parcourir.',
    lanes: [
      {
        title: 'Répartir les données',
        caption: 'Chaque point de S est placé, par hachage, dans la zone du pair qui en a la charge : la donnée a une adresse.',
        flow: [
          { name: 'Ensemble S', sub: 'points de données', tier: 'data' },
          { name: 'Hachage', sub: 'coordonnées CAN', tier: 'compute' },
          { name: 'Zones CAN', sub: 'espace à d dimensions', tier: 'edge' },
          { name: 'Pairs', sub: 'une zone chacun', tier: 'user' },
        ],
      },
      {
        title: 'Chercher les k voisins',
        caption: 'La requête est routée vers la zone du point, puis s’étend aux zones voisines tant que de meilleurs candidats sont possibles.',
        flow: [
          { name: 'Point de R', sub: 'requête', tier: 'user' },
          { name: 'Routage CAN', sub: 'de voisin en voisin', tier: 'edge' },
          { name: 'Zones voisines', sub: 'exploration ciblée', tier: 'compute' },
          { name: 'k plus proches', sub: 'résultat', tier: 'data' },
        ],
      },
      {
        title: 'La démarche',
        caption: 'Une version de référence, une version optimisée, puis la preuve par les mesures en environnement distribué.',
        flow: [
          { name: 'kNN de base', sub: 'référence', tier: 'ci' },
          { name: 'kNN optimisé', sub: 'structure CAN', tier: 'ci' },
          { name: 'Benchmark', sub: 'grille de calcul', tier: 'compute' },
        ],
      },
    ],
  },
  en: {
    heading: 'kNN over CAN, in three steps',
    intro: 'Spread the points across a space split into zones between peers, then find neighbours without scanning everything.',
    lanes: [
      {
        title: 'Distributing the data',
        caption: 'Each point of S is placed, by hashing, in the zone of the peer in charge of it: data gets an address.',
        flow: [
          { name: 'Set S', sub: 'data points', tier: 'data' },
          { name: 'Hashing', sub: 'CAN coordinates', tier: 'compute' },
          { name: 'CAN zones', sub: 'd-dimensional space', tier: 'edge' },
          { name: 'Peers', sub: 'one zone each', tier: 'user' },
        ],
      },
      {
        title: 'Finding the k neighbours',
        caption: 'The query is routed to the point’s zone, then expands to neighbouring zones while better candidates are possible.',
        flow: [
          { name: 'Point of R', sub: 'query', tier: 'user' },
          { name: 'CAN routing', sub: 'neighbour to neighbour', tier: 'edge' },
          { name: 'Neighbour zones', sub: 'targeted search', tier: 'compute' },
          { name: 'k nearest', sub: 'result', tier: 'data' },
        ],
      },
      {
        title: 'The approach',
        caption: 'A baseline, an optimised version, then proof through measurements in a distributed setting.',
        flow: [
          { name: 'Basic kNN', sub: 'baseline', tier: 'ci' },
          { name: 'Optimised kNN', sub: 'CAN structure', tier: 'ci' },
          { name: 'Benchmark', sub: 'computing grid', tier: 'compute' },
        ],
      },
    ],
  },
};

const ORANGE: Record<'fr' | 'en', Diagram> = {
  fr: {
    heading: 'Ce que la solution a changé',
    intro: 'Rendre le service client autonome sur les problèmes de rechargement, sans passer par l’ingénierie.',
    lanes: [
      {
        title: 'Avant',
        caption: 'Chaque incident de rechargement remontait jusqu’au service ingénierie : délais pour l’abonné, charge pour les équipes.',
        flow: [
          { name: 'Abonné', sub: 'problème de recharge', tier: 'user' },
          { name: 'Service client', sub: 'ne peut pas agir', tier: 'edge' },
          { name: 'Ingénierie', sub: 'escalade', tier: 'compute' },
        ],
      },
      {
        title: 'Après',
        caption: 'Le technicien du service client consulte et corrige directement le compte de l’abonné.',
        flow: [
          { name: 'Abonné', sub: 'problème de recharge', tier: 'user' },
          { name: 'Technicien', sub: 'service client', tier: 'edge' },
          { name: 'Outil web', sub: 'résolution directe', tier: 'compute' },
          { name: 'Compte abonné', sub: 'réseau IN', tier: 'data' },
        ],
      },
      {
        title: "L'architecture",
        caption: 'Une application web Spring sécurisée par rôles, avec monitoring, développée de bout en bout en autonomie.',
        flow: [
          { name: 'Navigateur', sub: 'HTML5 · CSS3 · JS', tier: 'user' },
          { name: 'Spring MVC', sub: 'Spring Security · rôles', tier: 'compute' },
          { name: 'Hibernate', sub: 'accès aux données', tier: 'compute' },
          { name: 'MySQL', sub: 'base', tier: 'data' },
        ],
      },
    ],
  },
  en: {
    heading: 'What the solution changed',
    intro: 'Making customer care autonomous on top-up issues, without going through engineering.',
    lanes: [
      {
        title: 'Before',
        caption: 'Every top-up incident went up to engineering: delays for subscribers, workload for the teams.',
        flow: [
          { name: 'Subscriber', sub: 'top-up issue', tier: 'user' },
          { name: 'Customer care', sub: 'cannot act', tier: 'edge' },
          { name: 'Engineering', sub: 'escalation', tier: 'compute' },
        ],
      },
      {
        title: 'After',
        caption: 'The customer care technician checks and fixes the subscriber account directly.',
        flow: [
          { name: 'Subscriber', sub: 'top-up issue', tier: 'user' },
          { name: 'Technician', sub: 'customer care', tier: 'edge' },
          { name: 'Web tool', sub: 'direct resolution', tier: 'compute' },
          { name: 'Subscriber account', sub: 'IN network', tier: 'data' },
        ],
      },
      {
        title: 'The architecture',
        caption: 'A Spring web application with role-based security and monitoring, built end to end on my own.',
        flow: [
          { name: 'Browser', sub: 'HTML5 · CSS3 · JS', tier: 'user' },
          { name: 'Spring MVC', sub: 'Spring Security · roles', tier: 'compute' },
          { name: 'Hibernate', sub: 'data access', tier: 'compute' },
          { name: 'MySQL', sub: 'database', tier: 'data' },
        ],
      },
    ],
  },
};

const IBM_ODM: Record<'fr' | 'en', Diagram> = {
  fr: {
    heading: 'La migration vers IBM ODM, automatisée',
    intro: 'Remplacer une procédure manuelle, lente et peu fiable par un outil.',
    lanes: [
      {
        title: 'Avant',
        caption: 'La migration des règles métier se faisait à la main : longue, peu performante et sujette aux erreurs.',
        flow: [
          { name: 'Projets Eclipse', sub: 'règles métier', tier: 'data' },
          { name: 'Procédure manuelle', sub: 'lente · erreurs', tier: 'user' },
          { name: 'IBM ODM', sub: 'cible', tier: 'edge' },
        ],
      },
      {
        title: "Avec l'outil",
        caption: 'L’outil analyse, convertit et corrige automatiquement ce qui doit l’être avant l’import.',
        flow: [
          { name: 'Projets Eclipse', sub: 'règles métier', tier: 'data' },
          { name: 'Outil de migration', sub: 'Java 7', tier: 'compute' },
          { name: 'Contrôles', sub: 'correction auto', tier: 'compute' },
          { name: 'IBM ODM', sub: 'règles migrées', tier: 'edge' },
        ],
      },
      {
        title: 'La livraison',
        caption: 'Build automatisé et intégration continue : chaque version de l’outil est construite et testée de la même façon.',
        flow: [
          { name: 'Ant · Maven', sub: 'build', tier: 'ci' },
          { name: 'JUnit', sub: 'tests', tier: 'ci' },
          { name: 'Bamboo', sub: 'CI · déploiement', tier: 'ci' },
        ],
      },
    ],
  },
  en: {
    heading: 'Migration to IBM ODM, automated',
    intro: 'Replacing a slow, unreliable manual procedure with a tool.',
    lanes: [
      {
        title: 'Before',
        caption: 'Business rules were migrated by hand: slow, inefficient and error-prone.',
        flow: [
          { name: 'Eclipse projects', sub: 'business rules', tier: 'data' },
          { name: 'Manual procedure', sub: 'slow · errors', tier: 'user' },
          { name: 'IBM ODM', sub: 'target', tier: 'edge' },
        ],
      },
      {
        title: 'With the tool',
        caption: 'The tool analyses, converts and automatically fixes what needs fixing before the import.',
        flow: [
          { name: 'Eclipse projects', sub: 'business rules', tier: 'data' },
          { name: 'Migration tool', sub: 'Java 7', tier: 'compute' },
          { name: 'Checks', sub: 'auto-fix', tier: 'compute' },
          { name: 'IBM ODM', sub: 'migrated rules', tier: 'edge' },
        ],
      },
      {
        title: 'Delivery',
        caption: 'Automated build and continuous integration: every version of the tool is built and tested the same way.',
        flow: [
          { name: 'Ant · Maven', sub: 'build', tier: 'ci' },
          { name: 'JUnit', sub: 'tests', tier: 'ci' },
          { name: 'Bamboo', sub: 'CI · deployment', tier: 'ci' },
        ],
      },
    ],
  },
};

const DJ_MIXER: Record<'fr' | 'en', Diagram> = {
  fr: {
    heading: 'Comment le mixeur fonctionne',
    intro: 'Une seule langue de bout en bout, JavaScript : le serveur, l’interface et le traitement du son.',
    lanes: [
      {
        title: 'Le mixage, en direct',
        caption: 'Le son est traité dans le navigateur : chaque geste sur une platine s’entend immédiatement, sans aller-retour serveur.',
        flow: [
          { name: 'DJ', sub: 'gestes en direct', tier: 'user' },
          { name: 'AngularJS', sub: '2 platines · crossfader', tier: 'compute' },
          { name: 'Web Audio API', sub: 'volume · tempo · mix', tier: 'compute' },
          { name: 'Sortie audio', sub: 'temps réel', tier: 'edge' },
        ],
      },
      {
        title: 'Les morceaux et les sessions',
        caption: 'L’API Node.js sert les morceaux et enregistre les sessions de mixage dans MongoDB.',
        flow: [
          { name: 'Navigateur', sub: 'AngularJS', tier: 'user' },
          { name: 'Express.js', sub: 'API REST', tier: 'edge' },
          { name: 'Node.js', sub: 'serveur', tier: 'compute' },
          { name: 'MongoDB', sub: 'morceaux · sessions', tier: 'data' },
        ],
      },
    ],
  },
  en: {
    heading: 'How the mixer works',
    intro: 'One language end to end, JavaScript: the server, the interface and the audio processing.',
    lanes: [
      {
        title: 'Live mixing',
        caption: 'Audio is processed in the browser: every gesture on a deck is heard instantly, with no server round trip.',
        flow: [
          { name: 'DJ', sub: 'live gestures', tier: 'user' },
          { name: 'AngularJS', sub: '2 decks · crossfader', tier: 'compute' },
          { name: 'Web Audio API', sub: 'volume · tempo · mix', tier: 'compute' },
          { name: 'Audio output', sub: 'real time', tier: 'edge' },
        ],
      },
      {
        title: 'Tracks and sessions',
        caption: 'The Node.js API serves the tracks and stores mixing sessions in MongoDB.',
        flow: [
          { name: 'Browser', sub: 'AngularJS', tier: 'user' },
          { name: 'Express.js', sub: 'REST API', tier: 'edge' },
          { name: 'Node.js', sub: 'server', tier: 'compute' },
          { name: 'MongoDB', sub: 'tracks · sessions', tier: 'data' },
        ],
      },
    ],
  },
};

/** Schémas disponibles, par slug de projet */
export const DIAGRAMS: Record<string, Record<'fr' | 'en', Diagram>> = {
  'portfolio-serverless': PORTFOLIO,
  tweetalytics: TWEETALYTICS,
  'knn-content-addressable-network': KNN_CAN,
  'orange-customer-care': ORANGE,
  'ibm-odm-outil-migration': IBM_ODM,
  'dj-mixer-node': DJ_MIXER,
};

/** Schéma explicatif d'un projet (fiche projet). */
@Component({
  selector: 'app-architecture-diagram',
  template: `
    <section class="archi" [attr.aria-label]="d().heading">
      <p class="mono accent small">$ {{ slug() === 'portfolio-serverless' ? 'terraform graph | dot' : 'cat architecture.md' }}</p>
      <h2 class="h2">{{ d().heading }}</h2>
      <p class="soft">{{ d().intro }}</p>

      <ul class="legend" aria-hidden="true">
        @for (tier of tiers; track tier) {
          <li><span class="swatch" [attr.data-tier]="tier"></span>{{ legend()[tier] }}</li>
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
  readonly slug = input.required<string>();
  protected readonly d = computed(() => DIAGRAMS[this.slug()][this.i18n.lang()]);
  protected readonly legend = computed(() => LEGEND[this.i18n.lang()]);
  protected readonly tiers: Tier[] = ['user', 'edge', 'compute', 'data', 'ci'];
}
