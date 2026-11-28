import { RenderMode, ServerRoute } from '@angular/ssr';
import { CONTENT } from './content/data.generated';

/**
 * Prérendu au build : chaque URL devient un fichier HTML statique.
 * Les pages dynamiques (/missions/:slug…) sont générées pour chaque élément du contenu.
 */
export const serverRoutes: ServerRoute[] = [
  {
    path: 'missions/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => CONTENT.missions.map((m) => ({ slug: m.slug })),
  },
  {
    path: 'projets/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => CONTENT.projects.map((p) => ({ slug: p.slug })),
  },
  {
    path: 'articles/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => CONTENT.articles.map((a) => ({ slug: a.slug })),
  },
  { path: '**', renderMode: RenderMode.Prerender },
];
