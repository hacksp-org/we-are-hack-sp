import { useEffect, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  ChevronDown,
  Gift,
  MapPin,
  Navigation,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useEvent } from '../hooks/useEvent';
import { configUrl } from '../config/config';
import { DiscordIcon } from '../components/icons';
import type { EventInfo } from '../constants/events';

/**
 * A página de um evento.
 *
 * O /foton era um redirect direto para a inscrição no account: quem chegava
 * pelo link da divulgação caía numa tela de login sem saber data, local ou do
 * que se tratava. Aqui o evento se apresenta primeiro, e a inscrição é o botão.
 *
 * Diferente do resto do site, que é institucional e claro, a página de evento
 * é escura de ponta a ponta: é peça de divulgação, aberta a partir de um link
 * no WhatsApp ou no Instagram, e precisa ter a cara do evento. O banner
 * borrado ao fundo faz esse papel sem configuração — cada evento ganha a luz
 * da própria arte.
 *
 * Tudo sai do `events.json`. As seções de conteúdo (programação, para quem é,
 * perguntas) só aparecem quando o arquivo as preenche, então a página nunca
 * mostra um título com nada embaixo.
 *
 * `slug` vem por prop nas rotas curtas (`/foton`) e pela URL em
 * `/hackathons/:slug`.
 */
