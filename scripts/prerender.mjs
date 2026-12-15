// Prérendu des pages publiques, lancé après `vite build` et `vite build --ssr` (voir « build »
// dans package.json). Écrit dans dist/ :
//   - index.html : la page d'accueil en HTML complet (titre, description, contenu, tarifs) ;
//   - <page>/index.html : les pages légales, lisibles sans JavaScript ;
//   - spa.html : la coquille vide de l'application, servie pour toutes les autres adresses.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import ts from 'typescript';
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
// doivent rester masqués au repos, marqués data-reste-masque), et les réponses de la FAQ sont
// toutes ouvertes.
const noScriptStyle =
  '<noscript><style>[data-prerendered] [style*="opacity:0"]:not([data-reste-masque]){opacity:1!important;transform:none!important}[data-faq-reponse]{height:auto!important;visibility:visible!important}</style></noscript>';
// Avec JavaScript, la page d'accueil prérendue reste masquée : l'application l'affiche avec
// ses animations dès qu'elle a démarré, comme avant.
const hideForApp =
  '<script>document.documentElement.classList.add("js")</script><style>.js [data-prerendered="home"]{display:none}</style>';

const SITE = 'https://www.uptimizz.com';

/** Balises d'aperçu pour les liens partagés (WhatsApp, LinkedIn, Facebook, X). */
function socialTags({ path: route, title, description }) {
  return [
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Uptimizz" />`,
    `<meta property="og:locale" content="fr_FR" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:url" content="${SITE}${route}" />`,
    `<meta property="og:image" content="${SITE}/og-image.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ];
}

function page(
  { path: route, title, description, html },
  { hidden = false, staticOnly = false, indexable = true } = {},
) {
  const head = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    ...(indexable
      ? [
          `<link rel="canonical" href="${SITE}${route}" />`,
          ...socialTags({ path: route, title, description }),
        ]
      : ['<meta name="robots" content="noindex" />']),
    ...lazyCss,
    noScriptStyle,
    ...(hidden ? [hideForApp] : []),
  ].join('\n    ');
  const base = staticOnly
    ? // Page autonome : sans le script de l'application (qui redirigerait vers la connexion).
      template
        .replace(/\s*<script type="module"[^>]*><\/script>/g, '')
        .replace(/\s*<link rel="modulepreload"[^>]*>/g, '')
    : template;
  return base
    .replace(/<title>[\s\S]*?<\/title>/, head)
    .replace(
      '<div id="root"></div>',
      `<div id="root"><div data-prerendered="${hidden ? 'home' : 'page'}">${html}</div></div>`,
    );
}

const spa = template.replace(
  /<title>[\s\S]*?<\/title>/,
  [
    '<title>Uptimizz</title>',
    '<meta name="description" content="Uptimizz, ton espace pour optimiser ton profil LinkedIn." />',
    ...socialTags({
      path: '/',
      title: 'Uptimizz',
      description: 'Uptimizz, ton espace pour optimiser ton profil LinkedIn.',
    }),
  ].join('\n    '),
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

// Page « introuvable » : Vercel la sert avec le code 404 pour toute adresse inconnue.
fs.writeFileSync(
  path.join(dist, '404.html'),
  page(ssr.renderNotFound(), { staticOnly: true, indexable: false }),
);
console.log('prérendu : 404.html');

// Plan du site pour les moteurs de recherche.
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${ssr.PUBLIC_PATHS.map(
    (p) => `  <url><loc>${SITE}${p}</loc><lastmod>${today}</lastmod></url>`,
  ).join('\n')}\n</urlset>\n`,
);
console.log(`prérendu : sitemap.xml (${ssr.PUBLIC_PATHS.length} adresses)`);

checkAppRoutes();

fs.rmSync(ssrDir, { recursive: true, force: true });

/**
 * Chaque adresse de l'application (src/App.tsx) doit être servie par spa.html dans
 * vercel.json ; sinon elle répondrait « introuvable » au rechargement. Le build échoue avec
 * la liste des adresses oubliées.
 */
function checkAppRoutes() {
  const file = path.join(root, 'src/App.tsx');
  const source = ts.createSourceFile(
    file,
    fs.readFileSync(file, 'utf8'),
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const paths = [];
  const visit = (node, prefix) => {
    let next = prefix;
    const opening = ts.isJsxElement(node)
      ? node.openingElement
      : ts.isJsxSelfClosingElement(node)
        ? node
        : null;
    if (opening && opening.tagName.getText() === 'Route') {
      const attr = opening.attributes.properties.find(
        (a) => ts.isJsxAttribute(a) && a.name.getText() === 'path',
      );
      const value =
        attr?.initializer && ts.isStringLiteral(attr.initializer) ? attr.initializer.text : null;
      if (value && value !== '*') {
        next = value.startsWith('/') ? value : `${prefix.replace(/\/$/, '')}/${value}`;
        paths.push(next);
      }
    }
    ts.forEachChild(node, (child) => visit(child, next));
  };
  visit(source, '/');

  const config = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8'));
  const toRegex = (src) =>
    new RegExp(
      '^' +
        src
          .replace(/:\w+\(([^)]+)\)/g, '($1)')
          .replace(/:\w+\*/g, '.*')
          .replace(/:\w+/g, '[^/]+') +
        '$',
    );
  const spaRules = (config.rewrites ?? [])
    .filter((r) => r.destination === '/spa.html')
    .map((r) => toRegex(r.source));
  const missing = paths
    .map((p) => p.replace(/:\w+/g, 'x'))
    .filter((p) => !spaRules.some((re) => re.test(p)));
  if (missing.length) {
    throw new Error(
      `Adresses de l'application absentes de vercel.json (rewrites vers /spa.html) : ${missing.join(', ')}`,
    );
  }
  console.log(`prérendu : ${paths.length} adresses de l'application couvertes par vercel.json`);
}
