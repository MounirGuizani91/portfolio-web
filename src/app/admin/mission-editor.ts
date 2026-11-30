import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Mission } from '../content/models';
import { AdminApi, slugify, splitLines, splitList } from './admin-api';
import { EDITOR_STYLES, EditorBase } from './editor-base';

const MONTH = /^\d{4}-\d{2}$/;

@Component({
  selector: 'app-admin-mission-editor',
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="head">
      <h1 class="h2">{{ isNew ? 'Nouvelle mission' : 'Modifier la mission' }}</h1>
      <a routerLink="/admin/missions" class="link">← Toutes les missions</a>
    </div>
    @if (loading()) {
      <p class="muted">Chargement…</p>
    } @else {
      <form class="form" [formGroup]="form" (ngSubmit)="save()">
        <div class="field">
          <label for="client">Client</label>
          <input id="client" class="input" formControlName="client" (blur)="suggestSlug()" />
        </div>
        <div class="field">
          <label for="slug">Identifiant (URL)</label>
          <input id="slug" class="input mono" formControlName="slug" [readonly]="!isNew" />
          <p class="hint">/missions/{{ form.controls.slug.value || '…' }}</p>
        </div>
        <div class="field">
          <label for="role">Rôle</label>
          <input id="role" class="input" formControlName="role" />
        </div>
        <div class="field">
          <label for="sector">Secteur</label>
          <input id="sector" class="input" formControlName="sector" />
        </div>
        <div class="field">
          <label for="startDate">Début (AAAA-MM)</label>
          <input id="startDate" class="input mono" formControlName="startDate" placeholder="2024-03" />
        </div>
        <div class="field">
          <label for="endDate">Fin (AAAA-MM, vide si en cours)</label>
          <input id="endDate" class="input mono" formControlName="endDate" placeholder="" />
        </div>
        <div class="field field--wide">
          <label for="summary">Résumé (une ou deux phrases)</label>
          <textarea id="summary" class="input" rows="2" formControlName="summary"></textarea>
        </div>
        <div class="field field--wide">
          <label for="context">Contexte</label>
          <textarea id="context" class="input" rows="3" formControlName="context"></textarea>
        </div>
        <div class="field field--wide">
          <label for="actions">Ce que j'ai fait (une action par ligne)</label>
          <textarea id="actions" class="input" rows="7" formControlName="actions"></textarea>
        </div>
        <div class="field field--wide">
          <label for="results">Résultats (une ligne par résultat : valeur | libellé)</label>
          <textarea id="results" class="input mono" rows="3" formControlName="results" placeholder="-60 % | temps de déploiement"></textarea>
        </div>
        <div class="field field--wide">
          <label for="stack">Stack (séparée par des virgules)</label>
          <input id="stack" class="input" formControlName="stack" placeholder="Java, Spring Boot, AWS" />
        </div>
        <div class="field">
          <label for="relatedArticles">Articles liés (slugs, virgules)</label>
          <input id="relatedArticles" class="input mono" formControlName="relatedArticles" />
        </div>
        <div class="field">
          <label for="relatedProjects">Projets liés (slugs, virgules)</label>
          <input id="relatedProjects" class="input mono" formControlName="relatedProjects" />
        </div>
        <label class="check field--wide"><input type="checkbox" formControlName="published" /> Publiée sur le site</label>

        <div class="actions">
          <button type="submit" class="btn btn--primary" [disabled]="form.invalid || saving()">{{ saving() ? 'Enregistrement…' : 'Enregistrer' }}</button>
          @if (!isNew) {
            <button type="button" class="btn danger" (click)="delete()">{{ confirmDelete() ? 'Confirmer la suppression' : 'Supprimer' }}</button>
          }
          @if (message()) { <p class="ok" role="status">{{ message() }}</p> }
          @if (error()) { <p class="error" role="alert">{{ error() }}</p> }
          @if (form.invalid && form.touched) { <p class="error">Champs obligatoires : client, identifiant, rôle, début (AAAA-MM) et résumé.</p> }
        </div>
      </form>
    }
  `,
  styles: EDITOR_STYLES,
})
export class AdminMissionEditor extends EditorBase {
  private readonly api = inject(AdminApi);
  protected readonly listPath = '/admin/missions';

  protected readonly form = inject(FormBuilder).nonNullable.group({
    slug: ['', [Validators.required, Validators.pattern(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)]],
    client: ['', Validators.required],
    sector: [''],
    role: ['', Validators.required],
    startDate: ['', [Validators.required, Validators.pattern(MONTH)]],
    endDate: ['', Validators.pattern(MONTH)],
    summary: ['', Validators.required],
    context: [''],
    actions: [''],
    results: [''],
    stack: [''],
    relatedArticles: [''],
    relatedProjects: [''],
    published: [true],
  });

  constructor() {
    super();
    if (this.slug) {
      this.load(this.api.mission(this.slug), (m) =>
        this.form.setValue({
          slug: m.slug,
          client: m.client,
          sector: m.sector ?? '',
          role: m.role,
          startDate: m.startDate,
          endDate: m.endDate ?? '',
          summary: m.summary,
          context: m.context ?? '',
          actions: (m.actions ?? []).join('\n'),
          results: (m.results ?? []).map((r) => `${r.value} | ${r.label}`).join('\n'),
          stack: (m.stack ?? []).join(', '),
          relatedArticles: (m.relatedArticles ?? []).join(', '),
          relatedProjects: (m.relatedProjects ?? []).join(', '),
          published: m.published,
        }),
      );
    }
  }

  protected suggestSlug(): void {
    const c = this.form.controls;
    if (this.isNew && !c.slug.value && c.client.value) {
      c.slug.setValue(slugify(c.client.value));
    }
  }

  protected save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    const mission: Mission = {
      slug: v.slug,
      client: v.client.trim(),
      sector: v.sector.trim(),
      role: v.role.trim(),
      startDate: v.startDate,
      endDate: v.endDate || null,
      summary: v.summary.trim(),
      context: v.context.trim(),
      actions: splitLines(v.actions),
      results: splitLines(v.results).map((line) => {
        const [value, ...label] = line.split('|');
        return { value: value.trim(), label: label.join('|').trim() };
      }).filter((r) => r.value && r.label),
      stack: splitList(v.stack),
      relatedArticles: splitList(v.relatedArticles),
      relatedProjects: splitList(v.relatedProjects),
      published: v.published,
    };
    this.persist(this.api.saveMission(mission));
  }

  protected delete(): void {
    this.remove(this.api.deleteMission(this.slug!));
  }
}
