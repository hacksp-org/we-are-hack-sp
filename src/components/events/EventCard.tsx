import { Link } from 'react-router-dom';
import { themeFor } from '../../content/eventThemes';
import { coverOf, shortPlace, type EventInfo } from '../../lib/events';
import { paths } from '../../lib/paths';
import { Photo } from '../ui/Photo';
import { CornerShard } from '../ui/Shards';

/** The tall card used on the home strip: photo, event colour, name, date. */
export function EventCard({ event }: { event: EventInfo }) {
  const theme = themeFor(event.id, event.name);
  const pt = event.translations.pt;
  return (
    <Link
      to={paths.event(event.id)}
      className="relative block min-h-[360px] overflow-hidden max-md:min-h-[290px] rounded-card transition-transform duration-200 hover:-translate-y-1 hover:-rotate-1"
      style={{ background: theme.bg, color: theme.fg }}
    >
      <Photo src={coverOf(event)} tone={theme.bg} />
      <div aria-hidden="true" className="absolute inset-0" style={{ background: theme.overlay }} />
      <CornerShard fill={theme.shard} />
      <div className="absolute inset-x-[26px] bottom-[26px] max-md:inset-x-5 max-md:bottom-5 flex flex-col gap-2.5">
        <span className="font-mono text-[13px]">
          {pt.date} · {shortPlace(pt.location)}
        </span>
        <span className="text-[clamp(44px,4.4vw,60px)] max-md:text-[32px] font-bold leading-none tracking-tightest" style={{ textShadow: theme.titleShadow }}>
          {theme.title}
        </span>
        <span className="flex flex-wrap items-center justify-between gap-2.5">
          {theme.partner && <span className="font-bold">{theme.partner}</span>}
          <span className="rounded-full border-[1.5px] border-current px-2.5 py-1 font-mono text-xs">
            {event.status === 'upcoming' ? 'inscrições abertas' : 'encerrado'}
          </span>
        </span>
      </div>
    </Link>
  );
}
