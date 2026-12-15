import { Link, useParams } from 'react-router-dom';
import { WinnerCard } from '../components/home/ProjectsGallery';
import { Accordion } from '../components/ui/Accordion';
import { Button } from '../components/ui/Button';
import { Mascot } from '../components/ui/Mascot';
import { Photo } from '../components/ui/Photo';
import { Reveal } from '../components/ui/Reveal';
import { EventPageSkeleton } from '../components/ui/Skeleton';
import { EdgeShards } from '../components/ui/Shards';
import { themeFor } from '../content/eventThemes';
import { editionOf } from '../content/foton';
import { winnersOf } from '../content/projects';
import { coverOf, useEvent, type EventInfo } from '../lib/events';
import { links } from '../lib/links';
import { paths } from '../lib/paths';
import { usePageTitle } from '../lib/usePageTitle';

/** One label for every event's own website, so no two events word it differently. */
const OFFICIAL_SITE = 'Site oficial do evento';

/**
 * One event, entirely from events.json. Every block is optional: an event
 * with only name, date, place and description still gets a full page, and
 * gains sections (FAQ, schedule, photos, map) as the file is filled in.
 *
 * Served at `/hackathons/:slug`.
 */
export function EventPage() {
  const slug = useParams().slug ?? '';
  const { event, loading, failed, retry } = useEvent(slug);
  usePageTitle(event ? themeFor(event.id, event.name).title || event.name : 'Evento');

  if (loading) return <EventPageSkeleton />;
  if (!event) return <EventMissing failed={failed} onRetry={retry} />;
  return <EventDetails event={event} />;
}

