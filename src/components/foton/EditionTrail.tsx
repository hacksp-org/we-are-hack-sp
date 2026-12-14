import { Link } from 'react-router-dom';
import { editions, type Edition } from '../../content/foton';
import { useEvent } from '../../lib/events';
import { paths } from '../../lib/paths';
import { Reveal } from '../ui/Reveal';

/**
 * The Fóton editions as a trail: a dashed line down the page, one Estrelinha
 * per stop. An edition with an event page is a link; the others are
 * "em breve" and deliberately not clickable.
 */
export function EditionTrail() {
  return (
    <ol className="relative mx-auto flex max-w-[920px] flex-col gap-8">
      <span aria-hidden="true" className="absolute bottom-10 left-[34px] top-10 w-0 border-l-2 border-dashed border-white/25 md:left-[46px]" />
      {editions.map((edition, i) => (
        <Reveal key={edition.id} delay={i * 100}>
          <li className="relative flex items-start gap-4 md:gap-8">
            <Star edition={edition} index={i} />
            <EditionCard edition={edition} number={i + 1} />
          </li>
        </Reveal>
      ))}
    </ol>
  );
}

function Star({ edition, index }: { edition: Edition; index: number }) {
  const soon = edition.status === 'soon';
  return (
    <span
      aria-hidden="true"
      className="relative z-[1] flex h-[70px] w-[70px] shrink-0 items-center justify-center rounded-full border-2 md:h-[94px] md:w-[94px]"
      style={{ background: edition.bg, borderColor: soon ? `${edition.fg}55` : edition.fg }}
    >
      <img
        src={edition.star}
        alt=""
        className={`float h-[78%] w-[78%] object-contain ${soon ? 'opacity-70 saturate-50' : ''}`}
        style={{ animationDelay: `${index * -1.4}s` }}
      />
    </span>
  );
}

function EditionCard({ edition, number }: { edition: Edition; number: number }) {
  // Date comes from events.json for editions that have an event.
  const { event } = useEvent(edition.eventId ?? '');
  const when = event?.translations.pt.date ?? edition.when;
  const soon = edition.status === 'soon';

  const body = (
    <>
      <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
        <span className="rounded-full border border-current px-2.5 py-1">{number === 1 ? '1º hackathon do Fóton' : `edição ${number}`}</span>
        <span className={`rounded-full px-2.5 py-1 font-bold ${soon ? 'bg-white/15' : 'bg-red text-white'}`}>
          {soon ? 'em breve' : edition.status === 'open' ? 'inscrições abertas' : 'encerrado'}
        </span>
      </div>
      <h3 className="mt-3 text-[clamp(32px,4vw,48px)] font-bold leading-none tracking-tightest">Fóton {edition.name}</h3>
      <p className="mt-2 italic opacity-80">{edition.idea}</p>
      <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-1 font-mono text-sm">
        <div>
          <dt className="sr-only">Formato</dt>
          <dd>{edition.format}</dd>
        </div>
        <div>
          <dt className="sr-only">Quando</dt>
          <dd>{when}</dd>
        </div>
      </dl>
      {!soon && <p className="mt-4 font-bold">Ver o {edition.name} →</p>}
    </>
  );

  const className = 'min-w-0 flex-1 rounded-card p-6 md:p-8';
  const style = { background: edition.bg, color: edition.fg };

  if (edition.eventId && !soon) {
    return (
      <Link to={paths.event(edition.eventId)} className={`${className} block transition-transform hover:-translate-y-1`} style={style}>
        {body}
      </Link>
    );
  }
  return (
    <div aria-disabled="true" className={`${className} select-none border border-dashed`} style={{ ...style, borderColor: `${edition.fg}55`, opacity: 0.88 }}>
      {body}
    </div>
  );
}
