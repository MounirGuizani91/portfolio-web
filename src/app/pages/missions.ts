import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService, formatMonth } from '../content/content.service';
import { SeoService } from '../shared/seo.service';
import { TagList } from '../shared/tag-list';

@Component({
  selector: 'app-missions',
  imports: [RouterLink, TagList],
  template: `
    <section class="container page-head">
      <p class="mono accent">$ ls ~/missions</p>
      <h1 class="display">Missions</h1>
      <p class="lead">
        Chaque mission, avec son contexte, mon rôle, la stack et ce que ça a changé pour le client.
        Filtrez par techno pour voir où je l'ai utilisée en vrai.
      </p>
    </section>

    <section class="container" aria-label="Filtrer par techno">
      <div class="chips">
        @for (tag of tags; track tag) {
          <button type="button" class="chip" [class.chip--active]="selected() === tag"
                  [attr.aria-pressed]="selected() === tag" (click)="selected.set(tag)">{{ tag }}</button>
        }
      </div>
      <p class="mono muted small" aria-live="polite">
        {{ filtered().length }} mission{{ filtered().length > 1 ? 's' : '' }}
        @if (selected() !== ALL) { avec {{ selected() }} }
      </p>
    </section>

    <section class="container">
      <div class="cards cards--wide">
        @for (m of filtered(); track m.slug) {
          <article class="card">
            <div class="card__meta mono small">
              <span class="accent">{{ m.sector }}</span>
              <span class="muted">{{ month(m.startDate) }} – {{ month(m.endDate) }}</span>
            </div>
            <h2 class="h3">{{ m.client }}</h2>
            <p class="strong">{{ m.role }}</p>
            <p class="soft">{{ m.summary }}</p>
            <app-tag-list [tags]="m.stack ?? []" />
            <a class="link card__foot" [routerLink]="['/missions', m.slug]">Lire la fiche →</a>
          </article>
        } @empty {
          <p class="muted">Aucune mission pour cette techno.</p>
        }
      </div>
    </section>
  `,
})
export class Missions {
  protected readonly ALL = 'toutes';
  private readonly content = inject(ContentService);

  protected readonly month = formatMonth;
  protected readonly tags = [this.ALL, ...this.content.missionTags()];
  protected readonly selected = signal(this.ALL);
  protected readonly filtered = computed(() => {
    const tag = this.selected();
    return tag === this.ALL ? this.content.missions : this.content.missions.filter((m) => m.stack?.includes(tag));
  });

  constructor() {
    inject(SeoService).set('Missions', 'Mes missions : contexte, rôle, stack technique et résultats.');
  }
}
