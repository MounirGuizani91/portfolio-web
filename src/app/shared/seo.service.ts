import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { BUILD } from '../content/config.generated';
import { I18n } from '../i18n/i18n';

const SITE_NAME = 'Mounir Guizani';
const TAGLINE = {
  fr: 'Ingénieur Full Stack Senior — Java · Angular · AWS',
  en: 'Senior Full Stack Engineer — Java · Angular · AWS',
};

/** Titre, meta et liens de langue de chaque page : écrits dans le HTML prérendu (Google, aperçus LinkedIn). */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);
  private readonly i18n = inject(I18n);

  set(pageTitle: string, description: string, options: { noindex?: boolean } = {}): void {
    const lang = this.i18n.lang();
    const fullTitle = pageTitle ? `${pageTitle} · ${SITE_NAME}` : `${SITE_NAME} · ${TAGLINE[lang]}`;
    this.title.setTitle(fullTitle);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: fullTitle });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:locale', content: lang === 'en' ? 'en_GB' : 'fr_FR' });
    // La page 404 ne doit pas être indexée ; les autres pages retirent la balise
    if (options.noindex) {
      this.meta.removeTag("name='robots'");
      this.meta.addTag({ name: 'robots', content: 'noindex' });
    } else {
      this.meta.removeTag("name='robots'");
    }
    this.languageLinks(!options.noindex);
  }

  /** <link rel="canonical"> et <link rel="alternate" hreflang> entre les versions FR et EN. */
  private languageLinks(enabled: boolean): void {
    const head = this.document.head;
    head.querySelectorAll('link[data-seo]').forEach((l) => l.remove());
    if (!enabled || !BUILD.siteUrl) {
      return;
    }
    const path = this.i18n.path();
    const url = (lang: 'fr' | 'en') => BUILD.siteUrl + this.i18n.link(path, lang);
    const add = (rel: string, href: string, hreflang?: string) => {
      const link = this.document.createElement('link');
      link.setAttribute('rel', rel);
      link.setAttribute('href', href);
      if (hreflang) {
        link.setAttribute('hreflang', hreflang);
      }
      link.setAttribute('data-seo', '');
      head.appendChild(link);
    };
    add('canonical', url(this.i18n.lang()));
    add('alternate', url('fr'), 'fr');
    add('alternate', url('en'), 'en');
    add('alternate', url('fr'), 'x-default');
  }
}
