import { Suspense, useLayoutEffect, useRef } from 'react';
import { Outlet, useLocation, useMatches } from 'react-router-dom';
import type { NavId } from '../../content/site';
import { Loader } from '../ui/Loader';
import { Footer } from './Footer';
import { Header } from './Header';

/**
 * Header + page + footer. Each route declares which nav item it belongs to
 * (`handle: { nav }` in routes.tsx) so the header can mark it.
 *
 * Changing page: the new page is put at the top (or at its `#anchor`) at once,
 * before it is painted, and fades in. The scroll must be instant: the whole
 * site is `scroll-behavior: smooth`, so a plain scrollTo(0, 0) from the bottom
 * of a long page showed a fast scroll up the NEW page. Only a link to another
 * place on the same page scrolls smoothly.
 */
export function Layout() {
  const { pathname, hash } = useLocation();
  const matches = useMatches();
  const current = ((matches[matches.length - 1]?.handle as { nav?: NavId } | undefined)?.nav ?? 'outro') as NavId;
  const lastPath = useRef<string | null>(null);

  useLayoutEffect(() => {
    const samePage = lastPath.current === pathname;
    lastPath.current = pathname;
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) {
      target.scrollIntoView({ behavior: samePage ? 'smooth' : 'instant' });
    } else if (!samePage || !hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);

  return (
    <div className="min-h-screen overflow-x-clip bg-ink">
      <Header current={current} />
      <main>
        {/* Keyed by path: every page mounts fresh and plays the entrance (styles.css). */}
        <div key={pathname} className="page-enter">
          <Suspense fallback={<div className="flex min-h-[70vh] items-center justify-center"><Loader /></div>}>
            <Outlet />
          </Suspense>
        </div>
      </main>
      <Footer />
    </div>
  );
}

