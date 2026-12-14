import { useRef, type ReactNode } from 'react';
import { useInView } from '../../lib/motion';

/**
 * Fades and lifts its content in the first time it scrolls into view.
 * `delay` (ms) staggers siblings. Turned off by "reduce motion" in CSS.
 */
export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, 0.15);
  return (
    <div ref={ref} className={`reveal ${seen ? 'is-in' : ''} ${className}`} style={{ ['--reveal-delay' as string]: `${delay}ms` }}>
      {children}
    </div>
  );
}
