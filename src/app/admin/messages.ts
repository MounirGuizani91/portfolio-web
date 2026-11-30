import { Component, inject, signal } from '@angular/core';
import { AdminApi, ContactMessage, MessageStatus, errorMessage } from './admin-api';

const TABS: { status: MessageStatus; label: string }[] = [
  { status: 'NEW', label: 'Nouveaux' },
  { status: 'READ', label: 'Lus' },
  { status: 'ARCHIVED', label: 'Archivés' },
];

/** Boîte de réception du formulaire de contact. */
@Component({
  selector: 'app-admin-messages',
  template: `
    <h1 class="h2">Messages</h1>
    <div class="chips" role="tablist" aria-label="Statut des messages">
      @for (t of tabs; track t.status) {
        <button type="button" role="tab" class="chip" [class.chip--active]="status() === t.status"
                [attr.aria-selected]="status() === t.status" (click)="show(t.status)">{{ t.label }}</button>
      }
    </div>
    @if (error()) { <p class="error" role="alert">{{ error() }}</p> }
    @if (messages(); as list) {
      @for (m of list; track m.id) {
        <article class="card message">
          <div class="meta">
            <span class="strong">{{ m.name }}</span>
            <a [href]="'mailto:' + m.email + '?subject=' + encode('Re: ' + (m.subject || 'votre message'))">{{ m.email }}</a>
            <span class="muted small mono">{{ date(m.createdAt) }}</span>
          </div>
          @if (m.subject) { <p class="strong">{{ m.subject }}</p> }
          <p class="soft body">{{ m.message }}</p>
          <div class="buttons">
            @if (m.status !== 'READ') { <button type="button" class="btn" (click)="move(m, 'READ')">Marquer comme lu</button> }
            @if (m.status !== 'ARCHIVED') { <button type="button" class="btn" (click)="move(m, 'ARCHIVED')">Archiver</button> }
            @if (m.status !== 'NEW') { <button type="button" class="btn" (click)="move(m, 'NEW')">Remettre en nouveau</button> }
          </div>
        </article>
      } @empty {
        <p class="muted">Aucun message.</p>
      }
    } @else if (!error()) {
      <p class="muted">Chargement…</p>
    }
  `,
  styles: `
    .message { margin-bottom: 16px; }
    .meta { display: flex; flex-wrap: wrap; align-items: baseline; gap: 8px 16px; }
    .body { white-space: pre-line; }
    .buttons { display: flex; flex-wrap: wrap; gap: 8px; }
    .error { color: #ff9b8a; }
  `,
})
export class AdminMessages {
  private readonly api = inject(AdminApi);
  protected readonly tabs = TABS;
  protected readonly status = signal<MessageStatus>('NEW');
  protected readonly messages = signal<ContactMessage[] | null>(null);
  protected readonly error = signal('');
  protected readonly encode = encodeURIComponent;

  constructor() {
    this.show('NEW');
  }

  protected show(status: MessageStatus): void {
    this.status.set(status);
    this.messages.set(null);
    this.error.set('');
    this.api.messages(status).subscribe({
      next: (list) => this.messages.set(list),
      error: (e) => this.error.set(errorMessage(e)),
    });
  }

  protected move(message: ContactMessage, status: MessageStatus): void {
    this.api.setMessageStatus(message.id, status).subscribe({
      next: () => this.messages.update((list) => (list ?? []).filter((m) => m.id !== message.id)),
      error: (e) => this.error.set(errorMessage(e)),
    });
  }

  protected date(iso: string): string {
    return new Date(iso).toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' });
  }
}
