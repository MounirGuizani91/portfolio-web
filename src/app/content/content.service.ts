import { Injectable } from '@angular/core';
import { CONTENT } from './data.generated';
import { Article, Mission, Project } from './models';

/**
 * Accès au contenu. Les données sont intégrées au build (prérendu) :
 * aucune requête réseau pour afficher une page.
 */
@Injectable({ providedIn: 'root' })
export class ContentService {
  readonly missions: Mission[] = [...CONTENT.missions].sort((a, b) => b.startDate.localeCompare(a.startDate));
  readonly projects: Project[] = [...CONTENT.projects].sort((a, b) => b.date.localeCompare(a.date));
  readonly articles: Article[] = [...CONTENT.articles].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

  mission(slug: string): Mission | undefined {
    return this.missions.find((m) => m.slug === slug);
  }

  project(slug: string): Project | undefined {
    return this.projects.find((p) => p.slug === slug);
  }

  article(slug: string): Article | undefined {
    return this.articles.find((a) => a.slug === slug);
  }

  /** Toutes les technos citées dans les missions, de la plus fréquente à la moins fréquente. */
  missionTags(): string[] {
    return countTags(this.missions.flatMap((m) => m.stack ?? []));
  }

  articleTags(): string[] {
    return countTags(this.articles.flatMap((a) => a.tags ?? []));
  }
}

function countTags(tags: string[]): string[] {
  const counts = new Map<string, number>();
  tags.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1));
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([t]) => t);
}

/** "2024-03" -> "mars 2024" */
export function formatMonth(value?: string | null): string {
  if (!value) {
    return "aujourd'hui";
  }
  const [year, month] = value.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, 1)).toLocaleDateString('fr-FR', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** "2026-11-20" -> "20 novembre 2026" */
export function formatDay(value: string): string {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
