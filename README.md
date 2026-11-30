# portfolio-web

Site du portfolio en **Angular** (composants standalone, signals, sans zone.js),
**prérendu en pages HTML statiques** et servi par **S3 + CloudFront**.

![ci](https://github.com/OWNER/portfolio-web/actions/workflows/ci.yml/badge.svg)
![deploy](https://github.com/OWNER/portfolio-web/actions/workflows/deploy.yml/badge.svg)

## Comment ça marche

```
API (portfolio-api) ──► scripts/fetch-content.mjs ──► src/app/content/data.generated.ts
                                                            │
                                     ng build (prérendu) ◄──┘
                                            │
                    dist/portfolio-web/browser/missions/<slug>/index.html …
                                            │
                                  S3 ──► CloudFront ──► visiteur
```

- **Au build**, le script récupère les missions, projets et articles publiés, et convertit
  le Markdown des articles en HTML. Angular génère ensuite **une page HTML par URL**.
- **Pour le visiteur**, tout est statique : chargement instantané, bon référencement,
  aperçus LinkedIn corrects, et la Lambda n'est pas appelée à chaque visite.
- **Dans le navigateur**, Angular reprend la main (hydratation) pour l'interactivité :
  filtres par techno, recherche d'articles, terminal caché (**Ctrl+K**), formulaire de contact.

## Pages

| URL | Contenu |
|---|---|
| `/` | Accueil : carte de compétences animée, parcours en `git log`, derniers articles |
| `/missions`, `/missions/:slug` | Missions avec filtres par techno, fiche détaillée |
| `/projets`, `/projets/:slug` | Projets personnels |
| `/articles`, `/articles/:slug` | Blog technique avec recherche |
| `/contact` | Formulaire (champ piège anti-robots, limite côté API) |
| `/404` | Page renvoyée par CloudFront pour toute URL inconnue (y compris un slug inexistant) |

## Lancer en local

Prérequis : Node 22 (22.12 ou plus récent, exigé par Angular 20).

```bash
npm install
npm start                 # http://localhost:4200, avec le contenu d'exemple
```

Avec l'API locale (voir portfolio-api) :

```bash
API_URL=http://localhost:8080 npm run fetch-content
npm start
```

> En local, le formulaire de contact et le compteur de visites appellent l'API depuis
> `http://localhost:4200` : il faut que l'API locale autorise cette origine (CORS).
> En AWS, c'est API Gateway qui gère CORS (`allowed_origins` dans portfolio-infra).

Build de production : `npm run build` (résultat dans `dist/portfolio-web/browser`).

> Après le premier `npm install`, committe le `package-lock.json` : les pipelines
> utiliseront alors `npm ci` (installation reproductible).

## Pipelines

| Workflow | Quand | Étapes |
|---|---|---|
| `ci.yml` | pull request | installation, vérification des types, build avec prérendu |
| `deploy.yml` | push sur `main`, `repository_dispatch` (`content-updated`) ou lancement manuel | contenu depuis l'API → build → S3 (cache d'un an pour JS/CSS hachés, une heure pour favicon/robots, HTML revalidé à chaque visite) → invalidation CloudFront → vérification (accueil + code 404) → **validation** → prod |

Le back-office (étape suivante) déclenchera `content-updated` à chaque publication :
le site se reconstruit tout seul.

### Variables GitHub

| Où | Variable | Valeur (sorties de portfolio-infra) |
|---|---|---|
| Repo | `AWS_REGION` | `eu-west-3` |
| Repo | `AWS_ROLE_ARN` | `github_role_arns.web` du bootstrap |
| Environnements `dev` et `prod` | `API_URL` | `api_url` de `live/<env>/api` |
| Environnements `dev` et `prod` | `S3_BUCKET`, `CLOUDFRONT_ID`, `SITE_URL` | `bucket_name`, `distribution_id`, `site_url` de `live/<env>/site` |
