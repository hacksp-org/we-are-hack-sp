import { fullVideo, images } from '../../content/images';
import { paths } from '../../lib/paths';
import { Button } from '../ui/Button';
import { PhotoStrip } from '../ui/Photo';
import { EdgeShards } from '../ui/Shards';
import { TypedTitle, type TitlePart } from '../ui/Typing';

const title: TitlePart[] = [
  { text: 'Onde jovens tiram ' },
  { text: 'ideias do papel', accent: true },
  { text: '.' },
];

/**
 * Full-screen opening: the video (or a photo mosaic) behind, a light
 * darkening so it still shows, everything centred, and the badge's red and
 * black wedges where the hero meets the page.
 */
export function Hero() {
  const { video, poster, mosaic } = images.hero;
  return (
    <section id="top" className="relative flex h-[min(100svh,980px)] min-h-[720px] items-center justify-center overflow-hidden bg-[#111] text-center">
      {video ? (
        <video className="absolute inset-0 h-full w-full object-cover" src={video} poster={poster} autoPlay muted loop playsInline aria-hidden="true" />
      ) : (
        <PhotoStrip photos={mosaic} count={4} rows={2} tone="#1d1d1d" />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, rgba(21,21,21,.45) 0%, rgba(21,21,21,.2) 40%, rgba(21,21,21,.35) 75%, #151515 100%)' }}
      />

      <div className="relative max-w-[960px] px-6 pb-20 pt-[120px] max-md:pb-16 max-md:pt-[100px]">
        <p className="mb-[22px] inline-block rounded-full bg-red px-4 py-[7px] font-mono text-[13px] font-medium">hackathons de graça · São Paulo</p>
        <TypedTitle parts={title} className="h-display text-[clamp(44px,6.4vw,92px)] max-md:text-[34px]" />
        <p className="mx-auto mt-6 max-w-[600px] text-xl leading-normal text-[#e6e6e6] max-md:text-base">
          Hackathons feitos por e para estudantes do Ensino Médio. Não precisa saber programar: tem comida, mentoria, prêmio e gente nova pra conhecer.
        </p>
        <div className="mt-9 flex flex-col items-center gap-3.5">
          <Button to={paths.join} size="big">
            Quero participar
          </Button>
          <span className="font-mono text-[13px] text-[#d0d0d0]">cria sua conta em 2 minutos · é de graça, sempre</span>
        </div>
      </div>

      {/* Only with a video on the hero: no promise of a video that is not there. */}
      {video && fullVideo && (
        <a
          href={fullVideo}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute right-6 top-[104px] hidden rounded-full border border-white/15 bg-ink/55 px-[15px] py-[9px] font-mono text-[13px] text-white md:block"
        >
          ▶ ver o vídeo completo
        </a>
      )}
      <EdgeShards className="h-[clamp(90px,13vw,180px)]" />
      <span aria-hidden="true" className="absolute bottom-[26px] left-8 font-mono text-xs text-faint">
        desce ↓
      </span>
    </section>
  );
}
