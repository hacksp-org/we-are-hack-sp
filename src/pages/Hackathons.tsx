import { Link } from 'react-router-dom';
import { EventRowSkeleton, LoadError } from '../components/ui/Skeleton';
import { PageHead } from '../components/layout/PageHead';
import { Button } from '../components/ui/Button';
import { Mascot } from '../components/ui/Mascot';
import { Photo } from '../components/ui/Photo';
import { Reveal } from '../components/ui/Reveal';
import { CornerShard } from '../components/ui/Shards';
import { themeFor } from '../content/eventThemes';
import { coverOf, useEvents, type EventInfo } from '../lib/events';
import { paths } from '../lib/paths';
import { usePageTitle } from '../lib/usePageTitle';

/** Every event in events.json: what is coming, then what already happened. */
export function Hackathons() {
  usePageTitle('Hackathons');
  const { upcoming, past, loading, failed, retry } = useEvents();

  return (
    <>
      <PageHead label="hackathons" title="Tudo o que o Hack SP já fez, e o que vem por aí." />

      <section className="shell pb-14">
        <h2 className="mb-4 text-2xl max-md:text-xl font-bold">Próximos</h2>
        {upcoming.length ? (
          <div className="flex flex-col gap-[18px]">
            {upcoming.map((event) => (
              <EventRow key={event.id} event={event} />
            ))}
          </div>
        ) : loading ? (
          <EventRowSkeleton />
        ) : (
          !failed && (
            <div className="flex flex-wrap items-center gap-6 rounded-card border-2 border-dashed border-white/30 p-7">
              <Mascot kind="hoodie" className="w-[150px]" />
              <div className="min-w-[240px] flex-1">
                <h3 className="text-[22px] max-md:text-lg font-bold">O próximo hackathon ainda tá sendo preparado.</h3>
                <p className="mt-2 text-muted">Cria sua conta agora: quando abrir, você fica sabendo primeiro, por e-mail.</p>
              </div>
              <Button to={paths.join}>Quero participar</Button>
            </div>
          )
        )}
      </section>

      <section className="shell pb-24">
        <h2 className="mb-4 text-2xl max-md:text-xl font-bold">Já aconteceram</h2>
        {loading && <EventRowSkeleton />}
        {failed && <LoadError onRetry={retry} />}
        <div className="flex flex-col gap-[18px]">
          {past.map((event) => (
            <EventRow key={event.id} event={event} />
          ))}
        </div>
      </section>
    </>
  );
}

function EventRow({ event }: { event: EventInfo }) {
  const theme = themeFor(event.id, event.name);
  const pt = event.translations.pt;
  return (
    <Reveal>
      <article className="relative flex flex-wrap overflow-hidden rounded-[28px]" style={{ background: theme.bg, color: theme.fg }}>
        <CornerShard className="z-[1] h-[90px] w-[26%]" fill={theme.shard} />
        {coverOf(event) && (
          <div className="relative min-h-[320px] flex-[1_1_420px]">
            <Photo src={coverOf(event)} tone={theme.bg} alt={`Foto do ${theme.title || event.name}`} />
          </div>
        )}
        <div className="flex flex-[1_1_460px] flex-col gap-3.5 p-7 md:p-9">
          <span className="font-mono text-[13px] min-[1000px]:mt-12">
            {pt.date} · {pt.location.split(' - ')[0]}
          </span>
          <h3 className="text-[clamp(40px,4.6vw,64px)] max-md:text-[32px] font-bold leading-none tracking-tightest" style={{ textShadow: theme.titleShadow }}>
            {theme.title || event.name}
          </h3>
          {theme.partner && <p className="font-bold">{theme.partner}</p>}
          <p className="whitespace-pre-line leading-[1.6] opacity-90">{pt.description.trim()}</p>
          {event.stats && (
            <dl className="flex flex-wrap gap-6 font-mono text-sm">
              <Stat label="participantes" value={event.stats.participants} />
              <Stat label="projetos" value={event.stats.projects} />
              <Stat label="duração" value={event.stats.duration} />
            </dl>
          )}
          <div className="mt-auto flex flex-wrap gap-2.5 pt-2">
            <Link to={paths.event(event.id)} className="inline-flex min-h-[46px] items-center rounded-full bg-white px-5 font-bold text-ink">
              Ver detalhes →
            </Link>
            {event.videoUrl && (
              <a href={event.videoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[46px] items-center rounded-full border border-current px-5 font-bold">
                ▶ Ver o vídeo
              </a>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="opacity-75">{label}</dt>
      <dd className="text-2xl font-bold">{value}</dd>
    </div>
  );
}
