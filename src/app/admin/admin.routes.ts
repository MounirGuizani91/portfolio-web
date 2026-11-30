import { Routes } from '@angular/router';

/**
 * Back-office, chargé à la demande sous /admin. Les éditeurs reçoivent l'élément
 * à modifier par ?slug= : chaque page a une URL fixe, prérendue une seule fois.
 */
export const adminRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./admin-shell').then((m) => m.AdminShell),
    children: [
      { path: '', loadComponent: () => import('./dashboard').then((m) => m.AdminDashboard) },
      { path: 'missions', data: { type: 'missions' }, loadComponent: () => import('./content-list').then((m) => m.AdminContentList) },
      { path: 'missions/edit', loadComponent: () => import('./mission-editor').then((m) => m.AdminMissionEditor) },
      { path: 'projets', data: { type: 'projets' }, loadComponent: () => import('./content-list').then((m) => m.AdminContentList) },
      { path: 'projets/edit', loadComponent: () => import('./project-editor').then((m) => m.AdminProjectEditor) },
      { path: 'articles', data: { type: 'articles' }, loadComponent: () => import('./content-list').then((m) => m.AdminContentList) },
      { path: 'articles/edit', loadComponent: () => import('./article-editor').then((m) => m.AdminArticleEditor) },
      { path: 'messages', loadComponent: () => import('./messages').then((m) => m.AdminMessages) },
    ],
  },
];
