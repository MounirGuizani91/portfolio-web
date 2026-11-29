import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { API_URL } from '../content/config.generated';
import { I18n } from '../i18n/i18n';
import { SeoService } from '../shared/seo.service';

type State = 'idle' | 'sending' | 'sent' | 'error' | 'limited';
type Intent = 'mission' | 'job' | 'tech' | 'other';

const EMAIL = 'mounirguizani91@gmail.com';
const GITHUB = 'https://github.com/MounirGuizani91';
const MAX = 5000;

const COPY = {
  fr: {
    title: 'Me contacter',
    lead: 'Une mission, un poste, une question technique : je réponds sous 48 h.',
    direct: 'En direct',
    copy: 'Copier',
    copied: 'Copié ✓',
    reply: 'Réponse sous 48 h, en français ou en anglais.',
    why: 'Vous me contactez pour…',
    intents: { mission: 'Une mission', job: 'Un poste', tech: 'Une question technique', other: 'Autre chose' } as Record<Intent, string>,
    placeholders: {
      mission: 'Le contexte, la stack, la durée et la date de démarrage envisagée…',
      job: "Le poste, l'équipe, la stack et le mode de travail (sur site, hybride, remote)…",
      tech: 'Votre question, avec un peu de contexte (versions, erreur, ce que vous avez essayé)…',
      other: 'Votre message…',
    } as Record<Intent, string>,
    name: 'Nom',
    email: 'E-mail',
    message: 'Message',
    nameError: 'Indiquez votre nom.',
    emailError: 'Adresse e-mail invalide.',
    messageError: '10 caractères minimum.',
    send: 'Envoyer',
    sending: 'Envoi…',
    shortcut: 'ou Ctrl + Entrée',
    error: "L'envoi a échoué. Réessayez dans un instant, ou écrivez-moi directement par e-mail.",
    limited: "Trop de messages aujourd'hui depuis votre connexion. Écrivez-moi directement par e-mail.",
    sentTitle: 'Message bien reçu',
    sentText: (name: string) => `Merci ${name} ! Je vous réponds sous 48 h à l'adresse indiquée.`,
    another: 'Envoyer un autre message',
    seo: 'Me contacter pour une mission, un poste ou une question technique.',
  },
  en: {
    title: 'Contact me',
    lead: 'A mission, a job, a technical question: I reply within 48 hours.',
    direct: 'Direct',
    copy: 'Copy',
    copied: 'Copied ✓',
    reply: 'Reply within 48 hours, in English or French.',
    why: "You're reaching out about…",
    intents: { mission: 'A mission', job: 'A job', tech: 'A technical question', other: 'Something else' } as Record<Intent, string>,
    placeholders: {
      mission: 'The context, the stack, the duration and the expected start date…',
      job: 'The role, the team, the stack and the way of working (on-site, hybrid, remote)…',
      tech: 'Your question, with some context (versions, error, what you tried)…',
      other: 'Your message…',
    } as Record<Intent, string>,
    name: 'Name',
    email: 'Email',
    message: 'Message',
    nameError: 'Please enter your name.',
    emailError: 'Invalid email address.',
    messageError: '10 characters minimum.',
    send: 'Send',
    sending: 'Sending…',
    shortcut: 'or Ctrl + Enter',
    error: 'Sending failed. Please try again in a moment, or email me directly.',
    limited: 'Too many messages today from your connection. Please email me directly.',
    sentTitle: 'Message received',
    sentText: (name: string) => `Thanks ${name}! I'll get back to you within 48 hours at the address you gave.`,
    another: 'Send another message',
    seo: 'Contact me about a mission, a job or a technical question.',
  },
};

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  template: `
    <section class="container page-head">
      <p class="mono accent">$ ssh contact</p>
      <h1 class="display">{{ t().title }}</h1>
      <p class="lead">{{ t().lead }}</p>
    </section>

    <section class="container layout">
      <!-- Canaux directs -->
      <aside class="direct">
        <p class="eyebrow accent">{{ t().direct }}</p>
        <div class="channel">
          <span class="mono small muted">email</span>
          <a class="channel__value" [href]="'mailto:' + email">{{ email }}</a>
          <button type="button" class="btn btn--small mono" (click)="copyEmail()">{{ copied() ? t().copied : t().copy }}</button>
        </div>
        <div class="channel">
          <span class="mono small muted">github</span>
          <a class="channel__value" [href]="github" target="_blank" rel="noopener">github.com/MounirGuizani91</a>
        </div>
        <p class="small soft reply"><span class="dot" aria-hidden="true"></span>{{ t().reply }}</p>
      </aside>

      <!-- Formulaire -->
      <div class="panel">
        @if (state() === 'sent') {
          <div class="sent" role="status">
            <p class="mono small accent">HTTP/2 202 Accepted</p>
            <p class="h3">{{ t().sentTitle }} ✓</p>
            <p class="soft">{{ t().sentText(sentName()) }}</p>
            <button type="button" class="btn" (click)="reset()">{{ t().another }}</button>
          </div>
        } @else {
          <form class="form" [formGroup]="form" (ngSubmit)="send()" (keydown.control.enter)="send()" (keydown.meta.enter)="send()" novalidate>
            <fieldset class="intents">
              <legend class="label">{{ t().why }}</legend>
              <div class="chips">
                @for (i of intents; track i) {
                  <button type="button" class="chip" [class.chip--active]="intent() === i" [attr.aria-pressed]="intent() === i"
                          (click)="intent.set(i)">{{ t().intents[i] }}</button>
                }
              </div>
            </fieldset>

            <div class="row">
              <div class="field">
                <label for="name" class="label">{{ t().name }}</label>
                <input id="name" class="input" formControlName="name" autocomplete="name" required
                       [attr.aria-invalid]="invalid('name')" [attr.aria-describedby]="invalid('name') ? 'name-error' : null" />
                @if (invalid('name')) { <p class="error" id="name-error">{{ t().nameError }}</p> }
              </div>
              <div class="field">
                <label for="email" class="label">{{ t().email }}</label>
                <input id="email" class="input" type="email" formControlName="email" autocomplete="email" required
                       [attr.aria-invalid]="invalid('email')" [attr.aria-describedby]="invalid('email') ? 'email-error' : null" />
                @if (invalid('email')) { <p class="error" id="email-error">{{ t().emailError }}</p> }
              </div>
            </div>

            <div class="field">
              <div class="label-row">
                <label for="message" class="label">{{ t().message }}</label>
                <span class="mono small muted" aria-hidden="true">{{ length() }} / {{ max }}</span>
              </div>
              <textarea id="message" class="input" rows="7" formControlName="message" required
                        [placeholder]="t().placeholders[intent()]"
                        [attr.aria-invalid]="invalid('message')"
                        [attr.aria-describedby]="invalid('message') ? 'message-error' : null"></textarea>
              @if (invalid('message')) { <p class="error" id="message-error">{{ t().messageError }}</p> }
            </div>

            <!-- Champ piège : invisible pour un humain, rempli par les robots -->
            <div class="trap" aria-hidden="true">
              <label for="website">Website</label>
              <input id="website" tabindex="-1" autocomplete="off" formControlName="website" />
            </div>

            @if (state() === 'error') { <p class="error" role="alert">{{ t().error }}</p> }
            @if (state() === 'limited') { <p class="error" role="alert">{{ t().limited }}</p> }

            <div class="submit">
              <button type="submit" class="btn btn--primary" [disabled]="state() === 'sending'">
                {{ state() === 'sending' ? t().sending : t().send + ' →' }}
              </button>
              <span class="mono small muted">{{ t().shortcut }}</span>
            </div>
          </form>
        }
      </div>
    </section>
  `,
  styles: `
    .layout { display: flex; flex-wrap: wrap-reverse; gap: 32px; align-items: flex-start; }
    .direct { flex: 1 1 260px; display: flex; flex-direction: column; gap: 16px; }
    .direct .eyebrow { margin: 0; }
    .channel { display: flex; flex-direction: column; gap: 6px; padding: 14px 16px; border: 1px solid var(--border); border-radius: 12px; background: var(--surface); }
    .channel__value { color: var(--text); font-weight: 600; overflow-wrap: anywhere; }
    .btn--small { align-self: flex-start; min-height: 32px; padding: 4px 12px; font-size: 12px; }
    .reply { display: flex; align-items: center; gap: 8px; margin: 0; }
    .dot { width: 8px; height: 8px; border-radius: 50%; background: var(--accent); flex: 0 0 auto; }
    .panel { flex: 999 1 480px; border: 1px solid var(--border-strong); background: var(--surface); border-radius: 16px; padding: 24px; }
    .form { display: flex; flex-direction: column; gap: 20px; }
    .intents { border: 0; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 10px; }
    .row { display: flex; flex-wrap: wrap; gap: 16px; }
    .row .field { flex: 1 1 220px; }
    .field { display: flex; flex-direction: column; gap: 6px; }
    .label { font-size: 14px; color: var(--text-soft); padding: 0; }
    .label-row { display: flex; justify-content: space-between; align-items: baseline; }
    textarea { resize: vertical; min-height: 160px; }
    .error { color: #ff9b8a; font-size: 14px; margin: 0; }
    .trap { position: absolute; left: -10000px; width: 1px; height: 1px; overflow: hidden; }
    .submit { display: flex; flex-wrap: wrap; align-items: center; gap: 14px; }
    button[disabled] { opacity: 0.6; cursor: wait; }
    .sent { display: flex; flex-direction: column; gap: 12px; align-items: flex-start; }
    .sent p { margin: 0; }
  `,
})
export class Contact {
  private readonly http = inject(HttpClient);
  private readonly i18n = inject(I18n);

