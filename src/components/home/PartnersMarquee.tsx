import { sponsors } from '../../content/sponsors';

const logoClass = (flag?: boolean) => `mr-12 block shrink-0 opacity-80 md:mr-[72px] ${flag ? '[filter:invert(1)]' : '[filter:brightness(0)_invert(1)]'}`;

/**
 * Endless logo strip. The list is repeated four times and the strip moves by
 * exactly half its width, so the loop has no seam even on wide screens. Each
 * logo carries its own right margin (no flex gap) to keep that half exact.
 * The strip is its own layer (`will-change`), so moving it costs the page nothing.
 */
export function PartnersMarquee() {
  const strip = [0, 1, 2, 3].flatMap((copy) => sponsors.map((s) => ({ ...s, copy })));
  return (
    <section aria-label="Parceiros" className="relative z-[1] overflow-hidden pb-10 pt-[30px]">
      <p className="mb-5 text-center font-mono text-[13px] text-faint">quem faz isso acontecer com a gente</p>
      <div className="marquee flex w-max items-center will-change-transform">
        {strip.map((s) => (
          <img
            key={`${s.name}-${s.copy}`}
            src={s.logo}
            alt={s.copy === 0 ? s.name : ''}
            aria-hidden={s.copy === 0 ? undefined : true}
            loading={s.copy === 0 ? undefined : 'lazy'}
            decoding="async"
            className={logoClass(s.flag)}
            style={{ height: s.height }}
          />
        ))}
      </div>
    </section>
  );
}
