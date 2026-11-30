// Fichier généré par scripts/fetch-content.mjs à partir de l'API : ne pas modifier à la main.
// Contenu d'exemple, utilisé tant que l'API n'est pas déployée.
import { SiteContent } from './models';

export const CONTENT: SiteContent = {
  generatedAt: '2026-11-28T00:00:00.000Z',
  missions: [
    {
      slug: 'client-1-migration-kubernetes',
      client: '[Client n° 1]',
      sector: '[Secteur]',
      role: '[Lead dev full-stack]',
      startDate: '2024-03',
      endDate: null,
      summary: '[Le problème du client et ce que tu as livré, en deux phrases.]',
      context: '[Le contexte à ton arrivée.]',
      actions: ['[Action 1]', '[Action 2]', '[Action 3]'],
      results: [{ value: '[-X %]', label: '[temps de déploiement]' }],
      stack: ['java', 'spring-boot', 'kubernetes', 'aws', 'terragrunt'],
      relatedArticles: ['terragrunt-dev-prod'],
      relatedProjects: ['portfolio-serverless'],
      published: true,
    },
    {
      slug: 'client-2-plateforme-angular',
      client: '[Client n° 2]',
      sector: '[Secteur]',
      role: '[Dev Java / Angular]',
      startDate: '2022-01',
      endDate: '2024-02',
      summary: '[Le problème du client et ce que tu as livré, en deux phrases.]',
      context: '[Le contexte à ton arrivée.]',
      actions: ['[Action 1]', '[Action 2]'],
      results: [],
      stack: ['java', 'angular', 'mongodb'],
      relatedArticles: [],
      relatedProjects: [],
      published: true,
    },
  ],
  projects: [
    {
      slug: 'portfolio-serverless',
      title: 'Un portfolio serverless à quelques euros par mois',
      summary: 'Angular prérendu sur S3 + CloudFront, Spring Boot natif sur Lambda, DynamoDB, infra Terragrunt.',
      content: "Le code et l'architecture de ce site.",
      stack: ['angular', 'java', 'aws', 'terragrunt', 'dynamodb'],
      repoUrl: 'https://github.com/OWNER/portfolio-infra',
      demoUrl: null,
      images: [],
      relatedMissions: ['client-1-migration-kubernetes'],
      date: '2026-11',
      published: true,
    },
  ],
  articles: [
    {
      slug: 'terragrunt-dev-prod',
      title: 'Terragrunt : structurer ses environnements dev et prod',
      excerpt: 'Un seul jeu de modules, des variables par environnement, et plus jamais de copier-coller.',
      tags: ['terragrunt', 'aws'],
      readingTime: 6,
      publishedAt: '2026-11-20',
      relatedMission: 'client-1-migration-kubernetes',
      published: true,
      html:
        '<p>Avec Terraform seul, on finit vite par copier le même code dans un dossier dev et un dossier prod. Terragrunt règle ça.</p>' +
        '<h2>La structure du repo</h2>' +
        '<pre><code>infra/\n├── root.hcl\n├── modules/\n└── live/\n    ├── dev/\n    └── prod/</code></pre>' +
        '<p>[La suite de ton article…]</p>',
    },
  ],
};
