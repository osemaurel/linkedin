/**
 * Entrée de rendu serveur, utilisée seulement au build (scripts/prerender.mjs) : elle produit
 * le HTML statique de la page d'accueil et des pages légales, lisible sans JavaScript par les
 * visiteurs, les moteurs de recherche et les outils de vérification.
 */
import { renderToString } from 'react-dom/server';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Landing from './landing/Landing';
import { HOME_DESCRIPTION, HOME_TITLE } from './landing/meta';
import type { PublicPack } from './landing/publicPricing';
import { LEGAL_PAGES, NOT_FOUND_PAGE } from './legal/content';
import LegalPageView from './legal/LegalPageView';

export type Rendered = { path: string; title: string; description: string; html: string };

/** Page d'accueil, avec les packs lus au moment du build (les prix sont mis à jour en direct ensuite). */
export function renderHome(packs: PublicPack[] | null): Rendered {
  const client = new QueryClient();
  if (packs?.length) client.setQueryData(['public-pricing'], packs);
  const html = renderToString(
    <QueryClientProvider client={client}>
      <Landing />
    </QueryClientProvider>,
  );
  return { path: '/', title: HOME_TITLE, description: HOME_DESCRIPTION, html };
}

export function renderLegalPages(): Rendered[] {
  return LEGAL_PAGES.map((page) => ({
    path: page.path,
    title: `${page.title} · Uptimizz`,
    description: page.description,
    html: renderToString(<LegalPageView page={page} />),
  }));
}

/** Page « introuvable », servie en statique par Vercel avec le code 404. */
export function renderNotFound(): Rendered {
  return {
    path: NOT_FOUND_PAGE.path,
    title: `${NOT_FOUND_PAGE.title} · Uptimizz`,
    description: NOT_FOUND_PAGE.description,
    html: renderToString(<LegalPageView page={NOT_FOUND_PAGE} legalNav={false} />),
  };
}

/** Adresses des pages prérendues, pour le plan du site. */
export const PUBLIC_PATHS = ['/', ...LEGAL_PAGES.map((p) => p.path)];
