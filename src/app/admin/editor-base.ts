import { Directive, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { errorMessage } from './admin-api';

/** Styles communs aux formulaires du back-office. */
export const EDITOR_STYLES = `
  .head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 20px; }
  .head .h2 { margin: 0; }
  .form { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 18px 24px; }
  .field { display: flex; flex-direction: column; gap: 6px; }
  .field--wide { grid-column: 1 / -1; }
  .field label { font-size: 14px; color: var(--text-soft); }
  .hint { font-size: 12px; color: var(--muted); margin: 0; }
  textarea.input { resize: vertical; font-family: var(--font-body); line-height: 1.5; }
  textarea.mono { font-family: var(--font-mono); font-size: 14px; }
  .check { display: flex; align-items: center; gap: 10px; min-height: 44px; }
  .check input { width: 20px; height: 20px; accent-color: var(--accent); }
  .actions { grid-column: 1 / -1; display: flex; flex-wrap: wrap; align-items: center; gap: 12px; padding-top: 8px; }
  .ok { color: var(--accent); margin: 0; }
  .error { color: #ff9b8a; margin: 0; }
  .danger { border-color: #ff9b8a; color: #ff9b8a; }
`;

/**
 * Logique commune aux éditeurs : slug lu dans ?slug=, chargement, enregistrement
 * et suppression en deux temps (pas de boîte de dialogue bloquante).
 */
@Directive()
export abstract class EditorBase {
  protected readonly router = inject(Router);
  protected readonly slug = inject(ActivatedRoute).snapshot.queryParamMap.get('slug');
  protected readonly isNew = !this.slug;

  protected readonly loading = signal(!this.isNew);
  protected readonly saving = signal(false);
  protected readonly confirmDelete = signal(false);
  protected readonly message = signal('');
  protected readonly error = signal('');

  /** Chemin de la liste, ex. /admin/missions */
  protected abstract readonly listPath: string;

  protected load<T>(request: Observable<T>, apply: (value: T) => void): void {
    request.subscribe({
      next: (value) => {
        apply(value);
        this.loading.set(false);
      },
      error: (e) => {
        this.loading.set(false);
        this.error.set(errorMessage(e));
      },
    });
  }

  /** Le slug est l'identifiant : modifiable à la création seulement. */
  protected persist(request: Observable<unknown>): void {
    this.saving.set(true);
    this.error.set('');
    this.message.set('');
    request.subscribe({
      next: () => {
        this.saving.set(false);
        if (this.isNew) {
          this.router.navigate([this.listPath]);
          return;
        }
        this.message.set('Enregistré ✓ — visible sur le site au prochain « Publier le site ».');
      },
      error: (e) => {
        this.saving.set(false);
        this.error.set(errorMessage(e));
      },
    });
  }

  protected remove(request: Observable<unknown>): void {
    if (!this.confirmDelete()) {
      this.confirmDelete.set(true);
      return;
    }
    request.subscribe({
      next: () => this.router.navigate([this.listPath]),
      error: (e) => this.error.set(errorMessage(e)),
    });
  }
}
