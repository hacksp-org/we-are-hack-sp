import { useEffect, useMemo, useRef, useState } from 'react';
import { prefersReducedMotion, useInView } from '../../lib/motion';

/**
 * Two small typing effects.
 *
 * TypedTitle types a heading letter by letter on load. Every letter is in the
 * page from the start (invisible until typed), so the layout never jumps;
 * screen readers get the whole sentence from `aria-label`.
 *
 * CodeSnippet types one line of code when it scrolls into view. The site uses
 * at most three of these — keep it that way, they are seasoning.
 */
export interface TitlePart {
  text: string;
  accent?: boolean;
}

export function TypedTitle({ parts, className = '' }: { parts: TitlePart[]; className?: string }) {
  const chars = useMemo(() => parts.flatMap((part) => Array.from(part.text).map((ch) => ({ ch, accent: !!part.accent }))), [parts]);
  const total = chars.length;
  const [typed, setTyped] = useState(() => (prefersReducedMotion() ? total : 0));
  const [cursor, setCursor] = useState(true);

  useEffect(() => {
    if (typed >= total) {
      const t = setTimeout(() => setCursor(false), 2600);
      return () => clearTimeout(t);
    }
    const previous = chars[typed - 1]?.ch;
    const wait = typed === 0 ? 350 : previous === ' ' ? 70 : 38 + Math.random() * 45;
    const t = setTimeout(() => setTyped((n) => n + 1), wait);
    return () => clearTimeout(t);
  }, [typed, total, chars]);

  return (
    <h1 className={className} aria-label={parts.map((p) => p.text).join('')}>
      {chars.map(({ ch, accent }, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={`typed-char ${i < typed ? 'is-on' : ''} ${cursor && i === typed - 1 ? 'is-cursor' : ''} ${accent ? 'text-red' : ''}`}
        >
          {ch}
        </span>
      ))}
    </h1>
  );
}

export function CodeSnippet({ code, className = '' }: { code: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, 0.8);
  const [typed, setTyped] = useState(() => (prefersReducedMotion() ? code.length : 0));

  useEffect(() => {
    if (!seen || typed >= code.length) return;
    const t = setTimeout(() => setTyped((n) => n + 1), typed === 0 ? 250 : 60 + Math.random() * 54);
    return () => clearTimeout(t);
  }, [seen, typed, code.length]);

  const typing = seen && typed < code.length;
  return (
    <span
      ref={ref}
      aria-label={code}
      className={`inline-block min-h-[1.3em] whitespace-nowrap rounded-[10px] border border-white/10 bg-black/35 px-3 py-2 font-mono text-[13px] font-medium text-red-pale ${typing ? 'caret' : ''} ${className}`}
    >
      <span aria-hidden="true">{code.slice(0, typed) || ' '}</span>
    </span>
  );
}
