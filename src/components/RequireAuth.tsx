import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { LandingRoute } from '@/landing/LandingRoute';

export function RequireAuth() {
  const { session, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="grid min-h-dvh place-items-center" role="status">
        <span className="h-6 w-6 animate-spin rounded-full border-2 border-slate-300 border-t-brand-600" />
        <span className="sr-only">Chargement…</span>
      </div>
    );
  }

  if (!session) {
    // Un visiteur qui arrive sur l'adresse principale voit la page d'accueil publique ; les
    // autres pages de l'application demandent de se connecter.
    if (location.pathname === '/') return <LandingRoute />;
    return <Navigate to="/connexion" replace state={{ from: location }} />;
  }

  return <Outlet />;
}
