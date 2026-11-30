import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Observable } from 'rxjs';
import { API_URL } from '../content/config.generated';
import { Article, Mission, Project } from '../content/models';

/** Article tel que l'API d'administration le lit et l'écrit : métadonnées + Markdown. */
export type AdminArticle = Omit<Article, 'html'>;
export interface ArticleDetail {
  article: AdminArticle;
  content: string;
}

export type MessageStatus = 'NEW' | 'READ' | 'ARCHIVED';
export interface ContactMessage {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: MessageStatus;
}

const STORAGE_KEY = 'portfolio-admin-key';

/**
 * Accès à l'API d'administration (header X-Admin-Key).
 * La clé reste dans le sessionStorage de l'onglet : elle disparaît à sa fermeture.
 */
@Injectable({ providedIn: 'root' })
export class AdminApi {
  private readonly http = inject(HttpClient);
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));

  private readonly key = signal<string | null>(this.browser ? sessionStorage.getItem(STORAGE_KEY) : null);
  readonly connected = computed(() => !!this.key());

  /** Vérifie la clé auprès de l'API avant de la garder. */
  login(key: string): Observable<unknown> {
    const check = this.http.get(`${API_URL}/admin/messages`, { headers: this.headers(key) });
    return new Observable((subscriber) =>
      check.subscribe({
        next: (value) => {
          this.key.set(key);
          sessionStorage.setItem(STORAGE_KEY, key);
          subscriber.next(value);
          subscriber.complete();
        },
        error: (error) => subscriber.error(error),
      }),
    );
  }

  logout(): void {
    this.key.set(null);
    if (this.browser) {
      sessionStorage.removeItem(STORAGE_KEY);
    }
  }

  // --- Missions ---------------------------------------------------------------
  missions() {
    return this.http.get<Mission[]>(`${API_URL}/admin/missions`, { headers: this.headers() });
  }
  mission(slug: string) {
    return this.http.get<Mission>(`${API_URL}/admin/missions/${slug}`, { headers: this.headers() });
  }
  saveMission(m: Mission) {
    return this.http.put<Mission>(`${API_URL}/admin/missions/${m.slug}`, m, { headers: this.headers() });
  }
  deleteMission(slug: string) {
    return this.http.delete<void>(`${API_URL}/admin/missions/${slug}`, { headers: this.headers() });
  }

  // --- Projets ----------------------------------------------------------------
  projects() {
    return this.http.get<Project[]>(`${API_URL}/admin/projects`, { headers: this.headers() });
  }
  project(slug: string) {
    return this.http.get<Project>(`${API_URL}/admin/projects/${slug}`, { headers: this.headers() });
  }
  saveProject(p: Project) {
    return this.http.put<Project>(`${API_URL}/admin/projects/${p.slug}`, p, { headers: this.headers() });
  }
  deleteProject(slug: string) {
    return this.http.delete<void>(`${API_URL}/admin/projects/${slug}`, { headers: this.headers() });
  }

  // --- Articles ---------------------------------------------------------------
  articles() {
    return this.http.get<AdminArticle[]>(`${API_URL}/admin/articles`, { headers: this.headers() });
  }
  article(slug: string) {
    return this.http.get<ArticleDetail>(`${API_URL}/admin/articles/${slug}`, { headers: this.headers() });
  }
  saveArticle(a: ArticleDetail) {
    return this.http.put<ArticleDetail>(`${API_URL}/admin/articles/${a.article.slug}`, a, { headers: this.headers() });
  }
  deleteArticle(slug: string) {
    return this.http.delete<void>(`${API_URL}/admin/articles/${slug}`, { headers: this.headers() });
  }

  // --- Messages ---------------------------------------------------------------
  messages(status: MessageStatus) {
    return this.http.get<ContactMessage[]>(`${API_URL}/admin/messages`, { headers: this.headers(), params: { status } });
  }
  setMessageStatus(id: string, status: MessageStatus) {
    return this.http.patch<void>(`${API_URL}/admin/messages/${id}`, { status }, { headers: this.headers() });
  }

  private headers(key = this.key()): HttpHeaders {
    return new HttpHeaders({ 'X-Admin-Key': key ?? '' });
  }
}

/** Message lisible à partir d'une erreur de l'API (format ProblemDetail). */
export function errorMessage(error: unknown): string {
  if (error instanceof HttpErrorResponse) {
    if (error.status === 0) {
      return "L'API ne répond pas (réseau ou CORS).";
    }
    if (error.status === 401) {
      return "Clé d'administration invalide.";
    }
    const body = error.error as { detail?: string; errors?: Record<string, string> } | null;
    const fields = body?.errors ? Object.entries(body.errors).map(([f, m]) => `${f} : ${m}`).join(' · ') : '';
    return [body?.detail ?? `Erreur ${error.status}`, fields].filter(Boolean).join(' — ');
  }
  return 'Erreur inattendue.';
}

/** "a, b , c" -> ["a", "b", "c"] */
export function splitList(value: string): string[] {
  return value.split(',').map((s) => s.trim()).filter(Boolean);
}

/** Une entrée par ligne, lignes vides ignorées. */
export function splitLines(value: string): string[] {
  return value.split('\n').map((s) => s.trim()).filter(Boolean);
}

/** "titre de l'article" -> "titre-de-l-article" */
export function slugify(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}
