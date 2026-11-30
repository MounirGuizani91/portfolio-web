import { Injectable, computed, inject } from '@angular/core';
import { I18n, Lang } from '../i18n/i18n';
import { CONTENT } from './data.generated';
import { Article, Mission, Project } from './models';
import { ARTICLES_EN, MISSIONS_EN, PROJECTS_EN } from './translations.en';

const MISSIONS_FR: Mission[] = [...CONTENT.missions].sort((a, b) => b.startDate.localeCompare(a.startDate));
const PROJECTS_FR: Project[] = [...CONTENT.projects].sort((a, b) => b.date.localeCompare(a.date));
const ARTICLES_FR: Article[] = [...CONTENT.articles].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

// Version anglaise : le contenu français, surchargé par les traductions disponibles
const MISSIONS_EN_LIST: Mission[] = MISSIONS_FR.map((m) => ({ ...m, ...MISSIONS_EN[m.slug] }));
const PROJECTS_EN_LIST: Project[] = PROJECTS_FR.map((p) => ({ ...p, ...PROJECTS_EN[p.slug] }));
const ARTICLES_EN_LIST: Article[] = ARTICLES_FR.map((a) => ({ ...a, ...ARTICLES_EN[a.slug] }));

/**
 * Accès au contenu, dans la langue de la page. Les données sont intégrées au build
 * (prérendu) : aucune requête réseau pour afficher une page.
 */
@Injectable({ providedIn: 'root' })
export class ContentService {
  private readonly i18n = inject(I18n);

  private readonly missionList = computed(() => (this.i18n.lang() === 'en' ? MISSIONS_EN_LIST : MISSIONS_FR));
  private readonly projectList = computed(() => (this.i18n.lang() === 'en' ? PROJECTS_EN_LIST : PROJECTS_FR));
  private readonly articleList = computed(() => (this.i18n.lang() === 'en' ? ARTICLES_EN_LIST : ARTICLES_FR));

  get missions(): Mission[] {
    return this.missionList();
  }

  get projects(): Project[] {
    return this.projectList();
  }

  get articles(): Article[] {
    return this.articleList();
  }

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
    return countTags(MISSIONS_FR.flatMap((m) => m.stack ?? []));
  }

  articleTags(): string[] {
    return countTags(ARTICLES_FR.flatMap((a) => a.tags ?? []));
  }

  /** Années d'expérience, depuis la première mission. */
  yearsOfExperience(): number {
    const first = MISSIONS_FR.at(-1)?.startDate;
    if (!first) {
      return 0;
    }
    const [y, m] = first.split('-').map(Number);
    const now = new Date();
    return Math.floor((now.getFullYear() * 12 + now.getMonth() - (y * 12 + m - 1)) / 12);
  }

  /** Secteurs distincts couverts par les missions. */
  sectorCount(): number {
    return new Set(MISSIONS_FR.map((m) => m.sector).filter(Boolean)).size;
  }
}

function countTags(tags: string[]): string[] {
  const counts = new Map<string, number>();
  tags.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1));
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([t]) => t);
}

const LOCALE: Record<Lang, string> = { fr: 'fr-FR', en: 'en-GB' };

/** "2024-03" -> "mars 2024" / "March 2024" */
export function formatMonth(value?: string | null, lang: Lang = 'fr'): string {
  if (!value) {
    return lang === 'en' ? 'present' : "aujourd'hui";
  }
  const [year, month] = value.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, 1)).toLocaleDateString(LOCALE[lang], {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** "2026-11-20" -> "20 novembre 2026" / "20 November 2026" */
export function formatDay(value: string, lang: Lang = 'fr'): string {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString(LOCALE[lang], {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** Durée d'une mission : "2 ans 3 mois" / "2 yrs 3 mos". Mission en cours : jusqu'à aujourd'hui. */
export function formatDuration(start: string, end: string | null | undefined, lang: Lang = 'fr'): string {
  const [sy, sm] = start.split('-').map(Number);
  const now = new Date();
  const [ey, em] = end ? end.split('-').map(Number) : [now.getFullYear(), now.getMonth() + 1];
  const months = Math.max(1, ey * 12 + em - (sy * 12 + sm) + 1);
  const y = Math.floor(months / 12);
  const m = months % 12;
  const parts: string[] = [];
  if (lang === 'en') {
    if (y) parts.push(`${y} yr${y > 1 ? 's' : ''}`);
    if (m) parts.push(`${m} mo${m > 1 ? 's' : ''}`);
  } else {
    if (y) parts.push(`${y} an${y > 1 ? 's' : ''}`);
    if (m) parts.push(`${m} mois`);
  }
  return parts.join(' ');
}
