import { useEffect } from 'react';
import { Outlet, useLocation, useMatches } from 'react-router-dom';
import type { NavId } from '../../content/site';
import { Footer } from './Footer';
import { Header } from './Header';

/**
 * Header + page + footer. Each route declares which nav item it belongs to
 * (`handle: { nav }` in routes.tsx) so the header can mark it.
 *
 * On navigation it scrolls to the top, or to the `#anchor` when there is one
 * (React Router does neither on its own).
 */
export function Layout() {
  const { pathname, hash } = useLocation();
  const matches = useMatches();
  const current = ((matches[matches.length - 1]?.handle as { nav?: NavId } | undefined)?.nav ?? 'outro') as NavId;

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-ink">
      <Header current={current} />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

