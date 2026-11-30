import { CanMatchFn, Routes } from '@angular/router';

/**
 * Une URL /missions/<slug-inconnu> ne doit pas afficher la fiche : elle tombe sur la route '**',
 * exactement comme /404/index.html que CloudFront renvoie (hydratation sans écart de structure).
 * Import dynamique : le contenu n'alourdit pas le bundle initial.
 */
function slugExists(collection: 'missions' | 'projects' | 'articles'): CanMatchFn {
  return async (_route, segments) => {
    const { CONTENT } = await import('./content/data.generated');
    const items: { slug: string }[] = CONTENT[collection];
    const slug = segments[1]?.path;
    return items.some((item) => item.slug === slug);
  };
}

// Chargement à la demande : chaque page est un petit fichier JS séparé.
// Les mêmes pages existent en français (/) et en anglais (/en/...).
const pages: Routes = [
  { path: '', loadComponent: () => import('./pages/home').then((m) => m.Home) },
  { path: 'missions', loadComponent: () => import('./pages/missions').then((m) => m.Missions) },
  {
    path: 'missions/:slug',
    canMatch: [slugExists('missions')],
    loadComponent: () => import('./pages/mission-detail').then((m) => m.MissionDetail),
  },
  { path: 'projets', loadComponent: () => import('./pages/projects').then((m) => m.Projects) },
  {
    path: 'projets/:slug',
    canMatch: [slugExists('projects')],
    loadComponent: () => import('./pages/project-detail').then((m) => m.ProjectDetail),
  },
  { path: 'articles', loadComponent: () => import('./pages/articles').then((m) => m.Articles) },
  {
    path: 'articles/:slug',
    canMatch: [slugExists('articles')],
    loadComponent: () => import('./pages/article-detail').then((m) => m.ArticleDetail),
  },
  { path: 'parcours', loadComponent: () => import('./pages/education').then((m) => m.Education) },
  { path: 'contact', loadComponent: () => import('./pages/contact').then((m) => m.Contact) },
];

export const routes: Routes = [
  { path: 'en', children: [...pages, { path: '**', loadComponent: () => import('./pages/not-found').then((m) => m.NotFound) }] },
  ...pages,
  // Back-office (non référencé, protégé par la clé d'administration de l'API)
  { path: 'admin', loadChildren: () => import('./admin/admin.routes').then((m) => m.adminRoutes) },
  // Page 404 prérendue : CloudFront la renvoie pour toute URL inconnue
  { path: '404', loadComponent: () => import('./pages/not-found').then((m) => m.NotFound) },
  { path: '**', loadComponent: () => import('./pages/not-found').then((m) => m.NotFound) },
];