  protected readonly t = computed(() => COPY[this.i18n.lang()]);
  protected readonly email = EMAIL;
  protected readonly github = GITHUB;
  protected readonly max = MAX;
  protected readonly intents: Intent[] = ['mission', 'job', 'tech', 'other'];
  protected readonly intent = signal<Intent>('mission');
  protected readonly state = signal<State>('idle');
  protected readonly copied = signal(false);
  protected readonly sentName = signal('');

  protected readonly form = inject(FormBuilder).nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(MAX)]],
    website: [''],
  });

  private readonly message = toSignal(this.form.controls.message.valueChanges, { initialValue: '' });
  protected readonly length = computed(() => this.message().length);

  constructor() {
    inject(SeoService).set(this.t().title, this.t().seo);
  }

  /** Champ à signaler en erreur (après une saisie ou une tentative d'envoi). */
  protected invalid(name: 'name' | 'email' | 'message'): boolean {
    const control = this.form.controls[name];
    return control.touched && control.invalid;
  }

  protected async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(EMAIL);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    } catch {
      // Presse-papiers indisponible : le lien mailto reste utilisable
    }
  }

  protected send(): void {
    if (this.state() === 'sending') {
      return;
    }
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const value = this.form.getRawValue();
    this.state.set('sending');
    // Le sujet est déduit du motif choisi : un champ de moins à remplir
    const body = { ...value, subject: COPY.fr.intents[this.intent()] };
    this.http.post(`${API_URL}/contact`, body).subscribe({
      next: () => {
        this.sentName.set(value.name.split(' ')[0]);
        this.state.set('sent');
      },
      error: (e: HttpErrorResponse) => this.state.set(e.status === 429 ? 'limited' : 'error'),
    });
  }

  protected reset(): void {
    this.form.reset();
    this.state.set('idle');
  }
}
