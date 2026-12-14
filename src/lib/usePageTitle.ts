import { useEffect } from 'react';

/** Sets the tab title for a page. */
export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · Hack SP` : 'Hack SP — Hackathons para estudantes em São Paulo';
  }, [title]);
}
