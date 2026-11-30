import { DOCUMENT } from '@angular/common';
import {
  Component,
  computed,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import { ContentService } from '../content/content.service';
import { I18n } from '../i18n/i18n';

const COPY = {
  fr: {
    welcome: 'Bienvenue. Tapez "help" pour la liste des commandes.',
    close: 'Fermer le terminal',
    input: 'Commande (tapez help)',
    help: [
      'whoami               qui je suis',
      'kubectl get skills   mes compétences',
      'ls missions          mes missions',
      'ls articles          mes articles',
      'cd <page>            aller à une page (missions, projets, articles, contact)',
      'cat contact.txt      me contacter',
      'lang en              read in English',
      'clear                effacer',
      'exit                 fermer',
    ],
    whoami: 'mounir · ingénieur full stack senior · java · angular · aws\n// 10 ans : banque, refinancement, titrisation, assurance\n// aime : le code testé, les archis propres, les pipelines verts',
    empty: '(vide)',
    notFound: (p: string) => `cd: ${p}: page introuvable`,
    contact: 'Formulaire : /contact\nE-mail     : mounirguizani91@gmail.com\nLinkedIn   : linkedin.com/in/mounirguizani\nGitHub     : github.com/MounirGuizani91',
    sudo: "Bien essayé. Mais pour avoir les droits, il faudra m'embaucher.",
    unknown: (c: string) => `${c}: commande introuvable. Tapez "help".`,
  },
  en: {
    welcome: 'Welcome. Type "help" to list the commands.',
    close: 'Close the terminal',
    input: 'Command (type help)',
    help: [
      'whoami               who I am',
      'kubectl get skills   my skills',
      'ls missions          my missions',
      'ls articles          my articles',
      'cd <page>            go to a page (missions, projets, articles, contact)',
      'cat contact.txt      contact me',
      'lang fr              lire en français',
      'clear                clear the screen',
      'exit                 close',
    ],
    whoami: 'mounir · senior full stack engineer · java · angular · aws\n// 10 years: banking, refinancing, securitisation, insurance\n// likes: tested code, clean architectures, green pipelines',
    empty: '(empty)',
    notFound: (p: string) => `cd: ${p}: no such page`,
    contact: 'Form     : /en/contact\nEmail    : mounirguizani91@gmail.com\nLinkedIn : linkedin.com/in/mounirguizani\nGitHub   : github.com/MounirGuizani91',
    sudo: "Nice try. To get root access, you'll have to hire me.",
    unknown: (c: string) => `${c}: command not found. Type "help".`,
  },
};

interface Line {
  kind: 'input' | 'output';
  text: string;
}

/** Terminal caché (Ctrl+K) : une façon « développeur » de parcourir le site. */
@Component({
  selector: 'app-terminal',
  host: {
    class: 'terminal-overlay',
    '(keydown.escape)': 'closed.emit()',
    '(keydown.tab)': 'trapFocus($event, false)',
    '(keydown.shift.tab)': 'trapFocus($event, true)',
  },
  template: `
    <div class="terminal" role="dialog" aria-modal="true" aria-label="Terminal">
      <div class="terminal__bar">
        <span class="mono muted">mounir&#64;portfolio: ~</span>
        <button type="button" class="terminal__close" #close (click)="closed.emit()" [attr.aria-label]="t().close">✕</button>
      </div>
      <div class="terminal__body" #body>
        @for (line of lines(); track $index) {
          <pre class="terminal__line" [class.terminal__line--input]="line.kind === 'input'">{{ line.text }}</pre>
        }
        <form class="terminal__prompt" (submit)="run($event)">
          <label for="terminal-input" class="accent mono" aria-hidden="true">$</label>
          <input id="terminal-input" #input class="mono" autocomplete="off" spellcheck="false"
                 [attr.aria-label]="t().input"
                 [value]="command()" (input)="command.set(input.value)" />
        </form>
      </div>
    </div>
  `,
  styles: `
    :host { position: fixed; inset: 0; background: rgb(0 0 0 / 0.6); display: grid; place-items: center; z-index: 50; padding: 16px; }
    .terminal { width: min(760px, 100%); height: min(480px, 80vh); background: #06090d; border: 1px solid var(--border); border-radius: 14px; display: flex; flex-direction: column; overflow: hidden; }
    .terminal__bar { display: flex; justify-content: space-between; align-items: center; padding: 10px 16px; border-bottom: 1px solid var(--border); }
    .terminal__close { background: none; border: 0; color: var(--muted); font-size: 16px; min-width: 44px; min-height: 44px; cursor: pointer; }
    .terminal__body { flex: 1; overflow-y: auto; padding: 16px; font-family: var(--font-mono); font-size: 14px; }
    .terminal__line { margin: 0; white-space: pre-wrap; color: var(--text-soft); font-family: inherit; }
    .terminal__line--input { color: var(--text); }
    .terminal__prompt { display: flex; gap: 10px; align-items: center; margin-top: 4px; }
    .terminal__prompt input { flex: 1; background: transparent; border: 0; color: var(--text); font-size: 14px; outline: none; }
  `,
})
export class Terminal {
  readonly closed = output<void>();

  private readonly content = inject(ContentService);
  private readonly i18n = inject(I18n);
  protected readonly t = computed(() => COPY[this.i18n.lang()]);
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);
  private readonly input = viewChild.required<ElementRef<HTMLInputElement>>('input');
  private readonly closeButton = viewChild.required<ElementRef<HTMLButtonElement>>('close');
  private readonly body = viewChild.required<ElementRef<HTMLElement>>('body');

  protected readonly command = signal('');
  protected readonly lines = signal<Line[]>([{ kind: 'output', text: this.t().welcome }]);

  constructor() {
    // Le terminal n'est affiché que dans le navigateur (Ctrl+K ou bouton) :
    // on mémorise l'élément actif pour lui rendre le focus à la fermeture.
    const previous = this.document.activeElement as HTMLElement | null;
    inject(DestroyRef).onDestroy(() => previous?.focus());
    afterNextRender(() => this.input().nativeElement.focus());
  }

  /** Garde le focus dans la fenêtre modale (bouton Fermer <-> champ de commande). */
  protected trapFocus(event: Event, backwards: boolean): void {
    const first = this.closeButton().nativeElement;
    const last = this.input().nativeElement;
    const active = this.document.activeElement;
    if (backwards && active === first) {
      event.preventDefault();
      last.focus();
    } else if (!backwards && active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  protected run(event: Event): void {
    event.preventDefault();
    const raw = this.command().trim();
    this.command.set('');
    if (!raw) {
      return;
    }
    if (raw === 'clear') {
      this.lines.set([]);
      return;
    }
    const result = this.execute(raw);
    if (result === null) {
      // Commande qui ferme le terminal (cd, exit) : le composant va être détruit
      this.closed.emit();
      return;
    }
    this.lines.update((l) => [...l, { kind: 'input', text: `$ ${raw}` }, { kind: 'output', text: result }]);
    setTimeout(() => this.body().nativeElement.scrollTo({ top: 1e6 }));
  }

  /** Renvoie le texte à afficher, ou null si la commande ferme le terminal. */
  private execute(raw: string): string | null {
    const [cmd, ...args] = raw.split(/\s+/);
    switch (cmd) {
      case 'help':
        return this.t().help.join('\n');
      case 'whoami':
        return this.t().whoami;
      case 'kubectl':
        return this.skills();
      case 'ls':
        if (args[0] === 'articles') {
          return this.content.articles.map((a) => `${a.publishedAt}  ${a.slug}`).join('\n') || this.t().empty;
        }
        return this.content.missions.map((m) => `${m.startDate}  ${m.slug}`).join('\n') || this.t().empty;
      case 'cd': {
        const page = args[0] ?? '';
        if (['missions', 'articles', 'projets', 'parcours', 'contact', ''].includes(page)) {
          void this.router.navigateByUrl(this.i18n.link('/' + page));
          return null;
        }
        return this.t().notFound(page);
      }
      case 'cat':
        return this.t().contact;
      case 'exit':
        return null;
      case 'sudo':
        return this.t().sudo;
      case 'lang': {
        const lang = args[0] === 'en' ? 'en' : args[0] === 'fr' ? 'fr' : null;
        if (!lang) {
          return 'lang: fr | en';
        }
        void this.router.navigateByUrl(this.i18n.link(this.i18n.path(), lang));
        return null;
      }
      default:
        return this.t().unknown(cmd);
    }
  }

  private skills(): string {
    const header = 'NAME            READY   STATUS';
    const rows = this.content.missionTags().map((t) => `${t.padEnd(16)}1/1     Running`);
    return [header, ...rows].join('\n');
  }
}
