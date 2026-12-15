import { sponsors } from '../../content/sponsors';

const logoClass = (flag?: boolean) => `block shrink-0 opacity-80 ${flag ? '[filter:invert(1)]' : '[filter:brightness(0)_invert(1)]'}`;

/**
 * The partners' logos. On a wide screen they all fit, so they sit still in one
 * row, each once. On a phone they do not, so they scroll in a loop: the list is
 * repeated and the strip moves by exactly half its width (no seam). Each logo
 * carries its own right margin (no flex gap) to keep that half exact.
 */
export function PartnersMarquee() {
  const strip = [0, 1].flatMap((copy) => sponsors.map((s) => ({ ...s, copy })));
  return (
    <section aria-label="Parceiros" className="relative z-[1] overflow-hidden pb-10 pt-[30px]">
      <p className="mb-5 text-center font-mono text-[13px] text-faint">quem faz isso acontecer com a gente</p>
      <div className="hidden flex-wrap items-center justify-center gap-x-[72px] gap-y-6 px-6 md:flex">
        {sponsors.map((s) => (
          <img key={s.name} src={s.logo} alt={s.name} className={logoClass(s.flag)} style={{ height: s.height }} />
        ))}
      </div>
      <div className="marquee flex w-max items-center md:hidden">
        {strip.map((s) => (
          <img
            key={`${s.name}-${s.copy}`}
            src={s.logo}
            alt={s.copy === 0 ? s.name : ''}
            aria-hidden={s.copy === 0 ? undefined : true}
            className={`${logoClass(s.flag)} mr-12`}
            style={{ height: s.height }}
          />
        ))}
      </div>
    </section>
  );
}
