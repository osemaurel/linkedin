// Prérendu des pages publiques, lancé après `vite build` et `vite build --ssr` (voir « build »
// dans package.json). Écrit dans dist/ :
//   - index.html : la page d'accueil en HTML complet (titre, description, contenu, tarifs) ;
//   - <page>/index.html : les pages légales, lisibles sans JavaScript ;
//   - spa.html : la coquille vide de l'application, servie pour toutes les autres adresses.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { loadEnv } from 'vite';

// Version de production de React pour le rendu serveur.
process.env.NODE_ENV ??= 'production';

const root = process.cwd();
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

// React prévient que useLayoutEffect ne fait rien côté serveur : c'est attendu ici.
const consoleError = console.error;
console.error = (...args) => {
  if (String(args[0]).includes('useLayoutEffect does nothing on the server')) return;
  consoleError(...args);
};

const ssr = await import(pathToFileURL(path.join(ssrDir, 'prerender.js')).href);
const env = loadEnv('production', root, 'VITE_');

/** Packs actifs au moment du build ; sans réponse, la page garde des tirets à la place des prix. */
async function fetchPacks() {
  const url = `${env.VITE_SUPABASE_URL}/functions/v1/public-pricing`;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
      if (res.ok) return (await res.json()).packs ?? null;
      console.warn(`prérendu : tarifs indisponibles (${res.status}), essai ${attempt}`);
    } catch (err) {
      console.warn(`prérendu : tarifs indisponibles (${err.message}), essai ${attempt}`);
    }
  }
  return null;
}

const escape = (s) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Feuilles de style chargées à la demande par l'application (page d'accueil, pages légales) :
// sans JavaScript, le HTML statique doit les lier lui-même.
const lazyCss = fs
  .readdirSync(path.join(dist, 'assets'))
  .filter((f) => f.endsWith('.css') && !template.includes(f))
  .map((f) => `<link rel="stylesheet" crossorigin href="/assets/${f}" />`);

// Sans JavaScript, les éléments qui apparaissent en fondu restent visibles (sauf ceux qui
// doivent rester masqués au repos, marqués data-reste-masque).
const noScriptStyle =
  '<noscript><style>[data-prerendered] [style*="opacity:0"]:not([data-reste-masque]){opacity:1!important;transform:none!important}</style></noscript>';
// Avec JavaScript, la page d'accueil prérendue reste masquée : l'application l'affiche avec
// ses animations dès qu'elle a démarré, comme avant.
const hideForApp =
  '<script>document.documentElement.classList.add("js")</script><style>.js [data-prerendered="home"]{display:none}</style>';

function page({ path: route, title, description, html }, { hidden = false } = {}) {
  const head = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    `<link rel="canonical" href="https://www.uptimizz.com${route === '/' ? '/' : route}" />`,
    ...lazyCss,
    noScriptStyle,
    ...(hidden ? [hideForApp] : []),
  ].join('\n    ');
  return template
    .replace(/<title>[\s\S]*?<\/title>/, head)
    .replace(
      '<div id="root"></div>',
      `<div id="root"><div data-prerendered="${hidden ? 'home' : 'page'}">${html}</div></div>`,
    );
}

const spa = template.replace(
  /<title>[\s\S]*?<\/title>/,
  '<title>Uptimizz</title>\n    <meta name="description" content="Uptimizz, ton espace pour optimiser ton profil LinkedIn." />',
);
fs.writeFileSync(path.join(dist, 'spa.html'), spa);

const packs = await fetchPacks();
fs.writeFileSync(path.join(dist, 'index.html'), page(ssr.renderHome(packs), { hidden: true }));
console.log(`prérendu : / ${packs ? `(${packs.length} packs)` : '(sans les prix)'}`);

for (const rendered of ssr.renderLegalPages()) {
  const dir = path.join(dist, rendered.path.replace(/^\//, ''));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), page(rendered));
  console.log(`prérendu : ${rendered.path}`);
}

fs.rmSync(ssrDir, { recursive: true, force: true });
