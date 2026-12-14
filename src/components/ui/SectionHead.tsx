import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

/** "// label", a big title and an optional lead, centred above a section. */
export function SectionHead({
  label,
  title,
  lead,
  labelClassName = 'text-red',
  children,
}: {
  label: string;
  title: ReactNode;
  lead?: ReactNode;
  labelClassName?: string;
  children?: ReactNode;
}) {
  return (
    <Reveal className="mx-auto mb-7 max-w-[760px] text-center md:mb-9">
      <p className={`mb-2.5 font-mono text-sm ${labelClassName}`}>// {label}</p>
      <h2 className="h-section">{title}</h2>
      {lead && <p className="mt-3.5 text-lg text-[#bdbdbd] max-md:text-base">{lead}</p>}
      {children}
    </Reveal>
  );
}
