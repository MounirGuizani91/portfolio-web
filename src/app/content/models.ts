// Mêmes structures que les records Java de portfolio-api.

export interface MissionResult {
  value: string;
  label: string;
}

export interface Mission {
  slug: string;
  client: string;
  sector?: string;
  role: string;
  startDate: string; // AAAA-MM
  endDate?: string | null;
  summary: string;
  context?: string;
  actions?: string[];
  results?: MissionResult[];
  stack?: string[];
  relatedArticles?: string[];
  relatedProjects?: string[];
  published: boolean;
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  content?: string;
  stack?: string[];
  repoUrl?: string | null;
  demoUrl?: string | null;
  images?: string[];
  relatedMissions?: string[];
  date: string; // AAAA-MM
  published: boolean;
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  tags?: string[];
  readingTime: number;
  publishedAt: string; // AAAA-MM-JJ
  relatedMission?: string | null;
  published: boolean;
  /** HTML généré depuis le Markdown au moment du build (scripts/fetch-content.mjs) */
  html: string;
}

export interface SiteContent {
  generatedAt: string;
  missions: Mission[];
  projects: Project[];
  articles: Article[];
}
