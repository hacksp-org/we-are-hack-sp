import ReactMarkdown from 'react-markdown';
import { Link } from 'react-router-dom';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';
import conduct from '../content/legal/conduct.pt.md?raw';
import safeguarding from '../content/legal/safeguarding.pt.md?raw';
import terms from '../content/legal/terms.pt.md?raw';
import { paths } from '../lib/paths';
import { usePageTitle } from '../lib/usePageTitle';

/**
 * The three rule documents. The text is Markdown in src/content/legal, edited
 * there; this page only lays it out: a reading column, the summary quote as a
 * box, and a switcher between the documents. Deliberately no animation.
 */
const documents = {
  conduct: { title: 'Código de conduta', to: paths.conduct, source: conduct },
  terms: { title: 'Termos e privacidade', to: paths.terms, source: terms },
  safeguarding: { title: 'Proteção de menores', to: paths.safeguarding, source: safeguarding },
};
export type LegalDoc = keyof typeof documents;

/** Splits `---\nkey: value\n---` front matter from the body. */
function parse(source: string): { meta: Record<string, string>; body: string } {
  const match = source.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!match) return { meta: {}, body: source };
  const meta = Object.fromEntries(
    match[1]
      .split('\n')
      .map((line) => line.split(/:\s*/))
      .filter((pair) => pair.length >= 2)
      .map(([key, ...rest]) => [key.trim(), rest.join(':').trim()]),
  );
  return { meta, body: source.slice(match[0].length) };
}

const formatDate = (iso?: string) => {
  if (!iso) return null;
  const date = new Date(`${iso}T12:00:00`);
  return Number.isNaN(date.getTime()) ? iso : date.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
};

export function Legal({ doc }: { doc: LegalDoc }) {
  const { title, source } = documents[doc];
  const { meta, body } = parse(source);
  usePageTitle(title);
  // The Markdown starts with its own "# Title"; the page renders the title itself.
  const content = body.replace(/^\s*#\s+.+\n/, '');

  return (
    <div className="shell flex flex-wrap items-start gap-12 pb-24 pt-[140px] max-md:pt-[108px]">
      <nav aria-label="Documentos" className="flex max-w-none flex-[1_1_100%] gap-1.5 overflow-x-auto md:max-w-[260px] md:flex-[1_1_220px] md:flex-col md:gap-1">
        <p className="mb-2.5 hidden font-mono text-xs text-faint md:block">DOCUMENTOS</p>
        {Object.entries(documents).map(([key, item]) => (
          <Link
            key={key}
            to={item.to}
            aria-current={key === doc ? 'page' : undefined}
            className={`shrink-0 whitespace-nowrap rounded-xl px-3.5 py-2.5 font-bold ${key === doc ? 'bg-red text-white' : 'text-white hover:bg-card'}`}
          >
            {item.title}
          </Link>
        ))}
      </nav>
      <article className="doc min-w-0 max-w-prose flex-[999_1_560px]">
        <h1 className="text-[clamp(36px,4.4vw,52px)] max-md:text-[30px] font-bold leading-[1.05] tracking-[-0.025em]">{meta.title ?? title}</h1>
        {meta.updated && <p className="mt-3 font-mono text-[13px] text-faint">Atualizado em {formatDate(meta.updated)}</p>}
        <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSlug]}>
          {content}
        </ReactMarkdown>
      </article>
    </div>
  );
}
