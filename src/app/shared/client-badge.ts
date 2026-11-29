import { Component, computed, input } from '@angular/core';

/**
 * Logos officiels des clients, si fournis (fichiers dans public/logos/).
 * Exemple : 'lcl-banque-digitale': '/logos/lcl.svg'
 * À n'ajouter qu'avec des fichiers dont l'usage est autorisé.
 */
const LOGOS: Record<string, string> = {};

const PALETTE = ['#b6f35c', '#5cc8f3', '#c49cff', '#f3b35c', '#5cf3c1', '#f37c9a'];

/** Pastille d'un client de mission : logo s'il existe, sinon initiales sur une couleur stable. */
@Component({
  selector: 'app-client-badge',
  template: `
    @if (logo(); as src) {
      <img class="badge badge--logo" [src]="src" [alt]="client()" [style.width.px]="size()" [style.height.px]="size()" />
    } @else {
      <span class="badge mono" aria-hidden="true" [style.--c]="color()" [style.width.px]="size()" [style.height.px]="size()"
            [style.font-size.px]="size() * (initials().length > 2 ? 0.3 : 0.36)">{{ initials() }}</span>
    }
  `,
  styles: `
    :host { display: inline-flex; flex: 0 0 auto; }
    .badge { display: inline-grid; place-items: center; border-radius: 12px; font-weight: 600; letter-spacing: 0.02em;
      color: var(--c); background: color-mix(in srgb, var(--c) 14%, transparent); border: 1px solid color-mix(in srgb, var(--c) 45%, transparent); }
    .badge--logo { object-fit: contain; background: #fff; padding: 6px; border-radius: 12px; border: 1px solid var(--border-strong); }
  `,
})
export class ClientBadge {
  readonly slug = input.required<string>();
  readonly client = input.required<string>();
  readonly ongoing = input(false);
  readonly size = input(48);

  protected readonly logo = computed(() => LOGOS[this.slug()] ?? null);

  /** « Société Générale » -> SG, « LCL Banque » -> LCL, « RSI – Régime… » -> RSI ; mission confidentielle -> ☁ */
  protected readonly initials = computed(() => {
    if (this.ongoing() && /en cours|current/i.test(this.client())) {
      return '☁';
    }
    const words = this.client().split(/[\s–-]+/).filter(Boolean);
    const acronym = words[0];
    if (acronym.length <= 4 && acronym === acronym.toUpperCase()) {
      return acronym;
    }
    return words
      .filter((w) => /^[A-ZÀ-Ý]/.test(w))
      .slice(0, 2)
      .map((w) => w[0])
      .join('');
  });

  protected readonly color = computed(() => {
    let h = 0;
    // Couleur liée au client : deux missions chez le même client ont la même pastille
    for (const ch of this.client().split(' ')[0]) {
      h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    }
    return PALETTE[h % PALETTE.length];
  });
}
