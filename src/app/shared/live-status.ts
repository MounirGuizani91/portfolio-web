import { Component, ElementRef, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { API_URL, BUILD } from '../content/config.generated';

type Health = 'checking' | 'up' | 'down';

// Code IATA du point de présence CloudFront (en-tête x-amz-cf-pop, ex. « CDG50-P1 ») -> ville
const POPS: Record<string, string> = {
  CDG: 'Paris', MRS: 'Marseille', LHR: 'Londres', MAN: 'Manchester', DUB: 'Dublin', AMS: 'Amsterdam',
  BRU: 'Bruxelles', FRA: 'Francfort', MUC: 'Munich', DUS: 'Düsseldorf', HAM: 'Hambourg', TXL: 'Berlin', BER: 'Berlin',
  ZRH: 'Zurich', MXP: 'Milan', FCO: 'Rome', MAD: 'Madrid', BCN: 'Barcelone', LIS: 'Lisbonne', VIE: 'Vienne',
  WAW: 'Varsovie', PRG: 'Prague', ARN: 'Stockholm', CPH: 'Copenhague', OSL: 'Oslo', HEL: 'Helsinki',
  CMN: 'Casablanca', TUN: 'Tunis', IAD: 'Virginie', JFK: 'New York', EWR: 'New York', MTL: 'Montréal',
  YUL: 'Montréal', SFO: 'San Francisco', LAX: 'Los Angeles', SIN: 'Singapour', NRT: 'Tokyo', DXB: 'Dubaï',
};

/**
 * Statut live du site, mesuré depuis le navigateur du visiteur :
 * - santé et latence de l'API (Spring Boot natif sur Lambda), médiane de plusieurs appels ;
 * - point de présence CloudFront qui a servi la page ;
 * - commit et environnement du build (injectés par la CI).
 */
@Component({
  selector: 'app-live-status',
  host: {
    '(document:click)': 'onDocumentClick($event)',
    '(document:keydown.escape)': 'open.set(false)',
  },
  template: `
    <button type="button" class="pill mono" [class]="'pill pill--' + health()" (click)="toggle()"
            [attr.aria-expanded]="open()" aria-controls="live-status" aria-label="Statut du système en direct">
      <span class="dot" aria-hidden="true"></span>
      {{ build.env }}
      @if (health() === 'up') { · {{ latency() }} ms }
      @else if (health() === 'down') { · api ko }
    </button>

    @if (open()) {
      <div id="live-status" class="popover" role="dialog" aria-label="Statut du système">
        <p class="mono small cmd"><span class="accent">$</span> kubectl get status --watch</p>
        <table class="mono">
          <thead>
            <tr><th scope="col">COMPOSANT</th><th scope="col">ÉTAT</th><th scope="col">DÉTAIL</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>cdn</td>
              <td class="ok">Ready</td>
              <td>CloudFront · {{ pop() }}</td>
            </tr>
            <tr>
              <td>api</td>
              <td [class.ok]="health() === 'up'" [class.ko]="health() === 'down'">
                {{ health() === 'up' ? 'Ready' : health() === 'down' ? 'Down' : '…' }}
              </td>
              <td>
                @if (samples().length) {
                  p50 {{ latency() }} ms · min {{ min() }} ms
                } @else { mesure… }
              </td>
            </tr>
            <tr>
              <td>runtime</td>
              <td class="ok">Ready</td>
              <td>Spring Boot natif · Lambda · eu-west-3</td>
            </tr>
            <tr>
              <td>build</td>
              <td class="ok">{{ build.env }}</td>
              <td>
                @if (build.sha !== 'local') {
                  <a [href]="'https://github.com/' + build.repo + '/commit/' + build.sha" target="_blank" rel="noopener">{{ build.sha }}</a>
                } @else { local }
                @if (builtAt) { · {{ builtAt }} }
              </td>
            </tr>
          </tbody>
        </table>
        <p class="small muted note">
          Mesuré en direct depuis votre navigateur. Pipeline : GitHub Actions → dev → validation → prod.
        </p>
        <button type="button" class="btn rerun mono small" (click)="measure()" [disabled]="busy()">
          {{ busy() ? 'mesure en cours…' : '↻ relancer la mesure' }}
        </button>
      </div>
    }
  `,
  styles: `
    :host { position: relative; display: inline-flex; }
    .pill { display: inline-flex; align-items: center; gap: 8px; min-height: 32px; padding: 4px 12px; border-radius: 999px; border: 1px solid var(--border); background: var(--surface); color: var(--muted); font-size: 12px; cursor: pointer; }
    .pill:hover { border-color: var(--border-strong); color: var(--text); }
    .dot { width: 8px; height: 8px; border-radius: 50%; background: var(--muted); }
    .pill--up .dot { background: var(--accent); box-shadow: 0 0 0 0 rgb(182 243 92 / 0.6); animation: pulse 2s infinite; }
    .pill--down .dot { background: #ff6b6b; }
    .popover { position: absolute; top: calc(100% + 10px); left: 0; z-index: 50; width: min(480px, 92vw); padding: 16px 18px; border-radius: 12px; border: 1px solid var(--border-strong); background: var(--bg-raised); box-shadow: 0 18px 50px rgb(0 0 0 / 0.45); display: flex; flex-direction: column; gap: 10px; }
    .cmd { margin: 0; color: var(--muted); }
    table { width: 100%; border-collapse: collapse; font-size: 12px; }
    th { text-align: left; color: var(--muted); font-weight: 400; padding: 4px 8px 6px 0; }
    td { padding: 4px 8px 4px 0; color: var(--text); vertical-align: top; }
    td a { color: var(--accent-2); }
    .ok { color: var(--accent); }
    .ko { color: #ff6b6b; }
    .note { margin: 0; }
    .rerun { align-self: flex-start; min-height: 32px; padding: 4px 12px; }
    @keyframes pulse { 70% { box-shadow: 0 0 0 7px rgb(182 243 92 / 0); } 100% { box-shadow: 0 0 0 0 rgb(182 243 92 / 0); } }
    @media (prefers-reduced-motion: reduce) { .pill--up .dot { animation: none; } }
  `,
})
export class LiveStatus {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));

  protected readonly build = BUILD;
  protected readonly builtAt = BUILD.builtAt
    ? new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(BUILD.builtAt))
    : '';

  protected readonly open = signal(false);
  protected readonly busy = signal(false);
  protected readonly health = signal<Health>('checking');
  protected readonly samples = signal<number[]>([]);
  protected readonly pop = signal('…');

  protected readonly latency = computed(() => {
    const s = [...this.samples()].sort((a, b) => a - b);
    return s.length ? s[Math.floor(s.length / 2)] : 0;
  });
  protected readonly min = computed(() => (this.samples().length ? Math.min(...this.samples()) : 0));

  constructor() {
    if (this.browser) {
      // Après le chargement, pour ne pas concurrencer le rendu de la page
      setTimeout(() => this.ping(), 1500);
    }
  }

  protected toggle(): void {
    this.open.update((o) => !o);
    if (this.open()) {
      this.readPop();
      if (this.samples().length < 3) {
        this.measure();
      }
    }
  }

  protected async measure(): Promise<void> {
    if (this.busy()) {
      return;
    }
    this.busy.set(true);
    this.samples.set([]);
    for (let i = 0; i < 5; i++) {
      await this.ping();
    }
    this.busy.set(false);
  }

  protected onDocumentClick(event: MouseEvent): void {
    if (this.open() && !this.host.nativeElement.contains(event.target as Node)) {
      this.open.set(false);
    }
  }

  private async ping(): Promise<void> {
    const start = performance.now();
    try {
      const response = await fetch(`${API_URL}/health`, { cache: 'no-store' });
      if (!response.ok) {
        throw new Error(String(response.status));
      }
      this.samples.update((s) => [...s, Math.round(performance.now() - start)]);
      this.health.set('up');
    } catch {
      this.health.set('down');
    }
  }

  private async readPop(): Promise<void> {
    if (this.pop() !== '…') {
      return;
    }
    try {
      const response = await fetch('/robots.txt', { method: 'HEAD', cache: 'no-store' });
      const code = response.headers.get('x-amz-cf-pop');
      const iata = code?.slice(0, 3).toUpperCase() ?? '';
      this.pop.set(code ? `${POPS[iata] ?? iata} (${code})` : 'edge');
    } catch {
      this.pop.set('edge');
    }
  }
}
