import { Component, ElementRef, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { API_URL, BUILD } from '../content/config.generated';
import { I18n } from '../i18n/i18n';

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

const COPY = {
  fr: {
    online: 'En ligne',
    down: 'API indisponible',
    checking: 'Vérification…',
    aria: 'État du site en direct',
    title: 'Ce site, en direct',
    intro: 'Mesuré à l’instant depuis votre navigateur.',
    rows: {
      cdn: 'Page servie depuis',
      cdnHelp: 'Le réseau CloudFront d’AWS livre la page depuis le point le plus proche de vous.',
      api: 'Temps de réponse de l’API',
      apiHelp: 'Médiane de 5 appels réels au serveur (Spring Boot sur AWS Lambda).',
      server: 'Serveur',
      serverValue: 'Java compilé en natif, lancé à la demande',
      serverHelp: '0 € quand personne ne visite : le serveur ne tourne que pendant une requête.',
      version: 'Version en ligne',
      versionHelp: 'Déployée automatiquement par GitHub Actions après tests et validation.',
    },
    measuring: 'mesure…',
    env: { dev: 'environnement de test', prod: 'production', local: 'poste local' } as Record<string, string>,
    rerun: '↻ Mesurer à nouveau',
    rerunning: 'Mesure en cours…',
    live: 'Mesuré en direct',
    hood: 'Sous le capot',
    aws: 'Services AWS',
    awsHelp: 'Région eu-west-3 (Paris), avec dev et prod séparés.',
    iac: 'Infrastructure as Code',
    iacFacts: ['100 % Terraform + Terragrunt', '2 environnements : dev, prod', 'Dérive vérifiée chaque nuit', 'State S3 verrouillé'],
    security: 'Sécurité',
    securityFacts: ['Aucune clé AWS stockée (OIDC)', 'Bucket S3 privé', 'HTTPS partout', 'Image scannée à chaque build'],
    cost: 'Coût',
    costValue: 'Budget AWS de 5 $/mois sous surveillance, alerte e-mail',
    costHelp: 'Tout est serverless : rien ne tourne entre deux visites.',
  },
  en: {
    online: 'Online',
    down: 'API unavailable',
    checking: 'Checking…',
    aria: 'Live site status',
    title: 'This site, live',
    intro: 'Measured just now from your browser.',
    rows: {
      cdn: 'Page served from',
      cdnHelp: 'AWS CloudFront delivers the page from the location closest to you.',
      api: 'API response time',
      apiHelp: 'Median of 5 real calls to the server (Spring Boot on AWS Lambda).',
      server: 'Server',
      serverValue: 'Natively compiled Java, started on demand',
      serverHelp: '€0 when nobody visits: the server only runs during a request.',
      version: 'Live version',
      versionHelp: 'Deployed automatically by GitHub Actions after tests and approval.',
    },
    measuring: 'measuring…',
    env: { dev: 'test environment', prod: 'production', local: 'local machine' } as Record<string, string>,
    rerun: '↻ Measure again',
    rerunning: 'Measuring…',
    live: 'Measured live',
    hood: 'Under the hood',
    aws: 'AWS services',
    awsHelp: 'Region eu-west-3 (Paris), with separate dev and prod.',
    iac: 'Infrastructure as Code',
    iacFacts: ['100% Terraform + Terragrunt', '2 environments: dev, prod', 'Nightly drift detection', 'Locked S3 state'],
    security: 'Security',
    securityFacts: ['No stored AWS key (OIDC)', 'Private S3 bucket', 'HTTPS everywhere', 'Image scanned on every build'],
    cost: 'Cost',
    costValue: 'AWS budget of $5/month under watch, email alert',
    costHelp: 'Fully serverless: nothing runs between two visits.',
  },
};

/**
 * État du site mesuré en direct depuis le navigateur du visiteur, en langage clair :
 * point de présence CloudFront, temps de réponse de l'API, version déployée.
 */
@Component({
  selector: 'app-live-status',
  host: {
    '(document:click)': 'onDocumentClick($event)',
    '(document:keydown.escape)': 'open.set(false)',
  },
  template: `
    <button type="button" [class]="'pill mono pill--' + health()" (click)="toggle()"
            [attr.aria-expanded]="open()" aria-controls="live-status" [attr.aria-label]="t().aria">
      <span class="dot" aria-hidden="true"></span>
      @if (health() === 'up') { {{ t().online }} · {{ latency() }} ms }
      @else if (health() === 'down') { {{ t().down }} }
      @else { {{ t().checking }} }
    </button>

    @if (open()) {
      <div id="live-status" class="popover" role="dialog" [attr.aria-label]="t().title">
        <div class="head">
          <p class="h3 title">{{ t().title }}</p>
          <p class="small muted">{{ t().intro }}</p>
        </div>
        <p class="sec mono">● {{ t().live }}</p>
        <dl class="rows">
          <div class="row">
            <dt>{{ t().rows.cdn }}</dt>
            <dd><span class="ok">●</span> {{ pop() }}</dd>
            <dd class="help">{{ t().rows.cdnHelp }}</dd>
          </div>
          <div class="row">
            <dt>{{ t().rows.api }}</dt>
            <dd>
              @if (samples().length) {
                <span [class.ok]="health() === 'up'" [class.ko]="health() === 'down'">●</span>
                <strong>{{ latency() }} ms</strong>
                <span class="bar" aria-hidden="true"><span [style.width.%]="speed()"></span></span>
              } @else if (health() === 'down') {
                <span class="ko">● {{ t().down }}</span>
              } @else { {{ t().measuring }} }
            </dd>
            <dd class="help">{{ t().rows.apiHelp }}</dd>
          </div>
        </dl>

        <p class="sec mono">⚙ {{ t().hood }}</p>
        <dl class="rows">
          <div class="row">
            <dt>{{ t().aws }}</dt>
            <dd class="chips-row">
              @for (s of services; track s) { <span class="svc mono">{{ s }}</span> }
            </dd>
            <dd class="help">{{ t().awsHelp }}</dd>
          </div>
          <div class="row">
            <dt>{{ t().rows.server }}</dt>
            <dd><span class="ok">●</span> {{ t().rows.serverValue }}</dd>
            <dd class="help">{{ t().rows.serverHelp }}</dd>
          </div>
          <div class="row">
            <dt>{{ t().iac }}</dt>
            <dd class="facts">
              @for (f of t().iacFacts; track f) { <span><span class="ok">✓</span> {{ f }}</span> }
            </dd>
          </div>
          <div class="row">
            <dt>{{ t().security }}</dt>
            <dd class="facts">
              @for (f of t().securityFacts; track f) { <span><span class="ok">✓</span> {{ f }}</span> }
            </dd>
          </div>
          <div class="row">
            <dt>{{ t().cost }}</dt>
            <dd>{{ t().costValue }}</dd>
            <dd class="help">{{ t().costHelp }}</dd>
          </div>
          <div class="row">
            <dt>{{ t().rows.version }}</dt>
            <dd>
              {{ envLabel() }}
              @if (build.sha !== 'local') {
                · <a [href]="'https://github.com/' + build.repo + '/commit/' + build.sha" target="_blank" rel="noopener" class="mono">{{ build.sha }}</a>
              }
              @if (builtAt()) { · {{ builtAt() }} }
            </dd>
            <dd class="help">{{ t().rows.versionHelp }}</dd>
          </div>
        </dl>
        <button type="button" class="btn rerun small" (click)="measure()" [disabled]="busy()">
          {{ busy() ? t().rerunning : t().rerun }}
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
    .popover { position: absolute; top: calc(100% + 10px); left: 0; z-index: 50; width: min(460px, 92vw); max-height: min(78vh, 720px); overflow-y: auto; padding: 18px 20px; border-radius: 14px; border: 1px solid var(--border-strong); background: var(--bg-raised); box-shadow: 0 18px 50px rgb(0 0 0 / 0.45); display: flex; flex-direction: column; gap: 14px; }
    .head p { margin: 0; }
    .title { font-size: 17px; }
    .rows { margin: 0; display: flex; flex-direction: column; gap: 12px; }
    .row { display: flex; flex-direction: column; gap: 2px; padding-bottom: 12px; border-bottom: 1px solid var(--border); }
    .row:last-child { border-bottom: 0; padding-bottom: 0; }
    dt { font-size: 12px; color: var(--muted); text-transform: uppercase; letter-spacing: 0.04em; }
    dd { margin: 0; color: var(--text); font-weight: 500; display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
    dd a { color: var(--accent-2); }
    .sec { margin: 4px 0 -4px; font-size: 11px; color: var(--accent); text-transform: uppercase; letter-spacing: 0.08em; }
    .chips-row { gap: 6px; }
    .svc { font-size: 11px; font-weight: 400; padding: 2px 8px; border-radius: 999px; border: 1px solid var(--border-strong); color: var(--accent-2); }
    .facts { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 12px; font-size: 13px; font-weight: 400; }
    @media (max-width: 480px) { .facts { grid-template-columns: 1fr; } }
    .help { margin: 0; font-size: 12px; font-weight: 400; color: var(--muted); }
    .bar { width: 90px; height: 6px; border-radius: 99px; background: var(--border); overflow: hidden; }
    .bar span { display: block; height: 100%; background: var(--accent); }
    .ok { color: var(--accent); }
    .ko { color: #ff6b6b; }
    .rerun { align-self: flex-start; min-height: 32px; padding: 4px 12px; }
    @keyframes pulse { 70% { box-shadow: 0 0 0 7px rgb(182 243 92 / 0); } 100% { box-shadow: 0 0 0 0 rgb(182 243 92 / 0); } }
    @media (prefers-reduced-motion: reduce) { .pill--up .dot { animation: none; } }
  `,
})
export class LiveStatus {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));

  private readonly i18n = inject(I18n);
  protected readonly t = computed(() => COPY[this.i18n.lang()]);
  protected readonly build = BUILD;
  protected readonly services = ['CloudFront', 'S3', 'API Gateway', 'Lambda', 'DynamoDB', 'ECR', 'ACM', 'IAM', 'CloudWatch'];
  protected readonly envLabel = computed(() => this.t().env[BUILD.env] || BUILD.env);
  protected readonly builtAt = computed(() =>
    BUILD.builtAt
      ? new Intl.DateTimeFormat(this.i18n.lang() === 'en' ? 'en-GB' : 'fr-FR', { dateStyle: 'medium', timeStyle: 'short' }).format(
          new Date(BUILD.builtAt),
        )
      : '',
  );

  protected readonly open = signal(false);
  protected readonly busy = signal(false);
  protected readonly health = signal<Health>('checking');
  protected readonly samples = signal<number[]>([]);
  protected readonly pop = signal('…');

  protected readonly latency = computed(() => {
    const s = [...this.samples()].sort((a, b) => a - b);
    return s.length ? s[Math.floor(s.length / 2)] : 0;
  });
  /** Jauge visuelle : 100 % à 0 ms, 0 % à 500 ms et plus */
  protected readonly speed = computed(() => Math.max(5, 100 - this.latency() / 5));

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
      this.pop.set(code ? `${POPS[iata] ?? iata} (${code})` : 'CloudFront');
    } catch {
      this.pop.set('CloudFront');
    }
  }
}