function EventDetails({ event }: { event: EventInfo }) {
  const theme = themeFor(event.id, event.name);
  const pt = event.translations.pt;
  const details = pt.details ?? {};
  const upcoming = event.status === 'upcoming';
  const photos = event.photos ?? [];
  const inSeries = editionOf(event.id);
  // The recap ("o que rolou") only makes sense with photos to show; until then it is just the description.
  const hasRecap = photos.length > 0;
  // Award-winning projects of this hackathon, in prize order (content/projects.ts).
  const winners = winnersOf(event.id);

  const facts = [
    { label: 'Quando', value: pt.date },
    { label: 'Onde', value: pt.location },
    { label: 'Para quem', value: details.audience ?? 'Estudantes do Ensino Médio, de 13 a 18 anos' },
  ];

  return (
    <>
      <section className="px-4 pt-[100px]">
        <div className={`relative flex min-h-[560px] items-end overflow-hidden rounded-panel ${event.posterUrl ? 'max-md:min-h-[340px]' : 'max-md:min-h-[440px]'}`} style={{ background: theme.bg, color: theme.fg }}>
          {/* On phones the poster below already shows this art whole, so the strip is not repeated. */}
          <Photo src={coverOf(event)} tone={theme.bg} alt="" className={event.posterUrl ? 'max-md:hidden' : ''} />
          {/* Bottom-up: the cover can be artwork with its own text (Fóton's banner), so the title area stays solid. */}
          <div aria-hidden="true" className="absolute inset-0" style={{ background: `linear-gradient(0deg, ${theme.bg} 0%, ${theme.bg}f2 30%, ${theme.bg}99 58%, ${theme.bg}26 100%)` }} />
          <EdgeShards className="h-[clamp(60px,10vw,130px)]" />
          <div className="shell relative pb-[clamp(80px,10vw,130px)] pt-[100px]">
            <div className="flex flex-wrap gap-2">
              <span className="inline-block rounded-full border-[1.5px] border-current px-3 py-1.5 font-mono text-[13px]">
                {upcoming ? 'inscrições abertas' : 'evento encerrado'}
              </span>
              {inSeries && (
                <Link to={paths.foton} className="inline-block rounded-full border-[1.5px] border-current px-3 py-1.5 font-mono text-[13px] max-md:py-2.5">
                  {inSeries.number === 1 ? '1º hackathon do Fóton' : `Fóton · edição ${inSeries.number}`} →
                </Link>
              )}
            </div>
            <h1 className="mt-[18px] text-[clamp(48px,7vw,96px)] max-md:text-[36px] font-bold leading-[0.95] tracking-[-0.035em]" style={{ textShadow: theme.titleShadow }}>
              {event.name.split('|')[0].trim()}
            </h1>
            {theme.partner && <p className="mt-3.5 text-[22px] max-md:text-lg font-bold">{theme.partner}</p>}
          </div>
        </div>
      </section>

      {event.posterUrl && (
        <section className="shell pt-7">
          <img
            src={event.posterUrl}
            alt={`Arte de abertura: ${event.name.split('|')[0].trim()}`}
            loading="lazy"
            decoding="async"
            className="block aspect-video w-full rounded-[22px] border border-line object-cover md:rounded-panel"
          />
        </section>
      )}

      <section className="shell pt-7">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-3.5 max-md:gap-0 max-md:overflow-hidden max-md:rounded-[22px] max-md:border max-md:border-line max-md:bg-card">
          {facts.map((fact) => (
            <div key={fact.label} className="rounded-[22px] border border-line bg-card p-[22px] max-md:rounded-none max-md:border-0 max-md:border-b max-md:border-line max-md:bg-transparent max-md:py-4 last:max-md:border-b-0">
              <p className="font-mono text-xs text-faint">{fact.label}</p>
              <p className="mt-1.5 font-bold leading-snug">{fact.value}</p>
            </div>
          ))}
        </div>
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-4 rounded-[22px] border border-line bg-deep p-6">
          <p className="font-bold">{upcoming ? 'As inscrições são pela sua conta do Hack SP.' : 'Esse evento já aconteceu. Fica de olho no próximo!'}</p>
          <div className="flex flex-wrap gap-2.5">
            {upcoming && <Button href={event.registrationUrl ?? links.account}>Quero me inscrever</Button>}
            {!upcoming && <Button to={paths.join}>Quero ir no próximo</Button>}
            {event.websiteUrl && (
              <Button href={event.websiteUrl} variant="outline">
                {OFFICIAL_SITE}
              </Button>
            )}
            {event.videoUrl && (
              <Button href={event.videoUrl} variant="outline">
                ▶ Ver o vídeo
              </Button>
            )}
          </div>
        </div>
      </section>

      <section className="shell flex flex-wrap gap-10 pt-20">
        <Reveal className="min-w-0 flex-[1_1_420px]">
          <p className="label mb-2.5">// sobre</p>
          <h2 className="h-section mb-5">{hasRecap ? 'O que rolou' : 'Sobre o evento'}</h2>
          {(details.about ?? [pt.description]).map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="mb-3 whitespace-pre-line text-lg leading-[1.6] text-muted max-md:text-base">
              {paragraph.trim()}
            </p>
          ))}
        </Reveal>
        {pt.locationDescription && (
          <Reveal className="flex-[1_1_320px]">
            <div className="rounded-card p-7" style={{ background: '#F1E7D8', color: '#19181D' }}>
              <p className="font-mono text-xs">// o lugar</p>
              <h3 className="mt-2 text-2xl max-md:text-xl font-bold">{pt.location.split(',')[0]}</h3>
              <p className="mt-3 leading-[1.6]">{pt.locationDescription}</p>
              <p className="mt-3 font-mono text-sm">{pt.location}</p>
              {event.googleMapsUrl && (
                <a href={event.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-[46px] items-center rounded-full bg-[#19181D] px-5 font-bold text-[#F1E7D8]">
                  Abrir no mapa →
                </a>
              )}
            </div>
          </Reveal>
        )}
      </section>

      {details.schedule?.length ? (
        <section className="shell pt-20">
          <p className="label mb-2.5">// programação</p>
          <h2 className="h-section mb-6">Como foi o dia</h2>
          <ol className="flex flex-col gap-2.5">
            {details.schedule.map((item) => (
              <li key={`${item.time}-${item.title}`} className="flex gap-5 rounded-[18px] border border-line bg-card p-5">
                <span className="w-16 shrink-0 font-mono font-bold text-red">{item.time}</span>
                <span>
                  <b>{item.title}</b>
                  {item.description && <span className="mt-1 block text-muted">{item.description}</span>}
                </span>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {winners.length > 0 && (
        <section id="projetos" className="shell scroll-mt-24 pt-20">
          <p className="label mb-2.5">// premiados</p>
          <h2 className="h-section mb-6">Projetos que ganharam</h2>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-[18px] max-md:-mx-5 max-md:flex max-md:snap-x max-md:snap-mandatory max-md:gap-3 max-md:overflow-x-auto max-md:px-[11vw] max-md:py-1 max-md:[scrollbar-width:none]">
            {winners.map((project) => (
              <div key={project.slug} className="max-md:w-[78vw] max-md:shrink-0 max-md:snap-center">
                <WinnerCard project={project} prize={project.prize} tone={theme.bg} eventTitle={theme.title} />
              </div>
            ))}
          </div>
        </section>
      )}

      {photos.length > 0 && (
        <section className="shell pt-20">
          <p className="label mb-2.5">// fotos</p>
          <h2 className="h-section mb-6">Do jeito que foi</h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-3">
            {photos.slice(0, 8).map((src, i) => (
              <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-[20px]">
                <Photo src={src} alt={`Foto ${i + 1} do evento`} />
              </div>
            ))}
          </div>
        </section>
      )}

      {details.faq?.length ? (
        <section className="shell flex flex-wrap gap-10 pb-24 pt-20">
          <div className="flex-[1_1_280px]">
            <p className="label mb-2.5">// dúvidas</p>
            <h2 className="h-section">Perguntas sobre o evento</h2>
            <Mascot kind="hoodie" className="mt-6 w-[170px]" />
          </div>
          <div className="min-w-0 flex-[2_1_480px]">
            <Accordion items={details.faq} />
          </div>
        </section>
      ) : (
        <div className="pb-24" />
      )}
    </>
  );
}

function EventMissing({ failed, onRetry }: { failed: boolean; onRetry: () => void }) {
  return (
    <section className="shell flex flex-col items-center pb-24 pt-[160px] max-md:pt-[120px] text-center">
      <Mascot kind="hoodie" className="w-[200px]" />
      <h1 className="h-display mt-6 text-[clamp(36px,5vw,56px)]">{failed ? 'Não deu pra carregar o evento.' : 'Esse evento não existe.'}</h1>
      <p className="mt-4 text-lg text-muted">{failed ? 'Pode ser a conexão. Tenta de novo daqui a pouco.' : 'Talvez o link esteja errado. Os eventos estão todos aqui:'}</p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        {failed && (
          <button type="button" onClick={onRetry} className="min-h-12 rounded-full bg-red px-7 font-bold transition-transform hover:-translate-y-0.5">
            Tentar de novo
          </button>
        )}
        <Button to={paths.hackathons} variant={failed ? 'outline' : 'red'}>
          Ver os hackathons
        </Button>
      </div>
    </section>
  );
}
