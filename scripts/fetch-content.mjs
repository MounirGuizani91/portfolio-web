// -----------------------------------------------------------------------------
// Récupère le contenu publié depuis l'API, AVANT le build Angular.
//
// Le site est ensuite prérendu à partir de ces données : chaque mission,
// projet et article devient une vraie page HTML statique (SEO, rapidité),
// et la Lambda n'est pas appelée à chaque visite.
//
//   API_URL=https://xxx.execute-api.eu-west-3.amazonaws.com npm run fetch-content
//
// Sans API_URL, le contenu d'exemple déjà présent est conservé.
// -----------------------------------------------------------------------------
import { writeFile } from 'node:fs/promises';
import { marked } from 'marked';

const API_URL = (process.env.API_URL ?? '').replace(/\/$/, '');
const OUT_DIR = new URL('../src/app/content/', import.meta.url);

async function get(path) {
  const response = await fetch(`${API_URL}${path}`, { headers: { accept: 'application/json' } });
  if (!response.ok) {
    throw new Error(`GET ${path} : HTTP ${response.status}`);
  }
  return response.json();
}

async function main() {
  if (!API_URL) {
    console.log('API_URL absente : contenu d\'exemple conservé.');
    return;
  }

  console.log(`Récupération du contenu depuis ${API_URL}`);
  const [missions, projects, articleList] = await Promise.all([
    get('/missions'),
    get('/projects'),
    get('/articles'),
  ]);

  // Le Markdown des articles est converti en HTML ici, au build :
  // pas de bibliothèque Markdown dans le bundle du navigateur.
  const articles = [];
  for (const meta of articleList) {
    const detail = await get(`/articles/${meta.slug}`);
    articles.push({ ...detail.article, html: await marked.parse(detail.content ?? '') });
  }

  const content = {
    generatedAt: new Date().toISOString(),
    missions,
    projects,
    articles,
  };

  const data =
    '// Fichier généré par scripts/fetch-content.mjs à partir de l\'API : ne pas modifier à la main.\n' +
    "import { SiteContent } from './models';\n\n" +
    `export const CONTENT: SiteContent = ${JSON.stringify(content, null, 2)};\n`;
  await writeFile(new URL('data.generated.ts', OUT_DIR), data, 'utf8');

  const config =
    '// Fichier généré par scripts/fetch-content.mjs : ne pas modifier à la main.\n' +
    `export const API_URL = ${JSON.stringify(API_URL)};\n` +
    // Infos de build affichées dans le statut live du site (en-tête)
    `export const BUILD = ${JSON.stringify({
      sha: (process.env.GITHUB_SHA ?? 'local').slice(0, 7),
      env: process.env.DEPLOY_ENV ?? 'local',
      builtAt: new Date().toISOString(),
      repo: 'MounirGuizani91/portfolio-web',
      siteUrl: (process.env.SITE_URL ?? '').replace(/\/$/, ''),
    })};\n`;
  await writeFile(new URL('config.generated.ts', OUT_DIR), config, 'utf8');

  console.log(`${missions.length} missions, ${projects.length} projets, ${articles.length} articles.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
