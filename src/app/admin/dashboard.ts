import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { AdminApi, errorMessage } from './admin-api';
import { PUBLISH_URL } from './admin-shell';

interface Counts {
  missions: number;
  missionDrafts: number;
  projects: number;
  articles: number;
  articleDrafts: number;
  newMessages: number;
}

@Component({
  selector: 'app-admin-dashboard',
  imports: [RouterLink],
  template: `
    <h1 class="h2">Tableau de bord</h1>
    @if (error()) { <p class="error" role="alert">{{ error() }}</p> }
    @if (counts(); as c) {
      <div class="cards">
        <a class="card" routerLink="/admin/missions">
          <p class="eyebrow">Missions</p>
          <p class="stat accent">{{ c.missions }}</p>
          <p class="muted small">dont {{ c.missionDrafts }} brouillon(s)</p>
        </a>
        <a class="card" routerLink="/admin/projets">
          <p class="eyebrow">Projets</p>
          <p class="stat">{{ c.projects }}</p>
        </a>
        <a class="card" routerLink="/admin/articles">
          <p class="eyebrow">Articles</p>
          <p class="stat">{{ c.articles }}</p>
          <p class="muted small">dont {{ c.articleDrafts }} brouillon(s)</p>
        </a>
        <a class="card" routerLink="/admin/messages">
          <p class="eyebrow">Nouveaux messages</p>
          <p class="stat" [class.accent]="c.newMessages > 0">{{ c.newMessages }}</p>
        </a>
      </div>
    } @else if (!error()) {
      <p class="muted">Chargement…</p>
    }
    <div class="card note">
      <p class="strong">Comment publier ?</p>
      <p class="soft">
        Le site est prérendu : une modification enregistrée ici est visible sur l'API tout de suite,
        et sur le site après sa reconstruction. Clique sur <a [href]="publishUrl" target="_blank" rel="noopener">Publier le site</a>,
        puis sur « Run workflow ».
      </p>
    </div>
  `,
  styles: `
    .stat { font-family: var(--font-display); font-weight: 700; font-size: 40px; margin: 4px 0 0; }
    .note { margin-top: 28px; }
    .error { color: #ff9b8a; }
  `,
})
export class AdminDashboard {
  private readonly api = inject(AdminApi);
  protected readonly publishUrl = PUBLISH_URL;
  protected readonly counts = signal<Counts | null>(null);
  protected readonly error = signal('');

  constructor() {
    forkJoin({
      missions: this.api.missions(),
      projects: this.api.projects(),
      articles: this.api.articles(),
      messages: this.api.messages('NEW'),
    }).subscribe({
      next: (r) =>
        this.counts.set({
          missions: r.missions.length,
          missionDrafts: r.missions.filter((m) => !m.published).length,
          projects: r.projects.length,
          articles: r.articles.length,
          articleDrafts: r.articles.filter((a) => !a.published).length,
          newMessages: r.messages.length,
        }),
      error: (e) => this.error.set(errorMessage(e)),
    });
  }
}
