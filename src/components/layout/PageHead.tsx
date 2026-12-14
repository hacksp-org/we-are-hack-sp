import type { ReactNode } from 'react';

/**
 * The title block at the top of inner pages: label, big title, lead. Leaves
 * room above for the floating header.
 */
export function PageHead({ label, title, lead, center = false, children }: { label: string; title: ReactNode; lead?: ReactNode; center?: boolean; children?: ReactNode }) {
  return (
    <section className={`shell pb-10 pt-[150px] max-md:pt-[112px] ${center ? 'text-center' : ''}`}>
      <p className="label mb-3">// {label}</p>
      <h1 className={`h-display max-w-[900px] text-[clamp(42px,6vw,84px)] max-md:text-[34px] ${center ? 'mx-auto' : ''}`}>{title}</h1>
      {lead && <p className={`mt-6 max-w-[680px] text-[19px] leading-[1.55] text-[#d0d0d0] max-md:text-base ${center ? 'mx-auto' : ''}`}>{lead}</p>}
      {children}
    </section>
  );
}
