import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AdminApi, ArticleDetail, slugify, splitList } from './admin-api';
import { EDITOR_STYLES, EditorBase } from './editor-base';

@Component({
  selector: 'app-admin-article-editor',
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="head">
      <h1 class="h2">{{ isNew ? 'Nouvel article' : "Modifier l'article" }}</h1>
      <a routerLink="/admin/articles" class="link">← Tous les articles</a>
    </div>
    @if (loading()) {
      <p class="muted">Chargement…</p>
    } @else {
      <form class="form" [formGroup]="form" (ngSubmit)="save()">
        <div class="field field--wide">
          <label for="title">Titre</label>
          <input id="title" class="input" formControlName="title" (blur)="suggestSlug()" />
        </div>
        <div class="field">
          <label for="slug">Identifiant (URL)</label>
          <input id="slug" class="input mono" formControlName="slug" [readonly]="!isNew" />
          <p class="hint">/articles/{{ form.controls.slug.value || '…' }}</p>
        </div>
        <div class="field">
          <label for="publishedAt">Date de publication (AAAA-MM-JJ)</label>
          <input id="publishedAt" class="input mono" formControlName="publishedAt" />
        </div>
        <div class="field field--wide">
          <label for="excerpt">Chapeau (affiché dans la liste des articles)</label>
          <textarea id="excerpt" class="input" rows="2" formControlName="excerpt"></textarea>
        </div>
        <div class="field">
          <label for="tags">Tags (virgules)</label>
          <input id="tags" class="input" formControlName="tags" placeholder="aws, java" />
        </div>
        <div class="field">
          <label for="relatedMission">Mission liée (slug, facultatif)</label>
          <input id="relatedMission" class="input mono" formControlName="relatedMission" />
        </div>
        <div class="field field--wide">
          <label for="content">Contenu (Markdown)</label>
          <textarea id="content" class="input mono" rows="22" formControlName="content"></textarea>
          <p class="hint">{{ words() }} mots · environ {{ readingTime() }} min de lecture (calculé automatiquement)</p>
        </div>
        <label class="check field--wide"><input type="checkbox" formControlName="published" /> Publié sur le site</label>

        <div class="actions">
          <button type="submit" class="btn btn--primary" [disabled]="form.invalid || saving()">{{ saving() ? 'Enregistrement…' : 'Enregistrer' }}</button>
          @if (!isNew) {
            <button type="button" class="btn danger" (click)="delete()">{{ confirmDelete() ? 'Confirmer la suppression' : 'Supprimer' }}</button>
          }
          @if (message()) { <p class="ok" role="status">{{ message() }}</p> }
          @if (error()) { <p class="error" role="alert">{{ error() }}</p> }
          @if (form.invalid && form.touched) { <p class="error">Champs obligatoires : titre, identifiant, date (AAAA-MM-JJ), chapeau et contenu.</p> }
        </div>
      </form>
    }
  `,
  styles: EDITOR_STYLES,
})
export class AdminArticleEditor extends EditorBase {
  private readonly api = inject(AdminApi);
  protected readonly listPath = '/admin/articles';

  protected readonly form = inject(FormBuilder).nonNullable.group({
    slug: ['', [Validators.required, Validators.pattern(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)]],
    title: ['', Validators.required],
    publishedAt: [new Date().toISOString().slice(0, 10), [Validators.required, Validators.pattern(/^\d{4}-\d{2}-\d{2}$/)]],
    excerpt: ['', Validators.required],
    tags: [''],
    relatedMission: [''],
    content: ['', Validators.required],
    published: [false],
  });

  constructor() {
    super();
    if (this.slug) {
      this.load(this.api.article(this.slug), (d) =>
        this.form.setValue({
          slug: d.article.slug,
          title: d.article.title,
          publishedAt: d.article.publishedAt,
          excerpt: d.article.excerpt,
          tags: (d.article.tags ?? []).join(', '),
          relatedMission: d.article.relatedMission ?? '',
          content: d.content,
          published: d.article.published,
        }),
      );
    }
  }

  protected words(): number {
    return this.form.controls.content.value.split(/\s+/).filter(Boolean).length;
  }

  /** ~200 mots par minute, minimum 1 */
  protected readingTime(): number {
    return Math.max(1, Math.round(this.words() / 200));
  }

  protected suggestSlug(): void {
    const c = this.form.controls;
    if (this.isNew && !c.slug.value && c.title.value) {
      c.slug.setValue(slugify(c.title.value).slice(0, 60).replace(/-$/, ''));
    }
  }

  protected save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    const detail: ArticleDetail = {
      article: {
        slug: v.slug,
        title: v.title.trim(),
        excerpt: v.excerpt.trim(),
        tags: splitList(v.tags),
        readingTime: this.readingTime(),
        publishedAt: v.publishedAt,
        relatedMission: v.relatedMission.trim() || null,
        published: v.published,
      },
      content: v.content,
    };
    this.persist(this.api.saveArticle(detail));
  }

  protected delete(): void {
    this.remove(this.api.deleteArticle(this.slug!));
  }
}
