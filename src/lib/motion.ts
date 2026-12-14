import { useEffect, useState, type RefObject } from 'react';

/**
 * The few animation helpers the site needs, without an animation library:
 * an IntersectionObserver for "is it on screen yet" and the OS "reduce motion"
 * setting. Everything animated checks `useReducedMotion()` first.
 */
const query = '(prefers-reduced-motion: reduce)';

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia(query).matches;
}

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(prefersReducedMotion);
  useEffect(() => {
    const media = window.matchMedia(query);
    const onChange = () => setReduced(media.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

/** True once the element has been on screen (it never turns false again). */
export function useInView(ref: RefObject<Element | null>, amount = 0.2): boolean {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold: amount },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, amount, seen]);
  return seen;
}
