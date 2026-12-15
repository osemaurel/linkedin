import { COMPANY } from '@/legal/company';
import { LEGAL_LINKS } from '@/legal/content';
import { LOGIN_HREF, SIGNUP_HREF } from './links';
import { Button } from './primitives';
import { Logo } from './Navbar';

/** `home` : préfixe des ancres de la page d'accueil ('' sur la page d'accueil, '/' ailleurs). */
function columns(home: string) {
  return [
    {
      title: 'Sections',
      links: [
        { label: 'Fonctionnalités', href: `${home}#features` },
        { label: 'Avantages', href: `${home}#benefits` },
        { label: 'Pour qui', href: `${home}#pour-qui` },
        { label: 'Tarifs', href: `${home}#pricing` },
        { label: 'FAQ', href: `${home}#faq` },
      ],
    },
    {
      title: 'Compte',
      links: [
        { label: 'Créer un compte', href: SIGNUP_HREF },
        { label: 'Se connecter', href: LOGIN_HREF },
      ],
    },
    {
      title: 'Ressources',
      links: [
        { label: 'Comment ça marche', href: `${home}#how-it-works` },
        { label: 'Afrique francophone', href: `${home}#afrique` },
      ],
    },
    { title: 'Légal', links: LEGAL_LINKS },
  ];
}

const linkClass =
  'al-p block w-fit transition-colors duration-[400ms] [transition-timing-function:cubic-bezier(0.44,0,0.56,1)] hover:text-[#575757]';

export function Footer({ home = '' }: { home?: string }) {
  return (
    <footer className="flex w-full justify-center bg-white shadow-[0_-1px_20px_rgba(0,0,0,0.03)]">
      <div className="flex w-full max-w-[1200px] flex-col gap-8 px-[21px] pb-6 pt-12 tab:px-8 desk:px-12">
        <div className="flex flex-col gap-8 desk:flex-row desk:gap-8">
          <div className="flex flex-col gap-5 desk:flex-1">
            <div className="flex flex-col gap-2.5">
              <Logo
                className="self-start"
                href={home ? '/' : '#top'}
                label={home ? 'Uptimizz, page d’accueil' : undefined}
              />
              <p className="al-p max-w-[340px]">
                L’outil qui transforme ton profil LinkedIn en opportunités&nbsp;: un poste, des
                clients, des conversations.
              </p>
            </div>
            <Button href={SIGNUP_HREF} className="self-start">
              Créer mon compte
            </Button>
          </div>

          {/* Deux colonnes par ligne sur téléphone, largeur des liens sur tablette, colonnes égales sur ordinateur. */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 tab:flex tab:gap-8 desk:w-[720px] desk:gap-6">
            {columns(home).map((col) => (
              <nav
                key={col.title}
                aria-label={col.title}
                className="flex flex-col gap-3 desk:flex-1 desk:gap-4"
              >
                <h5 className="al-h5 text-al-ink">{col.title}</h5>
                <ul className="flex flex-col gap-2.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} className={linkClass}>
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {/* Identité de l'exploitant : relie le site à son immatriculation (RCCM). */}
        <div className="flex flex-col gap-3 border-t border-al-line pt-6">
          <p className="al-p14 max-w-[900px]">
            Uptimizz est un service édité et exploité par{' '}
            <strong className="font-semibold text-al-ink">{COMPANY.name}</strong>, entreprise
            individuelle immatriculée au Registre du Commerce et du Crédit Mobilier de Cotonou,
            République du Bénin — RCCM {COMPANY.rccm} · IFU {COMPANY.ifu}.
          </p>
          <p className="al-p14 max-w-[900px]">
            {COMPANY.address}, Bénin ·{' '}
            <a href={COMPANY.phoneHref} className="whitespace-nowrap hover:text-al-ink">
              {COMPANY.phone}
            </a>{' '}
            ·{' '}
            <a href={`mailto:${COMPANY.email}`} className="hover:text-al-ink">
              {COMPANY.email}
            </a>
          </p>
          <p className="al-p14">Paiements par mobile money. Prix affichés en francs CFA (XOF).</p>
          <p className="al-p14 !text-al-ink">
            © 2026 {COMPANY.name} — Uptimizz. Non affilié à LinkedIn.
          </p>
        </div>
      </div>
    </footer>
  );
}
