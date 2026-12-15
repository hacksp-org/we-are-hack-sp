import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { editions, type Edition } from '../../content/foton';
import { useEvent } from '../../lib/events';
import { paths } from '../../lib/paths';
import { Reveal } from '../ui/Reveal';

/**
 * The Fóton editions as a trail: a dashed line down the page and one
 * Estrelinha that walks down it as you scroll, stopping at each edition's
 * banner. An edition with an event page is a link; the others are
 * "em breve" and deliberately not clickable.
 */
export function EditionTrail() {
  const listRef = useRef<HTMLOListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [y, setY] = useState<number | null>(null); // star centre, px from the top of the list
  const [near, setNear] = useState(0); // edition the star is closest to

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;

    const place = () => {
      frame = 0;
      const list = listRef.current;
      const items = itemRefs.current.filter((el): el is HTMLLIElement => el !== null);
      if (!list || items.length === 0) return;
      // Where each banner's centre sits inside the list. Measured on screen, because
      // offsetTop is relative to Reveal's wrapper, not to the list.
      const top = list.getBoundingClientRect().top;
      const centres = items.map((el) => {
        const box = el.getBoundingClientRect();
        return box.top - top + box.height / 2;
      });
      // The star follows the middle of the screen, between the first and last banner.
      const focus = window.innerHeight * 0.5 - top;
      const clamped = Math.min(Math.max(focus, centres[0]), centres[centres.length - 1]);
      let nearest = 0;
      centres.forEach((c, i) => {
        if (Math.abs(c - clamped) < Math.abs(centres[nearest] - clamped)) nearest = i;
      });
      setNear(nearest);
      // Reduced motion: no gliding, the star just sits at the banner in view.
      setY(reduce ? centres[nearest] : clamped);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(place);
    };

    place();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    const settle = setTimeout(place, 600); // banners change height once events.json arrives
    return () => {
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      clearTimeout(settle);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <ol ref={listRef} className="relative mx-auto flex max-w-[920px] flex-col gap-8">
      <span aria-hidden="true" className="absolute bottom-10 left-[27px] top-10 w-0 border-l-2 border-dashed border-white/25 md:left-[46px]" />
      {editions.map((edition, i) => (
        <Reveal key={edition.id} delay={i * 100}>
          <li ref={(el) => {
              itemRefs.current[i] = el;
            }} className="relative flex items-start gap-4 md:gap-8">
            <span aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center md:h-[94px] md:w-[94px]">
              <span className="h-3.5 w-3.5 rounded-full border-2" style={{ background: edition.bg, borderColor: edition.fg }} />
            </span>
            <EditionCard edition={edition} number={i + 1} active={i === near} />
          </li>
        </Reveal>
      ))}
      {y !== null && <TravellingStar edition={editions[near]} y={y} />}
    </ol>
  );
}

function TravellingStar({ edition, y }: { edition: Edition; y: number }) {
  const soon = edition.status === 'soon';
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-0 z-[2] flex h-14 w-14 items-center justify-center rounded-full border-2 transition-[transform,background-color,border-color] duration-300 ease-out md:h-[94px] md:w-[94px]"
      style={{
        transform: `translateY(${y}px) translateY(-50%)`,
        background: edition.bg,
        borderColor: soon ? `${edition.fg}88` : edition.fg,
      }}
    >
      <img src={edition.star} alt="" className="wiggle h-[78%] w-[78%] object-contain" />
    </span>
  );
}

function EditionCard({ edition, number, active }: { edition: Edition; number: number; active: boolean }) {
  // Date comes from events.json for editions that have an event.
  const { event, loading } = useEvent(edition.eventId ?? '');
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
      <h3 className="mt-3 text-[clamp(32px,4vw,48px)] max-md:text-[26px] font-bold leading-none tracking-tightest">Fóton {edition.name}</h3>
      <p className="mt-2 italic opacity-80">{edition.idea}</p>
      <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-1 font-mono text-sm">
        <div>
          <dt className="sr-only">Formato</dt>
          <dd>{edition.format}</dd>
        </div>
        <div>
          <dt className="sr-only">Quando</dt>
          <dd>{loading && edition.eventId ? <span aria-hidden="true" className="skeleton inline-block h-4 w-28 rounded-full bg-current opacity-20 align-middle" /> : when}</dd>
        </div>
      </dl>
      {!soon && <p className="mt-4 font-bold">Ver o {edition.name} →</p>}
    </>
  );

  const className = 'rounded-card p-5 md:p-8';
  const style = { background: edition.bg, color: edition.fg };

  // The banner the star is at looks selected: full colour, a little bigger, a little restless.
  // The others step back. Three nested boxes because scale, sway and hover all use transform.
  const card =
    edition.eventId && !soon ? (
      <Link to={paths.event(edition.eventId)} className={`${className} block transition-transform hover:-translate-y-1`} style={style}>
        {body}
      </Link>
    ) : (
      <div aria-disabled="true" className={`${className} select-none border border-dashed`} style={{ ...style, borderColor: `${edition.fg}55` }}>
        {body}
      </div>
    );

  return (
    <div
      className={`min-w-0 flex-1 transition-[transform,filter,opacity] duration-500 ease-out ${
        active ? 'scale-[1.03] opacity-100' : 'scale-100 opacity-60 saturate-[0.35]'
      }`}
    >
      <div className={active ? 'sway' : ''}>{card}</div>
    </div>
  );
}
