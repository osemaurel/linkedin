import { lazy, Suspense } from 'react';
import { useLocation } from 'react-router-dom';
import { prerenderedFor } from '@/prerendered';
import type { LegalPage } from './content';

// Chargée à la demande : elle partage les styles et l'animation de la page d'accueil.
const LegalPageView = lazy(() => import('./LegalPageView'));

export function LegalRoute({ page }: { page: LegalPage }) {
  const { pathname } = useLocation();
  const html = prerenderedFor(pathname);
  return (
    <Suspense
      fallback={
        html ? (
          <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: html }} />
        ) : null
      }
    >
      <LegalPageView page={page} />
    </Suspense>
  );
}
