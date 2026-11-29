import { HttpClient } from '@angular/common/http';
import { Component, DestroyRef, ElementRef, PLATFORM_ID, inject, signal, viewChild } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { API_URL } from './content/config.generated';
import { Footer } from './layout/footer';
import { Header } from './layout/header';
import { Terminal } from './shared/terminal';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, Terminal],
  host: {
    '(document:keydown)': 'onKeydown($event)',
  },
  template: `
    <!-- Avec <base href="/">, un simple href="#main" renverrait vers /#main : on déplace le focus à la main -->
    <a href="#main" class="skip-link" (click)="skipToMain($event)">Aller au contenu</a>
    <app-header (openTerminal)="terminalOpen.set(true)" />
    <main id="main" tabindex="-1" #main>
      <router-outlet />
    </main>
    <app-footer />
    @if (terminalOpen()) {
      <!-- Terminal (et contenu qu'il liste) chargé seulement à la première ouverture -->
      @defer (on immediate) {
        <app-terminal (closed)="terminalOpen.set(false)" />
      }
    }
  `,
})
export class App {
  protected readonly terminalOpen = signal(false);
  private readonly main = viewChild.required<ElementRef<HTMLElement>>('main');

  constructor() {
    // Compteur de visites : uniquement dans le navigateur (pas pendant le prérendu)
    if (isPlatformBrowser(inject(PLATFORM_ID))) {
      const http = inject(HttpClient);
      inject(Router)
        .events.pipe(
          filter((e): e is NavigationEnd => e instanceof NavigationEnd),
          takeUntilDestroyed(inject(DestroyRef)),
        )
        .subscribe((e) => {
          const path = e.urlAfterRedirects.split(/[?#]/)[0] || '/';
          if (path.startsWith('/admin')) {
            return; // le back-office ne compte pas comme une visite
          }
          http.post(`${API_URL}/stats/view`, { path }).subscribe({ error: () => undefined });
        });
    }
  }

  protected skipToMain(event: Event): void {
    event.preventDefault();
    this.main().nativeElement.focus();
  }

  protected onKeydown(event: KeyboardEvent): void {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.terminalOpen.update((open) => !open);
    }
  }
}