export function EventPage({ slug: fixedSlug }: { slug?: string }) {
  const params = useParams();
  const slug = fixedSlug ?? params.slug ?? '';
  const { t, language } = useLanguage();
  const { event, loading, failed } = useEvent(slug);

  useEffect(() => {
    if (!event) return;
    const previous = document.title;
    document.title = `${event.name} — Hack SP`;
    return () => {
      document.title = previous;
    };
  }, [event]);

  if (loading) return <Notice>{t('event.loading')}</Notice>;
  if (failed) return <Notice>{t('hackathons.failed')}</Notice>;
  if (!event) {
    return (
      <Notice>
        <h1 className="m-0 font-display text-[32px] font-bold text-white">{t('event.notFoundTitle')}</h1>
        <p className="m-0 mt-3">{t('event.notFoundBody')}</p>
        <Link to="/hackathons" className="btn btn-primary mt-6">
          {t('event.backToList')}
        </Link>
      </Notice>
    );
  }

  const copy = event.translations[language] ?? event.translations.pt;
  const details = copy.details ?? {};
  const cover = event.bannerUrl ?? event.photos[0];
  const canRegister = event.status === 'upcoming' && Boolean(event.registrationUrl);
  const hasLocation = Boolean(
    copy.locationDescription || event.googleMapsUrl || event.coordinates || event.locationPhotos?.length,
  );

  return (
    <div className="relative isolate overflow-hidden bg-[#0d0d10] text-[#e7e7ec]">
      {cover && <Ambient src={cover} />}

      <Hero event={event} cover={cover} canRegister={canRegister} />

      <div className="relative mx-auto flex max-w-shell flex-col gap-24 px-7 pb-28">
        <Facts event={event} />

        {details.about && details.about.length > 0 && (
          <Section eyebrow={t('event.aboutEyebrow')} title={t('event.aboutTitle')}>
            <div className="flex max-w-[68ch] flex-col gap-5">
              {details.about.map((paragraph) => (
                <p key={paragraph} className="m-0 text-[18px] leading-[1.8] text-[#c9c9d1]">
                  {paragraph}
                </p>
              ))}
            </div>
          </Section>
        )}

        {canRegister && <HowTo />}

        {details.schedule && details.schedule.length > 0 && (
          <Section eyebrow={t('event.scheduleEyebrow')} title={t('event.scheduleTitle')}>
            <ol className="m-0 flex list-none flex-col gap-3 p-0">
              {details.schedule.map((item) => (
                <li
                  key={`${item.time}-${item.title}`}
                  className="grid grid-cols-[88px_1fr] items-baseline gap-5 rounded-2xl border border-white/[0.08] bg-white/[0.03] px-6 py-5 sm:grid-cols-[120px_1fr]"
                >
                  <span className="font-display text-[20px] font-bold text-[#ff5c5c]">{item.time}</span>
                  <div>
                    <p className="m-0 font-display text-[18px] font-bold text-white">{item.title}</p>
                    {item.description && (
                      <p className="m-0 mt-1 text-[15px] leading-[1.7] text-[#a9a9b3]">{item.description}</p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </Section>
        )}

        {hasLocation && (
          <Section eyebrow={t('event.locationEyebrow')} title={t('event.location.title')}>
            <Location event={event} />
          </Section>
        )}

        {event.stats && (
          <Section eyebrow={t('event.numbersEyebrow')} title={t('event.numbersTitle')}>
            <dl className="m-0 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Stat value={event.stats.participants} label={t('hackathons.statParticipants')} />
              <Stat value={event.stats.projects} label={t('hackathons.statProjects')} />
              <Stat value={event.stats.duration} label={t('hackathons.statDuration')} />
            </dl>
          </Section>
        )}

        {event.photos.length > 0 && (
          <Section eyebrow={t('event.photosEyebrow')} title={`${t('hackathons.photosOf')} ${event.name}`}>
            <Gallery photos={event.photos} name={event.name} />
          </Section>
        )}

        {details.faq && details.faq.length > 0 && (
          <Section eyebrow={t('event.faqEyebrow')} title={t('event.faqTitle')}>
            <div className="flex flex-col gap-3">
              {details.faq.map((item) => (
                <details
                  key={item.question}
                  className="group rounded-2xl border border-white/[0.08] bg-white/[0.03] transition-colors open:border-white/[0.16] open:bg-white/[0.06]"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 font-display text-[17px] font-bold text-white [&::-webkit-details-marker]:hidden">
                    {item.question}
                    <ChevronDown
                      size={20}
                      className="shrink-0 text-[#ff5c5c] transition-transform duration-200 group-open:rotate-180"
                    />
                  </summary>
                  <p className="m-0 whitespace-pre-line px-6 pb-6 text-[16px] leading-[1.75] text-[#b9b9c3]">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </Section>
        )}

        <Closing canRegister={canRegister} registrationUrl={event.registrationUrl} />
      </div>
    </div>
  );
}

/**
 * A arte do evento, ampliada e borrada atrás de tudo. Fica no topo e some em
 * direção ao fundo, para o texto das seções de baixo não brigar com ela.
 */
function Ambient({ src }: { src: string }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[1100px] overflow-hidden">
      <img
        src={src}
        alt=""
        className="absolute left-1/2 top-[-60px] h-[620px] w-[130%] max-w-none -translate-x-1/2 object-cover opacity-75 blur-[70px] saturate-200"
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_0%,#0d0d10_70%)]" />
      <div className="absolute inset-x-0 bottom-0 h-[400px] bg-gradient-to-b from-transparent to-[#0d0d10]" />
    </div>
  );
}

function Hero({ event, cover, canRegister }: { event: EventInfo; cover?: string; canRegister: boolean }) {
  const { t, language } = useLanguage();
  const copy = event.translations[language] ?? event.translations.pt;
  const upcoming = event.status === 'upcoming';
  const place = splitLocation(copy.location);

  return (
    <section className="relative mx-auto max-w-shell px-7 pb-16 pt-10">
      <Link
        to="/hackathons"
        className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#a9a9b3] hover:text-white"
      >
        <ArrowLeft size={16} /> {t('nav.hackathons')}
      </Link>

      {cover && (
        // Proporção, nunca altura fixa: no desktop o banner (2410x612)
        // aparece inteiro; no celular a caixa engorda para 5:2 e o
        // `object-cover` mostra o miolo da arte.
        <div className="mt-6 aspect-[5/2] overflow-hidden rounded-3xl border border-white/10 bg-black/40 shadow-[0_30px_120px_-30px_rgba(0,0,0,0.9)] md:aspect-[2410/612]">
          <img src={cover} alt={event.name} className="block h-full w-full object-cover" />
        </div>
      )}

      <div className="mt-12 flex flex-col items-start gap-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur">
          <span className={`h-2 w-2 rounded-full ${upcoming ? 'animate-pulse bg-[#ff3b3b]' : 'bg-[#8f8f96]'}`} />
          {upcoming ? t('home.nextEventEyebrow') : t('event.pastEyebrow')}
        </span>

        <h1 className="m-0 max-w-[22ch] font-display text-[38px] font-extrabold leading-[1.05] tracking-[-0.025em] text-white md:text-[64px]">
          {event.name}
        </h1>

        <div className="flex flex-wrap gap-2.5">
          <Chip icon={CalendarDays}>{copy.date}</Chip>
          <Chip icon={MapPin}>{place.name}</Chip>
        </div>

        <p className="m-0 max-w-[62ch] whitespace-pre-line text-[18px] leading-[1.75] text-[#c9c9d1] md:text-[19px]">
          {copy.description.trim()}
        </p>

        <div className="mt-2 flex flex-wrap gap-3">
          {canRegister && (
            <a href={event.registrationUrl} className="btn btn-primary rounded-full px-8 py-4 text-[17px] shadow-[0_10px_40px_-8px_rgba(255,0,0,0.6)]">
              {t('event.registerCta')} <ArrowUpRight size={18} />
            </a>
          )}
          {event.websiteUrl && <GhostButton href={event.websiteUrl}>{t('hackathons.site')}</GhostButton>}
          {event.videoUrl && <GhostButton href={event.videoUrl}>{t('hackathons.video')}</GhostButton>}
        </div>
      </div>
    </section>
  );
}

/**
 * Data, local, público e custo — as quatro coisas que alguém procura antes de
 * decidir. "Gratuito" é fixo porque todo evento do Hack SP é; o público cai no
 * padrão da organização quando o evento não diz outro.
 */
function Facts({ event }: { event: EventInfo }) {
  const { t, language } = useLanguage();
  const copy = event.translations[language] ?? event.translations.pt;
  const place = splitLocation(copy.location);

  const facts: { icon: LucideIcon; label: string; value: string; note?: string }[] = [
    { icon: CalendarDays, label: t('event.factDate'), value: copy.date },
    { icon: MapPin, label: t('event.factLocation'), value: place.name, note: place.address },
    { icon: Users, label: t('event.factAudience'), value: copy.details?.audience ?? t('event.audienceDefault') },
    { icon: Gift, label: t('event.factCost'), value: t('event.costFree'), note: t('event.costNote') },
  ];

  return (
    <dl className="m-0 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {facts.map(({ icon: Icon, label, value, note }) => (
        <div
          key={label}
          className="rounded-3xl border border-white/[0.08] bg-white/[0.04] p-6 backdrop-blur-sm"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#ff3b3b]/15 text-[#ff5c5c]">
            <Icon size={22} />
          </span>
          <dt className="mt-5 text-[12px] font-bold uppercase tracking-[0.14em] text-[#8f8f96]">{label}</dt>
          <dd className="m-0 mt-1.5">
            <span className="block font-display text-[19px] font-bold leading-snug text-white">{value}</span>
            {note && <span className="mt-1.5 block text-[14px] leading-[1.5] text-[#a9a9b3]">{note}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function HowTo() {
  const { t } = useLanguage();
  const steps = ['1', '2', '3'] as const;

  return (
    <Section eyebrow={t('event.howEyebrow')} title={t('event.howTitle')}>
      <ol className="relative m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-3">
        {/* A linha que liga os passos; só faz sentido com eles lado a lado. */}
        <span
          aria-hidden="true"
          className="absolute left-[16%] right-[16%] top-[52px] hidden h-px bg-gradient-to-r from-[#ff3b3b]/0 via-[#ff3b3b]/50 to-[#ff3b3b]/0 md:block"
        />
        {steps.map((step) => (
          <li
            key={step}
            className="relative rounded-3xl border border-white/[0.08] bg-[#141418] p-7"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#ff3b3b] to-[#b30000] font-display text-[20px] font-extrabold text-white shadow-[0_8px_30px_-6px_rgba(255,0,0,0.6)]">
              {step}
            </span>
            <p className="m-0 mt-6 font-display text-[19px] font-bold text-white">{t(`event.how${step}Title`)}</p>
            <p className="m-0 mt-2 text-[15px] leading-[1.7] text-[#a9a9b3]">{t(`event.how${step}Body`)}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Location({ event }: { event: EventInfo }) {
  const { t, language } = useLanguage();
  const copy = event.translations[language] ?? event.translations.pt;
  const place = splitLocation(copy.location);
  const photo = event.locationPhotos?.[0];
  // O link do Google, quando existe, abre direto no app que a maioria tem no
  // celular; sem ele, as rotas do próprio OpenStreetMap.
  const directions =
    event.googleMapsUrl ??
    (event.coordinates &&
      `https://www.openstreetmap.org/directions?to=${event.coordinates.lat}%2C${event.coordinates.lng}`);

  return (
    <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.04] lg:grid-cols-[1.1fr_1fr]">
      <div className="flex flex-col items-start gap-4 p-8 md:p-10">
        <p className="m-0 font-display text-[26px] font-bold leading-tight text-white">{place.name}</p>
        {place.address && (
          <p className="m-0 flex items-start gap-2 text-[15px] leading-[1.6] text-[#a9a9b3]">
            <MapPin size={18} className="mt-0.5 shrink-0 text-[#ff5c5c]" />
            {place.address}
          </p>
        )}
        {copy.locationDescription && (
          <p className="m-0 max-w-[60ch] text-[16px] leading-[1.75] text-[#c9c9d1]">{copy.locationDescription}</p>
        )}
        {directions && (
          <a
            href={directions}
            target="_blank"
            rel="noopener noreferrer"
            className="btn mt-2 rounded-full border-white/20 bg-white px-6 py-3 text-[15px] text-[#0d0d10] hover:border-white hover:bg-[#e7e7ec] hover:text-[#0d0d10]"
          >
            <Navigation size={16} /> {t('hackathons.map')}
          </a>
        )}
      </div>

      {event.coordinates ? (
        <OsmMap lat={event.coordinates.lat} lng={event.coordinates.lng} title={place.name} />
      ) : photo ? (
        <img src={photo} alt={place.name} loading="lazy" className="block h-full min-h-[260px] w-full object-cover" />
      ) : (
        // Sem foto do local, um "mapa" desenhado com a grade e o pino, para o
        // cartão não ficar com metade vazia.
        <div
          aria-hidden="true"
          className="relative hidden min-h-[260px] items-center justify-center bg-[#141418] [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:32px_32px] lg:flex"
        >
          <span className="absolute h-40 w-40 rounded-full bg-[#ff3b3b]/20 blur-3xl" />
          <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#ff3b3b] text-white shadow-[0_0_0_10px_rgba(255,59,59,0.18),0_0_0_22px_rgba(255,59,59,0.08)]">
            <MapPin size={28} />
          </span>
        </div>
      )}

      {/* Com mapa, a primeira foto não ocupou o lado direito do cartão. */}
      {event.locationPhotos && event.locationPhotos.length > (event.coordinates ? 0 : 1) && (
        <div className="border-t border-white/[0.08] p-4 lg:col-span-2">
          <Gallery photos={event.locationPhotos.slice(event.coordinates ? 0 : 1)} name={place.name} />
        </div>
      )}
    </div>
  );
}

/**
 * O mapa embutido do OpenStreetMap: sem chave de API, sem dependência e sem
 * rastreamento do visitante. Os tiles são claros, e o filtro os escurece para
 * o mapa não abrir um buraco branco na página — o `hue-rotate` devolve à água
 * e aos parques a cor que o `invert` trocou. A atribuição ao OSM vem dentro
 * do próprio iframe.
 */
function OsmMap({ lat, lng, title }: { lat: number; lng: number; title: string }) {
  const bbox = [lng - 0.006, lat - 0.004, lng + 0.006, lat + 0.004].join('%2C');
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lng}`;

  return (
    <div className="relative min-h-[300px] bg-[#141418] lg:min-h-full">
      <iframe
        title={title}
        src={src}
        loading="lazy"
        className="absolute inset-0 h-full w-full border-0 [filter:invert(0.92)_hue-rotate(180deg)_saturate(0.7)_brightness(0.95)]"
      />
    </div>
  );
}

function Closing({ canRegister, registrationUrl }: { canRegister: boolean; registrationUrl?: string }) {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-[#2a0a0c] via-[#16161a] to-[#16161a] px-8 py-12 md:px-14 md:py-16">
      <span aria-hidden="true" className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#ff3b3b]/25 blur-[100px]" />
      <div className="relative flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="m-0 font-display text-[30px] font-extrabold leading-tight text-white md:text-[40px]">
            {canRegister ? t('event.closingTitle') : t('event.questionsTitle')}
          </h2>
          <p className="m-0 mt-3 max-w-[52ch] text-[16px] leading-[1.7] text-[#b9b9c3]">{t('event.questionsBody')}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {canRegister && registrationUrl && (
            <a href={registrationUrl} className="btn btn-primary rounded-full px-7 py-3.5">
              {t('event.registerCta')} <ArrowUpRight size={18} />
            </a>
          )}
          <a
            href={configUrl.discordUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-discord rounded-full px-6 py-3.5 hover:text-white"
          >
            <DiscordIcon size={22} />
            {t('home.joinDiscord')}
          </a>
        </div>
      </div>
    </section>
  );
}

function Section({ eyebrow, title, children }: { eyebrow: string; title: string; children: ReactNode }) {
  return (
    <section>
      <p className="m-0 text-[13px] font-bold uppercase tracking-[0.18em] text-[#ff5c5c]">{eyebrow}</p>
      <h2 className="m-0 mb-9 mt-2 font-display text-[30px] font-extrabold tracking-[-0.01em] text-white md:text-[38px]">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Chip({ icon: Icon, children }: { icon: LucideIcon; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-[15px] font-semibold text-white backdrop-blur">
      <Icon size={16} className="text-[#ff5c5c]" />
      {children}
    </span>
  );
}

function Gallery({ photos, name }: { photos: string[]; name: string }) {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
      {photos.map((photo, index) => (
        <img
          key={photo}
          src={photo}
          alt={`${name} ${index + 1}`}
          loading="lazy"
          className={`block w-full rounded-2xl bg-white/5 object-cover ${
            index === 0 ? 'col-span-2 row-span-2 h-full min-h-[220px]' : 'h-[180px]'
          }`}
        />
      ))}
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-3xl border border-white/[0.08] bg-white/[0.04] p-7">
      <dt className="sr-only">{label}</dt>
      <dd className="m-0">
        <span className="block font-display text-[48px] font-extrabold leading-none text-white">{value}</span>
        <span className="mt-2 block text-[15px] text-[#a9a9b3]">{label}</span>
      </dd>
    </div>
  );
}

function GhostButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="btn rounded-full border-white/20 bg-white/[0.04] px-7 py-4 text-[17px] text-white backdrop-blur hover:border-white/50 hover:text-white"
    >
      {children}
    </a>
  );
}

function Notice({ children }: { children: ReactNode }) {
  return (
    <div className="bg-[#0d0d10]">
      <div className="mx-auto max-w-shell px-7 py-[120px] text-base text-[#b9b9c3]">{children}</div>
    </div>
  );
}

/**
 * O campo de local é texto livre e costuma vir como "Nome do lugar, endereço".
 * Separar no primeiro vírgula deixa o nome em destaque e o endereço como nota;
 * sem vírgula ("A definir - São Paulo") o texto inteiro é o nome.
 */
function splitLocation(location: string): { name: string; address?: string } {
  const index = location.indexOf(',');
  if (index === -1) return { name: location.trim() };
  return { name: location.slice(0, index).trim(), address: location.slice(index + 1).trim() };
}
