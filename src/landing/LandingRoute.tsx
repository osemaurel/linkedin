import { lazy, Suspense } from 'react';

// Page d'accueil publique : chargée à la demande, pour ne pas alourdir l'application.
const Landing = lazy(() => import('./Landing'));

export function LandingRoute() {
  return (
    <Suspense fallback={null}>
      <Landing />
    </Suspense>
  );
}
