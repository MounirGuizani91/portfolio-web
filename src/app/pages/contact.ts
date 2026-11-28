import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { API_URL } from '../content/config.generated';
import { SeoService } from '../shared/seo.service';

type State = 'idle' | 'sending' | 'sent' | 'error' | 'limited';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  template: `
    <section class="container page-head reading">
      <p class="mono accent">$ ssh contact</p>
      <h1 class="display">Me contacter</h1>
      <p class="lead">Une mission, un poste, une question technique : je réponds sous 48 h.</p>

      @if (state() === 'sent') {
        <div class="card notice" role="status">
          <p class="strong">Message envoyé ✓</p>
          <p class="soft">Merci ! Je reviens vers vous rapidement.</p>
        </div>
      } @else {
        <form class="form" [formGroup]="form" (ngSubmit)="send()" novalidate>
          <div class="field">
            <label for="name">Nom</label>
            <input id="name" class="input" formControlName="name" autocomplete="name" required
                   [attr.aria-invalid]="invalid('name')" [attr.aria-describedby]="invalid('name') ? 'name-error' : null" />
            @if (invalid('name')) {
              <p class="error" id="name-error">Indiquez votre nom.</p>
            }
          </div>
          <div class="field">
            <label for="email">E-mail</label>
            <input id="email" class="input" type="email" formControlName="email" autocomplete="email" required
                   [attr.aria-invalid]="invalid('email')" [attr.aria-describedby]="invalid('email') ? 'email-error' : null" />
            @if (invalid('email')) {
              <p class="error" id="email-error">Adresse e-mail invalide.</p>
            }
          </div>
          <div class="field">
            <label for="subject">Sujet</label>
            <input id="subject" class="input" formControlName="subject" />
          </div>
          <div class="field">
            <label for="message">Message</label>
            <textarea id="message" class="input" rows="7" formControlName="message" required
                      [attr.aria-invalid]="invalid('message')"
                      [attr.aria-describedby]="invalid('message') ? 'message-error' : null"></textarea>
            @if (invalid('message')) {
              <p class="error" id="message-error">10 caractères minimum.</p>
            }
          </div>

          <!-- Champ piège : invisible pour un humain, rempli par les robots -->
          <div class="trap" aria-hidden="true">
            <label for="website">Site web</label>
            <input id="website" tabindex="-1" autocomplete="off" formControlName="website" />
          </div>

          @if (state() === 'error') {
            <p class="error" role="alert">L'envoi a échoué. Réessayez dans un instant.</p>
          }
          @if (state() === 'limited') {
            <p class="error" role="alert">Trop de messages aujourd'hui depuis votre connexion. Réessayez demain.</p>
          }

          <button type="submit" class="btn btn--primary" [disabled]="state() === 'sending'">
            {{ state() === 'sending' ? 'Envoi…' : 'Envoyer' }}
          </button>
        </form>
      }
    </section>
  `,
  styles: `
    .reading { max-width: 720px; }
    .form { display: flex; flex-direction: column; gap: 18px; margin-top: 16px; }
    .field { display: flex; flex-direction: column; gap: 6px; }
    .field label { font-size: 14px; color: var(--text-soft); }
    .error { color: #ff9b8a; font-size: 14px; margin: 0; }
    .trap { position: absolute; left: -10000px; width: 1px; height: 1px; overflow: hidden; }
    .notice { margin-top: 16px; }
    button[disabled] { opacity: 0.6; cursor: wait; }
  `,
})
export class Contact {
  private readonly http = inject(HttpClient);

  protected readonly state = signal<State>('idle');
  protected readonly form = inject(FormBuilder).nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email]],
    subject: ['', [Validators.maxLength(200)]],
    message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(5000)]],
    website: [''],
  });

  constructor() {
    inject(SeoService).set('Contact', 'Me contacter pour une mission, un poste ou une question technique.');
  }

  /** Champ à signaler en erreur (après une saisie ou une tentative d'envoi). */
  protected invalid(name: 'name' | 'email' | 'message'): boolean {
    const control = this.form.controls[name];
    return control.touched && control.invalid;
  }

  protected send(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.state.set('sending');
    this.http.post(`${API_URL}/contact`, this.form.getRawValue()).subscribe({
      next: () => this.state.set('sent'),
      error: (e: HttpErrorResponse) => this.state.set(e.status === 429 ? 'limited' : 'error'),
    });
  }
}
