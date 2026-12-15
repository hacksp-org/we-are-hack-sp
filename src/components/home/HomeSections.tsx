import { useEffect, useRef, useState } from 'react';
import { faq } from '../../content/site';
import { images } from '../../content/images';
import { useEvents } from '../../lib/events';
import { links } from '../../lib/links';
import { paths } from '../../lib/paths';
import { EventCard } from '../events/EventCard';
import { StepCards } from './StepCards';
import { Accordion } from '../ui/Accordion';
import { Button, TextLink } from '../ui/Button';
import { Mascot } from '../ui/Mascot';
import { Photo, PhotoStrip } from '../ui/Photo';
import { Reveal } from '../ui/Reveal';
import { SectionHead } from '../ui/SectionHead';
import { CodeSnippet } from '../ui/Typing';
import { BaseShards, PanelShards } from '../ui/Shards';
import { Link } from 'react-router-dom';

/** Up to three events: upcoming first, then the most recent past ones. From events.json. */
export function EventsStrip() {
  const { upcoming, past, loading, failed } = useEvents();
  const shown = [...upcoming, ...past].slice(0, 3);
  return (
    <section id="eventos" className="shell relative z-[1] pb-24 pt-16">
      <SectionHead
        label="eventos"
        title="Por onde a gente já passou"
        lead={
          <>
            Cada hackathon tem sua cara. O próximo pode ter a sua.{' '}
            <Link to={paths.hackathons} className="text-white underline decoration-red underline-offset-4">
              Ver todos →
            </Link>
          </>
        }
      />
      {/* Phones: one event at a time in a sideways scroller, the next one peeking; from md up: the grid. */}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(270px,1fr))] gap-[18px] max-md:-mx-5 max-md:flex max-md:snap-x max-md:snap-mandatory max-md:gap-3 max-md:overflow-x-auto max-md:px-[11vw] max-md:py-1 max-md:[scrollbar-width:none]">
        {loading && [0, 1, 2].map((i) => <div key={i} className="min-h-[360px] animate-pulse rounded-card bg-card max-md:w-[78vw] max-md:shrink-0" />)}
        {shown.map((event, i) => (
          <Reveal key={event.id} delay={i * 80} className="max-md:w-[78vw] max-md:shrink-0 max-md:snap-center">
            <EventCard event={event} />
          </Reveal>
        ))}
      </div>
      {failed && <p className="mt-4 text-center text-faint">Não deu pra carregar os eventos agora. Tenta de novo daqui a pouco.</p>}
    </section>
  );
}

/** The red band with the four steps, slanted top and bottom, photos under the red. */
export function HowItWorks() {
  return (
    <section
      id="como"
      className="relative z-[1] mt-10 scroll-mt-24 overflow-hidden bg-red [clip-path:polygon(0_5%,100%_0,100%_100%,0_94%)]"
    >
      <PhotoStrip photos={images.howItWorks} count={3} tone="#e0606b" />
      <div aria-hidden="true" className="absolute inset-0 bg-red/90" />
      <svg aria-hidden="true" viewBox="0 0 1440 220" preserveAspectRatio="none" className="pointer-events-none absolute bottom-0 left-0 h-[200px] w-full">
        <polygon points="0,60 760,220 0,220" fill="#151515" />
      </svg>
      <div className="shell relative pb-[170px] pt-[140px]">
        <SectionHead label="primeira vez?" labelClassName="text-white" title="Nunca foi num hackathon? Funciona assim:" />
        <StepCards />
        <div className="mt-9 text-center">
          <Button to={paths.howItWorks} variant="dark">
            Ver como funciona em detalhe
          </Button>
        </div>
      </div>
    </section>
  );
}

/** Chat bubbles that pop above the capybara while it is hovered (see `.discord-*` in styles.css). */
const bubbles = ['oi, pessoal!', 'bora montar time?', '#resenha'];

