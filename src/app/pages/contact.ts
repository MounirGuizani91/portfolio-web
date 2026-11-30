import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { DOCUMENT } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { API_URL } from '../content/config.generated';
import { I18n } from '../i18n/i18n';
import { SeoService } from '../shared/seo.service';

type State = 'idle' | 'sending' | 'sent' | 'error' | 'limited';
type Intent = 'mission' | 'job' | 'tech' | 'other';
type Step = 0 | 1 | 2;

const EMAIL = 'mounirguizani91@gmail.com';
const GITHUB = 'https://github.com/MounirGuizani91';
const LINKEDIN = 'https://www.linkedin.com/in/mounirguizani/';
const MAX = 5000;

const COPY = {
  fr: {
    title: 'Me contacter',
    lead: 'Trois petites étapes, moins d’une minute. Je réponds sous 48 h.',
    direct: 'Vous préférez en direct ?',
    copy: 'Copier',
    copied: 'Copié ✓',
    reply: 'Réponse sous 48 h, en français ou en anglais.',
    step: (n: number) => `Étape ${n} / 3`,
    q: ['De quoi voulez-vous parler ?', 'Dites-m’en un peu plus', 'Où puis-je vous répondre ?'],
    intents: { mission: 'Une mission', job: 'Un poste', tech: 'Une question technique', other: 'Autre chose' } as Record<Intent, string>,
    intentIcons: { mission: '🚀', job: '💼', tech: '🛠️', other: '💬' } as Record<Intent, string>,
    placeholders: {
      mission: 'Le contexte, la stack, la durée et la date de démarrage envisagée…',
      job: "Le poste, l'équipe, la stack et le mode de travail (sur site, hybride, remote)…",
      tech: 'Votre question, avec un peu de contexte (versions, erreur, ce que vous avez essayé)…',
      other: 'Votre message…',
    } as Record<Intent, string>,
    name: 'Votre nom',
    email: 'Votre e-mail',
    nameError: 'Indiquez votre nom.',
    emailError: 'Adresse e-mail invalide.',
    messageHint: (n: number) => (n < 10 ? `Encore ${10 - n} caractère${10 - n > 1 ? 's' : ''} minimum` : 'Parfait ✓'),
    next: 'Continuer',
    back: '← Retour',
    edit: 'modifier',
    enter: 'Ctrl + Entrée pour continuer',
    send: 'Envoyer le message',
    sending: 'Envoi…',
    error: "L'envoi a échoué. Réessayez dans un instant, ou écrivez-moi directement par e-mail.",
    limited: "Trop de messages aujourd'hui depuis votre connexion. Écrivez-moi directement par e-mail.",
    sentTitle: 'Message bien reçu',
    sentText: (name: string) => `Merci ${name} ! Je vous réponds sous 48 h à l'adresse indiquée.`,
    another: 'Envoyer un autre message',
    seo: 'Me contacter pour une mission, un poste ou une question technique.',
  },
  en: {
    title: 'Contact me',
    lead: 'Three quick steps, under a minute. I reply within 48 hours.',
    direct: 'Prefer direct contact?',
    copy: 'Copy',
    copied: 'Copied ✓',
    reply: 'Reply within 48 hours, in English or French.',
    step: (n: number) => `Step ${n} / 3`,
    q: ['What would you like to talk about?', 'Tell me a bit more', 'Where can I reply?'],
    intents: { mission: 'A mission', job: 'A job', tech: 'A technical question', other: 'Something else' } as Record<Intent, string>,
    intentIcons: { mission: '🚀', job: '💼', tech: '🛠️', other: '💬' } as Record<Intent, string>,
    placeholders: {
      mission: 'The context, the stack, the duration and the expected start date…',
      job: 'The role, the team, the stack and the way of working (on-site, hybrid, remote)…',
      tech: 'Your question, with some context (versions, error, what you tried)…',
      other: 'Your message…',
    } as Record<Intent, string>,
    name: 'Your name',
    email: 'Your email',
    nameError: 'Please enter your name.',
    emailError: 'Invalid email address.',
    messageHint: (n: number) => (n < 10 ? `${10 - n} more character${10 - n > 1 ? 's' : ''} at least` : 'Perfect ✓'),
    next: 'Continue',
    back: '← Back',
    edit: 'edit',
    enter: 'Ctrl + Enter to continue',
    send: 'Send the message',
    sending: 'Sending…',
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
      <div class="panel">
        @if (state() === 'sent') {
          <div class="sent" role="status">
            <p class="mono small accent">HTTP/2 202 Accepted</p>
            <p class="h3">{{ t().sentTitle }} ✓</p>
            <p class="soft">{{ t().sentText(sentName()) }}</p>
            <button type="button" class="btn" (click)="reset()">{{ t().another }}</button>
          </div>
        } @else {
          <!-- Progression -->
          <div class="progress" aria-hidden="true">
            @for (s of [0, 1, 2]; track s) {
              <span class="progress__seg" [class.progress__seg--done]="s <= step()"></span>
            }
          </div>
          <p class="mono small muted">{{ t().step(step() + 1) }}</p>

          <!-- Récapitulatif des étapes passées -->
          @if (step() > 0) {
            <ul class="recap">
              <li>
                <span class="ok">✓</span> {{ t().intentIcons[intent()] }} {{ t().intents[intent()] }}
                <button type="button" class="recap__edit" (click)="go(0)">{{ t().edit }}</button>
              </li>
              @if (step() > 1) {
                <li>
                  <span class="ok">✓</span> <span class="recap__msg">« {{ excerpt() }} »</span>
                  <button type="button" class="recap__edit" (click)="go(1)">{{ t().edit }}</button>
                </li>
              }
            </ul>
          }

          <form class="form" [formGroup]="form" (ngSubmit)="submit()" novalidate>
            @switch (step()) {
              @case (0) {
                <fieldset class="step">
                  <legend class="h3 q">{{ t().q[0] }}</legend>
                  <div class="intents">
                    @for (i of intents; track i) {
                      <button type="button" class="intent" [class.intent--on]="intent() === i" [attr.aria-pressed]="intent() === i" (click)="pick(i)">
                        <span class="intent__icon" aria-hidden="true">{{ t().intentIcons[i] }}</span>
                        <span>{{ t().intents[i] }}</span>
                        <span class="intent__go accent" aria-hidden="true">→</span>
                      </button>
                    }
                  </div>
                </fieldset>
              }
              @case (1) {
                <div class="step">
                  <label for="message" class="h3 q">{{ t().q[1] }}</label>
                  <textarea id="message" class="input" rows="7" formControlName="message"
                            [placeholder]="t().placeholders[intent()]" (keydown.control.enter)="next($event)" (keydown.meta.enter)="next($event)"></textarea>
                  <div class="hint-row">
                    <span class="small" [class.ok]="length() >= 10" [class.muted]="length() < 10">{{ t().messageHint(length()) }}</span>
                    <span class="mono small muted">{{ length() }} / {{ max }}</span>
                  </div>
                  <div class="nav">
                    <button type="button" class="btn btn--ghost" (click)="go(0)">{{ t().back }}</button>
                    <button type="submit" class="btn btn--primary" [disabled]="length() < 10">{{ t().next }} →</button>
                    <span class="mono small muted kbd">{{ t().enter }}</span>
                  </div>
                </div>
              }
              @case (2) {
                <div class="step">
                  <p class="h3 q">{{ t().q[2] }}</p>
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

                  <!-- Champ piège : invisible pour un humain, rempli par les robots -->
                  <input class="trap" tabindex="-1" autocomplete="off" aria-hidden="true" formControlName="website" />

                  @if (state() === 'error') { <p class="error" role="alert">{{ t().error }}</p> }
                  @if (state() === 'limited') { <p class="error" role="alert">{{ t().limited }}</p> }

                  <div class="nav">
                    <button type="button" class="btn btn--ghost" (click)="go(1)">{{ t().back }}</button>
                    <button type="submit" class="btn btn--primary" [disabled]="state() === 'sending'">
                      {{ state() === 'sending' ? t().sending : t().send + ' →' }}
                    </button>
                  </div>
                </div>
              }
            }
          </form>
        }
      </div>

      <!-- Canaux directs -->
      <aside class="direct">
        <p class="eyebrow accent">{{ t().direct }}</p>
        <div class="channel">
          <span class="mono small muted">email</span>
          <a class="channel__value" [href]="'mailto:' + email">{{ email }}</a>
          <button type="button" class="btn btn--small mono" (click)="copyEmail()">{{ copied() ? t().copied : t().copy }}</button>
        </div>
        <div class="channel">
          <span class="mono small muted">linkedin</span>
          <a class="channel__value" [href]="linkedin" target="_blank" rel="noopener">linkedin.com/in/mounirguizani</a>
        </div>
        <div class="channel">
          <span class="mono small muted">github</span>
          <a class="channel__value" [href]="github" target="_blank" rel="noopener">github.com/MounirGuizani91</a>
        </div>
        <p class="small soft reply"><span class="dot" aria-hidden="true"></span>{{ t().reply }}</p>
      </aside>
    </section>
  `,
  styles: `
    .layout { display: flex; flex-wrap: wrap; gap: 32px; align-items: flex-start; }
    .panel { flex: 999 1 520px; border: 1px solid var(--border-strong); background: var(--surface); border-radius: 18px; padding: 28px; display: flex; flex-direction: column; gap: 14px; min-height: 380px; }
    .panel > p { margin: 0; }
    .progress { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
    .progress__seg { height: 4px; border-radius: 99px; background: var(--border); transition: background 0.3s; }
    .progress__seg--done { background: var(--accent); }
    .recap { list-style: none; margin: 0; padding: 12px 14px; border-radius: 12px; background: var(--bg-raised); display: flex; flex-direction: column; gap: 6px; font-size: 14px; color: var(--text-soft); }
    .recap li { display: flex; align-items: center; gap: 8px; min-width: 0; }
    .recap__msg { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }
    .recap__edit { margin-left: auto; background: none; border: 0; color: var(--accent-2); font: inherit; font-size: 13px; cursor: pointer; padding: 4px; flex: 0 0 auto; }
    .form { display: flex; flex-direction: column; }
    .step { border: 0; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 14px; animation: slide 0.25s ease-out both; }
    .q { margin: 0 0 4px; padding: 0; font-size: 22px; }
    .intents { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px; }
    .intent { display: flex; align-items: center; gap: 12px; min-height: 60px; padding: 14px 16px; border-radius: 12px; border: 1px solid var(--border-strong); background: var(--bg-raised); color: var(--text); font: inherit; font-weight: 600; text-align: left; cursor: pointer; transition: border-color 0.2s, transform 0.2s; }
    .intent:hover, .intent--on { border-color: var(--accent); transform: translateY(-1px); }
    .intent__icon { font-size: 20px; }
    .intent__go { margin-left: auto; opacity: 0; transition: opacity 0.2s; }
    .intent:hover .intent__go, .intent--on .intent__go { opacity: 1; }
    textarea { resize: vertical; min-height: 170px; }
    .hint-row { display: flex; justify-content: space-between; gap: 12px; }
    .row { display: flex; flex-wrap: wrap; gap: 16px; }
    .field { flex: 1 1 220px; display: flex; flex-direction: column; gap: 6px; }
    .label { font-size: 14px; color: var(--text-soft); }
    .nav { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin-top: 4px; }
    .btn--ghost { background: transparent; border-color: transparent; color: var(--muted); }
    .btn--ghost:hover { color: var(--text); }
    .kbd { margin-left: auto; }
    .error { color: #ff9b8a; font-size: 14px; margin: 0; }
    .ok { color: var(--accent); }
    .trap { position: absolute; left: -10000px; width: 1px; height: 1px; opacity: 0; }
    button[disabled] { opacity: 0.5; cursor: not-allowed; }
    .sent { display: flex; flex-direction: column; gap: 12px; align-items: flex-start; animation: slide 0.3s ease-out both; }
    .sent p { margin: 0; }
    .direct { flex: 1 1 260px; display: flex; flex-direction: column; gap: 14px; }
    .direct .eyebrow { margin: 0; }
    .channel { display: flex; flex-direction: column; gap: 6px; padding: 14px 16px; border: 1px solid var(--border); border-radius: 12px; background: var(--surface); }
    .channel__value { color: var(--text); font-weight: 600; overflow-wrap: anywhere; }
    .btn--small { align-self: flex-start; min-height: 32px; padding: 4px 12px; font-size: 12px; }
    .reply { display: flex; align-items: center; gap: 8px; margin: 0; }
    .dot { width: 8px; height: 8px; border-radius: 50%; background: var(--accent); flex: 0 0 auto; }
    @keyframes slide { from { opacity: 0; transform: translateX(12px); } to { opacity: 1; transform: none; } }
    @media (prefers-reduced-motion: reduce) { .step, .sent { animation: none; } }
  `,
})
export class Contact {
  private readonly http = inject(HttpClient);
  private readonly i18n = inject(I18n);
  private readonly document = inject(DOCUMENT);

  protected readonly t = computed(() => COPY[this.i18n.lang()]);
  protected readonly email = EMAIL;
  protected readonly github = GITHUB;
  protected readonly linkedin = LINKEDIN;
  protected readonly max = MAX;
  protected readonly intents: Intent[] = ['mission', 'job', 'tech', 'other'];
  protected readonly intent = signal<Intent>('mission');
  protected readonly step = signal<Step>(0);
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
  protected readonly length = computed(() => this.message().trim().length);
  protected readonly excerpt = computed(() => {
    const m = this.message().trim();
    return m.length > 60 ? `${m.slice(0, 60)}…` : m;
  });

  constructor() {
    inject(SeoService).set(this.t().title, this.t().seo);
  }

  /** Choix du motif : passe directement à l'étape suivante. */
  protected pick(intent: Intent): void {
    this.intent.set(intent);
    this.go(1);
  }

  protected go(step: Step): void {
    this.step.set(step);
    // Focus sur le premier champ de l'étape, une fois affichée
    const target = step === 1 ? 'message' : step === 2 ? 'name' : null;
    if (target) {
      setTimeout(() => this.document.getElementById(target)?.focus());
    }
  }

  protected next(event: Event): void {
    event.preventDefault();
    this.submit();
  }

  /** Entrée / bouton principal : étape suivante, ou envoi à la dernière étape. */
  protected submit(): void {
    if (this.step() === 1) {
      if (this.length() >= 10) {
        this.go(2);
      } else {
        this.form.controls.message.markAsTouched();
      }
      return;
    }
    if (this.step() === 2) {
      this.send();
    }
  }

  /** Champ à signaler en erreur (après une saisie ou une tentative d'envoi). */
  protected invalid(name: 'name' | 'email'): boolean {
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

  private send(): void {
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
        this.sentName.set(value.name.trim().split(' ')[0]);
        this.state.set('sent');
      },
      error: (e: HttpErrorResponse) => this.state.set(e.status === 429 ? 'limited' : 'error'),
    });
  }

  protected reset(): void {
    this.form.reset();
    this.intent.set('mission');
    this.step.set(0);
    this.state.set('idle');
  }
}
