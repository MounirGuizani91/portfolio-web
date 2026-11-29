import { RenderMode, ServerRoute } from '@angular/ssr';
import { CONTENT } from './content/data.generated';

/**
 * Prérendu au build : chaque URL devient un fichier HTML statique.
 * Les pages dynamiques (/missions/:slug…) sont générées pour chaque élément du contenu.
 */
const params = {
  missions: async () => CONTENT.missions.map((m) => ({ slug: m.slug })),
  projects: async () => CONTENT.projects.map((p) => ({ slug: p.slug })),
  articles: async () => CONTENT.articles.map((a) => ({ slug: a.slug })),
};

export const serverRoutes: ServerRoute[] = [
  { path: 'en/missions/:slug', renderMode: RenderMode.Prerender, getPrerenderParams: params.missions },
  { path: 'en/projets/:slug', renderMode: RenderMode.Prerender, getPrerenderParams: params.projects },
  { path: 'en/articles/:slug', renderMode: RenderMode.Prerender, getPrerenderParams: params.articles },
  {
    path: 'missions/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: params.missions,
  },
  {
    path: 'projets/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: params.projects,
  },
  {
    path: 'articles/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: params.articles,
  },
  { path: '**', renderMode: RenderMode.Prerender },
];
