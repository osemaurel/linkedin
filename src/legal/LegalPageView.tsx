import { useEffect } from 'react';
import { Footer } from '@/landing/components/Footer';
import { LOGIN_HREF, SIGNUP_HREF } from '@/landing/components/links';
import { Logo } from '@/landing/components/Navbar';
import { Button } from '@/landing/components/primitives';
import '@/landing/landing.css';
import { LEGAL_LINKS, type LegalPage } from './content';
import { Markdown } from './Markdown';

/** Page légale aux couleurs de la page d'accueil : en-tête simple, texte, pied de page complet. */
export default function LegalPageView({
  page,
  legalNav = true,
}: {
  page: LegalPage;
  /** Liens vers les autres pages légales, au-dessus du titre. */
  legalNav?: boolean;
}) {
  useEffect(() => {
    document.title = `${page.title} · Uptimizz`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', page.description);
    document.body.style.backgroundColor = '#fcfcfc';
    window.scrollTo(0, 0);
  }, [page]);

  return (
    <div className="al-root min-h-dvh">
      <header className="flex w-full justify-center bg-white shadow-[0_1px_20px_rgba(0,0,0,0.03)]">
        <div className="flex w-full max-w-[1200px] items-center justify-between gap-4 px-4 py-3.5 tab:px-8 desk:px-12">
          <Logo href="/" label="Uptimizz, page d’accueil" />
          <div className="flex items-center gap-2 tab:gap-4">
            <a href={LOGIN_HREF} className="al-p hidden px-3 py-2 hover:text-al-ink tab:block">
              Connexion
            </a>
            <Button href={SIGNUP_HREF}>Créer mon compte</Button>
          </div>
        </div>
      </header>

      <main className="flex w-full justify-center">
        <article className="flex w-full max-w-[760px] flex-col gap-5 px-4 pb-20 pt-12 tab:px-8 tab:pt-16">
          {legalNav && (
            <nav aria-label="Pages légales" className="flex flex-wrap gap-x-4 gap-y-2">
              {LEGAL_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  aria-current={l.href === page.path ? 'page' : undefined}
                  className={`al-p14 ${l.href === page.path ? '!text-al-blue' : 'hover:text-al-ink'}`}
                >
                  {l.label}
                </a>
              ))}
            </nav>
          )}
          <div className="flex flex-col gap-2 border-b border-al-line pb-6 pt-4">
            <h1 className="al-h2 text-balance">{page.title}</h1>
            {page.updated && <p className="al-p14">Dernière mise à jour&nbsp;: {page.updated}</p>}
          </div>
          <div className="flex flex-col gap-4">
            <Markdown source={page.body} />
          </div>
        </article>
      </main>

      <Footer home="/" />
    </div>
  );
}
