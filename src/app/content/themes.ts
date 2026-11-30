// Thématiques des articles, déduites de leurs tags (un article peut en avoir plusieurs).
// Un nouvel article saisi dans le back-office est classé automatiquement par ses tags.

import { Article } from './models';

export interface Theme {
  readonly id: string;
  readonly label: { fr: string; en: string };
  readonly color: string;
  readonly tags: readonly string[];
}

export const THEMES: readonly Theme[] = [
  { id: 'craft', label: { fr: 'Craft', en: 'Craft' }, color: '#b6f35c', tags: ['tdd', 'bdd', 'craftsmanship', 'tests', 'ddd', 'clean-code'] },
  { id: 'devops', label: { fr: 'DevOps', en: 'DevOps' }, color: '#c49cff', tags: ['devops', 'kubernetes', 'github-actions', 'terraform', 'terragrunt', 'docker', 'ci-cd', 'helm'] },
  { id: 'cloud', label: { fr: 'Cloud', en: 'Cloud' }, color: '#5cc8f3', tags: ['aws', 'ecs', 'eks', 'fargate', 'lambda', 'oidc', 'serverless', 'scalabilite'] },
  { id: 'data', label: { fr: 'Data', en: 'Data' }, color: '#f3b35c', tags: ['dynamodb', 'mongodb', 'sql', 'nosql', 'sharding', 'postgresql'] },
  { id: 'backend', label: { fr: 'Back-end', en: 'Back-end' }, color: '#5cf3c1', tags: ['java', 'spring', 'webflux', 'spring-batch'] },
  { id: 'agile', label: { fr: 'Agile', en: 'Agile' }, color: '#f37c9a', tags: ['agile', 'scrum', 'kanban', 'safe'] },
  { id: 'ia', label: { fr: 'IA', en: 'AI' }, color: '#f3e85c', tags: ['ia', 'llm', 'rag', 'mcp', 'ai'] },
];

export function themesOf(article: Pick<Article, 'tags'>): Theme[] {
  const tags = (article.tags ?? []).map((t) => t.toLowerCase());
  return THEMES.filter((theme) => theme.tags.some((t) => tags.includes(t)));
}
