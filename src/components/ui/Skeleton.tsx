import { Loader } from './Loader';

/**
 * Placeholders shown while data from the network is on its way, shaped like
 * what will replace them so the page does not jump. Opacity-only pulse, off
 * with "reduce motion" (see `.skeleton` in styles.css).
 */
export function Skeleton({ className = '' }: { className?: string }) {
  return <div aria-hidden="true" className={`skeleton rounded-card bg-card ${className}`} />;
}

/** Same footprint as EventCard. */
export function EventCardSkeleton() {
  return (
    <div role="status" aria-label="Carregando evento" className="skeleton relative min-h-[360px] overflow-hidden rounded-card bg-card max-md:min-h-[290px] max-md:w-[78vw] max-md:shrink-0">
      <Loader compact className="absolute inset-x-0 top-[38%] -translate-y-1/2" />
      <div className="absolute inset-x-[26px] bottom-[26px] flex flex-col gap-3 max-md:inset-x-5 max-md:bottom-5">
        <div className="h-3 w-2/3 rounded-full bg-white/10" />
        <div className="h-10 w-1/2 rounded-xl bg-white/10" />
        <div className="h-6 w-24 rounded-full bg-white/10" />
      </div>
    </div>
  );
}

/** Same footprint as a row of the hackathons list. */
export function EventRowSkeleton() {
  return (
    <div role="status" aria-label="Carregando evento" className="skeleton relative flex min-h-[320px] flex-col justify-end gap-3 rounded-[28px] bg-card p-8 max-md:min-h-[260px] max-md:p-5">
      <Loader compact className="absolute inset-x-0 top-[40%] -translate-y-1/2" />
      <div className="h-3 w-1/3 rounded-full bg-white/10" />
      <div className="h-12 w-1/2 rounded-xl bg-white/10" />
      <div className="h-3 w-2/3 rounded-full bg-white/10" />
    </div>
  );
}

/** The event page while it loads: hero block, then the three facts. */
export function EventPageSkeleton() {
  return (
    <div role="status" aria-label="Carregando evento" className="px-4 pt-[100px]">
      <div className="skeleton relative flex min-h-[560px] items-center justify-center rounded-panel bg-card max-md:min-h-[340px]">
        <Loader />
      </div>
      <div className="shell mt-7 grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="skeleton h-24 rounded-card bg-card" />
        ))}
      </div>
    </div>
  );
}

/** What to show when events.json could not be loaded: say so and offer another try. */
export function LoadError({ onRetry, what = 'os eventos' }: { onRetry: () => void; what?: string }) {
  return (
    <div role="alert" className="flex flex-wrap items-center gap-4 rounded-card border border-dashed border-white/25 p-6">
      <p className="min-w-[220px] flex-1 text-muted">Não deu pra carregar {what} agora. Confere a internet e tenta de novo.</p>
      <button type="button" onClick={onRetry} className="min-h-11 rounded-full border border-white/40 px-5 font-bold transition-colors hover:bg-white/10">
        Tentar de novo
      </button>
    </div>
  );
}
