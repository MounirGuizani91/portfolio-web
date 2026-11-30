import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Project } from '../content/models';
import { AdminApi, slugify, splitList } from './admin-api';
import { EDITOR_STYLES, EditorBase } from './editor-base';

@Component({
  selector: 'app-admin-project-editor',
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="head">
      <h1 class="h2">{{ isNew ? 'Nouveau projet' : 'Modifier le projet' }}</h1>
      <a routerLink="/admin/projets" class="link">← Tous les projets</a>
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
          <p class="hint">/projets/{{ form.controls.slug.value || '…' }}</p>
        </div>
        <div class="field">
          <label for="date">Date (AAAA-MM)</label>
          <input id="date" class="input mono" formControlName="date" placeholder="2026-11" />
        </div>
        <div class="field field--wide">
          <label for="summary">Résumé</label>
          <textarea id="summary" class="input" rows="2" formControlName="summary"></textarea>
        </div>
        <div class="field field--wide">
          <label for="content">Description (les retours à la ligne sont conservés)</label>
          <textarea id="content" class="input" rows="8" formControlName="content"></textarea>
        </div>
        <div class="field field--wide">
          <label for="stack">Stack (séparée par des virgules)</label>
          <input id="stack" class="input" formControlName="stack" />
        </div>
        <div class="field">
          <label for="repoUrl">Lien du code (GitHub…)</label>
          <input id="repoUrl" class="input" type="url" formControlName="repoUrl" />
        </div>
        <div class="field">
          <label for="demoUrl">Lien de démo</label>
          <input id="demoUrl" class="input" type="url" formControlName="demoUrl" />
        </div>
        <div class="field field--wide">
          <label for="relatedMissions">Missions liées (slugs, virgules)</label>
          <input id="relatedMissions" class="input mono" formControlName="relatedMissions" />
        </div>
        <label class="check field--wide"><input type="checkbox" formControlName="published" /> Publié sur le site</label>

        <div class="actions">
          <button type="submit" class="btn btn--primary" [disabled]="form.invalid || saving()">{{ saving() ? 'Enregistrement…' : 'Enregistrer' }}</button>
          @if (!isNew) {
            <button type="button" class="btn danger" (click)="delete()">{{ confirmDelete() ? 'Confirmer la suppression' : 'Supprimer' }}</button>
          }
          @if (message()) { <p class="ok" role="status">{{ message() }}</p> }
          @if (error()) { <p class="error" role="alert">{{ error() }}</p> }
          @if (form.invalid && form.touched) { <p class="error">Champs obligatoires : titre, identifiant, date (AAAA-MM) et résumé.</p> }
        </div>
      </form>
    }
  `,
  styles: EDITOR_STYLES,
})
export class AdminProjectEditor extends EditorBase {
  private readonly api = inject(AdminApi);
  protected readonly listPath = '/admin/projets';

  protected readonly form = inject(FormBuilder).nonNullable.group({
    slug: ['', [Validators.required, Validators.pattern(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)]],
    title: ['', Validators.required],
    date: ['', [Validators.required, Validators.pattern(/^\d{4}-\d{2}$/)]],
    summary: ['', Validators.required],
    content: [''],
    stack: [''],
    repoUrl: [''],
    demoUrl: [''],
    relatedMissions: [''],
    published: [true],
  });

  constructor() {
    super();
    if (this.slug) {
      this.load(this.api.project(this.slug), (p) =>
        this.form.setValue({
          slug: p.slug,
          title: p.title,
          date: p.date,
          summary: p.summary,
          content: p.content ?? '',
          stack: (p.stack ?? []).join(', '),
          repoUrl: p.repoUrl ?? '',
          demoUrl: p.demoUrl ?? '',
          relatedMissions: (p.relatedMissions ?? []).join(', '),
          published: p.published,
        }),
      );
    }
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
    const project: Project = {
      slug: v.slug,
      title: v.title.trim(),
      date: v.date,
      summary: v.summary.trim(),
      content: v.content.trim(),
      stack: splitList(v.stack),
      repoUrl: v.repoUrl.trim() || null,
      demoUrl: v.demoUrl.trim() || null,
      images: [],
      relatedMissions: splitList(v.relatedMissions),
      published: v.published,
    };
    this.persist(this.api.saveProject(project));
  }

  protected delete(): void {
    this.remove(this.api.deleteProject(this.slug!));
  }
}
