import { images } from '../../content/images';

/**
 * The Hack SP loading state: the plane capybara takes off along the dashed line
 * and leaves the red trail behind it, while a few lines of "code" take turns
 * saying what is going on. Transform and opacity only (see `.loader-*` in
 * styles.css), still with "reduce motion".
 *
 * `compact` is the small version used inside skeleton blocks.
 */
const lines = ['abrindo a pista…', 'esquentando o motor…', 'decolando…'];

export function Loader({ compact = false, className = '' }: { compact?: boolean; className?: string }) {
  return (
    <div role="status" aria-live="polite" className={`loader ${compact ? 'loader-compact' : ''} flex flex-col items-center ${className}`}>
      <div className="loader-track relative">
        <div className="loader-line" />
        <div className="loader-trail" />
        <div className="loader-plane">
          <img src={images.mascots.plane} alt="" className="loader-bob block w-full" />
        </div>
      </div>
      <p className="mt-4 font-mono text-sm text-white/75">
        <span className="text-red">// </span>
        <span className="loader-lines relative inline-block text-left" aria-hidden="true">
          <span className="invisible">esquentando o motor…_</span>
          {lines.map((line, i) => (
            <span key={line} className="loader-msg absolute left-0 top-0 whitespace-nowrap" style={{ animationDelay: `${i * 2}s` }}>
              {line}
              <span className="loader-caret" aria-hidden="true" />
            </span>
          ))}
        </span>
        <span className="sr-only">Carregando</span>
      </p>
    </div>
  );
}
