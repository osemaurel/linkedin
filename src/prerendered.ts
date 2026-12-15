/**
 * HTML prérendu au build (page d'accueil et pages légales). Au démarrage, l'application le
 * garde de côté pour l'afficher pendant le chargement d'une page chargée à la demande : le
 * contenu déjà visible ne disparaît pas le temps que le JavaScript arrive.
 */
let snapshot: { path: string; html: string } | null = null;

export function capturePrerendered(root: HTMLElement) {
  const el = root.firstElementChild;
  if (el?.hasAttribute('data-prerendered')) {
    snapshot = { path: window.location.pathname.replace(/\/$/, '') || '/', html: el.innerHTML };
  }
}

/** HTML prérendu de la page actuelle, s'il correspond bien à l'adresse affichée. */
export function prerenderedFor(path: string): string | null {
  return snapshot && snapshot.path === (path.replace(/\/$/, '') || '/') ? snapshot.html : null;
}
