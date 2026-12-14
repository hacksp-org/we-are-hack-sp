import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { nav, type NavId } from '../../content/site';
import { images } from '../../content/images';
import { links } from '../../lib/links';
import { paths } from '../../lib/paths';
import { CornerShard } from '../ui/Shards';

/**
 * Floating header. It drops in from above on load, sits loose and wide at the
 * top of the page, and turns into a compact glass pill once the page scrolls —
 * then stays, it never hides. Below 1024px the links move into a menu (the
 * "hub") opened by the round button: a solid panel that scales in from the
 * button, its links sliding in one after the other, and fading out on close.
 */
export function Header({ current }: { current: NavId }) {
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  // The hub stays mounted for a moment after closing so it can play its exit.
  const [mounted, setMounted] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (open && !mounted) setMounted(true);
  useEffect(() => {
    if (open) return;
    const timer = setTimeout(() => setMounted(false), 180);
    return () => clearTimeout(timer);
  }, [open]);

  // Close the hub whenever the route changes (a hub link was followed).
  const [lastPath, setLastPath] = useState(location.pathname + location.hash);
  if (lastPath !== location.pathname + location.hash) {
    setLastPath(location.pathname + location.hash);
    setOpen(false);
  }

  const glass = compact && !open;

  return (
    <div className="fixed inset-x-0 top-0 z-50 h-0">
      <header
        className={`drop-in relative top-4 mx-auto flex min-h-16 w-[calc(100%-32px)] items-center justify-between gap-4 rounded-full border py-2 pl-[22px] pr-2 transition-[max-width,background-color,border-color,box-shadow] duration-500 ${
          open
            ? 'max-w-[1000px] border-white/10 bg-card'
            : glass
              ? 'max-w-[1000px] border-white/10 bg-ink/55 shadow-[0_10px_30px_rgba(0,0,0,0.3)] backdrop-blur-[18px] backdrop-saturate-150'
              : 'max-w-[1320px] border-transparent bg-transparent'
        }`}
      >
        <Link to={paths.home} aria-label="Hack SP, início" className="shrink-0 max-md:-my-2.5 max-md:py-2.5">
          <img src={images.logoWhite} alt="Hack SP" className="block h-6" />
        </Link>

        <nav aria-label="Principal" className="hidden gap-0.5 text-sm font-medium lg:flex">
          {nav.map((item) => (
            <Link
              key={item.id}
              to={item.to}
              aria-current={item.id === current ? 'page' : undefined}
              className={`rounded-full px-3.5 py-2 ${item.id === current ? 'bg-red/20 text-red-soft' : 'text-white/80 hover:text-white'}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5">
          <a href={links.account} className="hidden px-3.5 py-2 text-sm font-medium text-white lg:block">
            Entrar
          </a>
          <Link to={paths.join} className="inline-flex min-h-[46px] items-center rounded-full bg-red px-5 text-[15px] font-bold text-white">
            <span className="hidden min-[421px]:inline">Quero participar</span>
            <span className="min-[421px]:hidden">Participar</span>
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="site-hub"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-[46px] w-[46px] items-center justify-center rounded-full border border-white/20 bg-white/5 lg:hidden"
          >
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round">
              <path d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 8h16M4 16h16'} />
            </svg>
          </button>
        </div>
      </header>

      {mounted && (
        <div
          id="site-hub"
          className={`relative top-[26px] mx-auto flex w-[calc(100%-32px)] max-w-[560px] flex-col gap-1 overflow-hidden rounded-[28px] border border-white/10 bg-card p-3 shadow-[0_20px_50px_rgba(0,0,0,0.5)] lg:hidden ${open ? 'hub-in' : 'hub-out pointer-events-none'}`}
        >
          <CornerShard className="h-[70px] w-[40%]" />
          <p className="relative mx-[18px] mb-2 mt-1.5 font-mono text-xs text-faint">// menu</p>
          {nav.map((item, i) => (
            <Link
              key={item.id}
              to={item.to}
              onClick={() => setOpen(false)}
              style={{ ['--d' as string]: `${60 + i * 45}ms` }}
              className={`hub-item relative flex min-h-14 items-center justify-between rounded-[18px] px-[18px] text-[22px] font-bold tracking-[-0.01em] max-md:min-h-12 max-md:px-4 max-md:text-[17px] ${item.id === current ? 'bg-red/20 text-red-soft' : 'text-white'}`}
            >
              {item.label}
              <span aria-hidden="true" className="text-red">→</span>
            </Link>
          ))}
          <div className="hub-item relative mt-2.5 flex gap-2" style={{ ['--d' as string]: `${60 + nav.length * 45}ms` }}>
            <a href={links.account} className="inline-flex min-h-[52px] flex-1 items-center justify-center rounded-full border border-white/30 font-bold text-white max-md:min-h-[46px] max-md:text-[15px]">
              Minha conta
            </a>
            <Link to={paths.join} onClick={() => setOpen(false)} className="inline-flex min-h-[52px] flex-1 items-center justify-center rounded-full bg-red font-bold text-white max-md:min-h-[46px] max-md:text-[15px]">
              Quero participar
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
