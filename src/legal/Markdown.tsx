import { Fragment, type ReactNode } from 'react';

/*
 * Rendu d'un petit sous-ensemble de Markdown, pour les pages légales : titres « ## »,
 * paragraphes (un retour à la ligne = saut de ligne), listes « - », tableaux « | », et en
 * ligne **gras**, *italique* et [liens](adresse). Le rendu est identique côté serveur (HTML
 * statique) et dans l'application.
 */

/** Espaces insécables de la typographie française : avant « : ; ? ! » et dans les guillemets. */
function typo(text: string) {
  return text.replace(/ ([:;?!»])/g, ' $1').replace(/« /g, '« ');
}

const linkClass =
  'text-al-blue underline decoration-al-blue/30 underline-offset-2 transition-colors hover:decoration-al-blue';

function inline(text: string, key = 'i'): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\*(.+?)\*|\[(.+?)\]\((.+?)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let n = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(typo(text.slice(last, m.index)));
    const k = `${key}-${n++}`;
    if (m[1] !== undefined) {
      out.push(
        <strong key={k} className="font-semibold text-al-ink">
          {inline(m[1], k)}
        </strong>,
      );
    } else if (m[2] !== undefined) {
      out.push(<em key={k}>{inline(m[2], k)}</em>);
    } else {
      out.push(
        <a key={k} href={m[4]} className={linkClass}>
          {inline(m[3], k)}
        </a>,
      );
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(typo(text.slice(last)));
  return out;
}

function lines(text: string, key: string) {
  return text.split('\n').map((line, i) => (
    <Fragment key={`${key}-${i}`}>
      {i > 0 && <br />}
      {inline(line, `${key}-${i}`)}
    </Fragment>
  ));
}

export function Markdown({ source }: { source: string }) {
  const blocks = source.trim().split(/\n\s*\n/);
  return (
    <>
      {blocks.map((raw, b) => {
        const block = raw.trim();
        const key = `b${b}`;
        if (block.startsWith('## ')) {
          return (
            <h2 key={key} className="al-h4 mt-6 text-balance text-al-ink first:mt-0">
              {inline(block.slice(3), key)}
            </h2>
          );
        }
        if (block.startsWith('- ')) {
          return (
            <ul key={key} className="flex list-disc flex-col gap-2 pl-5 marker:text-al-blue">
              {block
                .split('\n')
                .map((l) => l.replace(/^- /, ''))
                .map((item, i) => (
                  <li key={i} className="al-p !text-al-ink/80">
                    {inline(item, `${key}-${i}`)}
                  </li>
                ))}
            </ul>
          );
        }
        if (block.startsWith('|')) {
          const rows = block
            .split('\n')
            .filter((l) => !/^\|\s*-/.test(l))
            .map((l) =>
              l
                .replace(/^\||\|$/g, '')
                .split('|')
                .map((c) => c.trim()),
            );
          const [head, ...body] = rows;
          return (
            <div key={key} className="overflow-x-auto rounded-xl border border-al-line">
              <table className="w-full border-collapse text-left">
                <thead className="bg-al-soft">
                  <tr>
                    {head.map((c, i) => (
                      <th key={i} className="al-p14 px-4 py-3 !text-al-ink">
                        {inline(c, `${key}-h${i}`)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {body.map((r, i) => (
                    <tr key={i} className="border-t border-al-line">
                      {r.map((c, j) => (
                        <td key={j} className="al-p14 px-4 py-3 !text-al-ink/80">
                          {inline(c, `${key}-${i}-${j}`)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        return (
          <p key={key} className="al-p !text-al-ink/80">
            {lines(block, key)}
          </p>
        );
      })}
    </>
  );
}