export function Community() {
  const [hover, setHover] = useState(false);
  const card = useRef<HTMLDivElement>(null);
  // The idle hints (online dot, typing bubble) only run while the card is on screen.
  useEffect(() => {
    const el = card.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => el.setAttribute('data-onscreen', String(entry.isIntersecting)));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section id="comunidade" className="shell relative z-[1] pb-16 pt-24">
      <Reveal>
        <div
            ref={card}
            data-discord={hover}
            className="discord-card relative overflow-hidden rounded-panel border border-line bg-card text-center"
          >
          <div aria-hidden="true" className="discord-tint pointer-events-none absolute inset-0" />
          {images.community && (
            <>
              <Photo src={images.community} tone="#1d1d1d" />
              <div aria-hidden="true" className="absolute inset-0 bg-ink/70" />
            </>
          )}
          <BaseShards />
          <div className="relative flex flex-col items-center px-6 pb-[clamp(90px,9vw,130px)] pt-[clamp(36px,5vw,64px)]">
            <div
              className="discord-capy relative"
              onMouseEnter={() => setHover(true)}
              onMouseLeave={() => setHover(false)}
            >
              <div aria-hidden="true" className="discord-bubbles">
                {bubbles.map((text, i) => (
                  <span key={text} className={`discord-bubble discord-bubble-${i}`}>
                    {text}
                  </span>
                ))}
              </div>
              <Mascot kind="coding" className="discord-mascot w-[180px] max-md:w-[120px]" alt="Capivara do Hack SP programando no notebook" />
              <span aria-hidden="true" className="discord-typing"><i /><i /><i /></span>
              <span aria-hidden="true" className="discord-online" />
            </div>
            <p className="mb-2.5 mt-6 font-mono text-sm text-red">// comunidade</p>
            <h2 className="max-w-[720px] text-[clamp(32px,4vw,48px)] max-md:text-[26px] font-bold leading-[1.06] tracking-[-0.025em]">
              O evento acaba. A resenha continua no Discord.
            </h2>
            <p className="mt-4 max-w-[560px] text-lg leading-[1.55] text-[#d0d0d0] max-md:text-base">
              Tira dúvida, acha seu time, mostra o que tá fazendo e conhece gente que curte tecnologia.
            </p>
            <CodeSnippet code="// a resenha continua aqui" className="mt-4" />
            <div className="mt-[26px] flex flex-wrap justify-center gap-3">
              <Button href={links.discord}>Entrar no Discord</Button>
              <Button href={links.contact} variant="outline">
                Falar com o time
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function HomeFaq() {
  return (
    <section id="faq" className="shell relative z-[1] scroll-mt-24 py-16">
      <SectionHead
        label="dúvidas"
        title="Perguntas que todo mundo faz"
        lead={
          <>
            Não achou a sua? Manda no Discord ou em <a href={links.contact} className="text-white underline decoration-red underline-offset-4">contact@hacksp.org</a>.
          </>
        }
      >
        <Mascot kind="hoodie" className="mx-auto mt-6 w-[150px]" />
      </SectionHead>
      <div className="mx-auto max-w-[780px]">
        <Accordion items={faq} />
      </div>
    </section>
  );
}

export function TransparencyTeaser() {
  const card = 'h-full rounded-3xl border border-line bg-card p-7 text-center max-md:rounded-none max-md:border-0 max-md:border-t max-md:bg-transparent max-md:px-0 max-md:text-left';
  return (
    <section id="transparencia" className="shell relative z-[1] py-16">
      <SectionHead
        label="transparência"
        title="Tudo de graça. E tudo à mostra."
        lead={
          <>
            Como o dinheiro entra, pra onde vai e quem cuida dele.{' '}
            <Link to={paths.transparency} className="text-white underline decoration-red underline-offset-4">
              Ver a transparência completa →
            </Link>
          </>
        }
      />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-[18px] max-md:gap-0">
        <Reveal>
          <div className={card}>
            <h3 className="mb-2 text-[21px] font-bold max-md:text-lg">Finanças públicas</h3>
            <p className="mb-4 leading-normal text-muted">Cada entrada e saída fica pública no HCB, a plataforma financeira do Hack Club, nosso patrocinador fiscal.</p>
            <TextLink href={links.hcbTransactions}>ver no HCB →</TextLink>
          </div>
        </Reveal>
        <Reveal delay={80}>
          <div className={card}>
            <h3 className="mb-2 text-[21px] font-bold max-md:text-lg">Código aberto</h3>
            <p className="mb-4 leading-normal text-muted">Este site e nossas ferramentas são públicos. Qualquer pessoa pode olhar, reutilizar e contribuir.</p>
            <CodeSnippet code="git clone hacksp-org/site" className="mb-4" />
            <br />
            <TextLink href={links.github}>nosso GitHub →</TextLink>
          </div>
        </Reveal>
        <Reveal delay={160}>
          <div className="h-full rounded-3xl bg-red p-7 text-center max-md:mt-4">
            <h3 className="mb-2 text-[21px] font-bold max-md:text-lg">Apoie ou ajude a fazer</h3>
            <p className="mb-4 leading-normal">Doe, patrocine ou entre pro time de voluntários. O Hack SP é feito por estudantes.</p>
            <div className="flex flex-wrap justify-center gap-2">
              <Button href={links.hcbDonate} variant="light" size="sm" className="!text-red">
                Doar
              </Button>
              <Button to={paths.volunteer} variant="outline" size="sm" className="!border-white">
                Ser voluntário
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** The red "Pronto pra decolar?" card, cut by two dark wedges, where the plane lands. */
export function FinalCta() {
  return (
    <section id="decolar" className="relative px-4 pb-6 pt-16">
      <div className="relative overflow-hidden rounded-panel bg-red text-center">
        <PhotoStrip photos={images.finalCta} count={4} tone="#e0606b" />
        <div aria-hidden="true" className="absolute inset-0 bg-red/85" />
        <PanelShards />
        <div className="relative flex flex-col items-center px-6 pb-[130px] pt-[120px] max-md:pb-[100px] max-md:pt-[90px]">
          <Reveal>
            <h2 className="h-display max-w-[820px] text-[clamp(44px,6.4vw,92px)] max-md:text-[34px]">Pronto pra decolar?</h2>
          </Reveal>
          <p className="mt-5 max-w-[560px] text-xl max-md:text-base">Cria sua conta, escolhe o hackathon e pronto. No dia, é só mostrar o QR do crachá na entrada.</p>
          <div className="mt-[34px] flex flex-col items-center gap-3.5">
            <Button to={paths.join} variant="dark" size="big">
              Criar minha conta
            </Button>
            <a href={links.account} className="font-mono text-sm text-white underline underline-offset-4 max-md:inline-block max-md:py-3">
              já tenho conta →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
