import { useEffect, useRef, useState, type ReactNode } from 'react';
import { prefersReducedMotion } from '../../lib/motion';
import { images } from '../../content/images';

/**
 * The plane capybara flying down a dashed line as the page scrolls, behind
 * the sections it wraps. The red trail fills up to the plane; when the plane
 * reaches the last card it comes to the front and parks under the card's text.
 *
 * Progress comes from the scroll position, eased toward the target while the
 * page moves. Smoothness rules this file follows:
 *   - the animation loop sleeps once the plane has settled (an idle page costs nothing);
 *   - sizes are measured only when the page is resized, never inside a frame;
 *   - per frame only `transform` is written: the plane moves, and the red trail
 *     is revealed by sliding a clipping box, so nothing is ever repainted. The line is drawn in a
 * 1000×1000 box stretched over the wrapper. It starts a little below the top
 * so the plane does not sit on the partners strip.
 */
const PATH =
  'M 860 45 C 860 110, 140 90, 140 160 C 140 230, 860 220, 860 300 C 860 380, 140 370, 140 450 C 140 530, 860 520, 860 600 C 860 680, 160 670, 160 760 C 160 860, 300 930, 460 960 L 500 962';

/**
 * Phones: the page is narrow and very tall, so the desktop zigzag turns into a
 * steep scribble across the text. This one stays in a calm wave on the right
 * and lands in the bottom corner of the last card, clear of its text.
 */
const PATH_COMPACT =
  'M 830 28 C 830 100, 620 90, 620 170 C 620 240, 820 230, 820 300 C 820 370, 620 360, 620 430 C 620 500, 820 490, 820 560 C 820 630, 620 620, 620 690 C 620 760, 800 770, 700 850 C 650 900, 560 950, 500 975 L 520 978';

const PHONE = '(max-width: 767px)';

export function PlaneTrack({ children }: { children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const line = useRef<SVGPathElement>(null);
  const clip = useRef<HTMLDivElement>(null);
  const trailBox = useRef<HTMLDivElement>(null);
  const plane = useRef<HTMLImageElement>(null);
  const [compact, setCompact] = useState(() => window.matchMedia(PHONE).matches);

  useEffect(() => {
    const query = window.matchMedia(PHONE);
    const update = () => setCompact(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  const d = compact ? PATH_COMPACT : PATH;

  useEffect(() => {
    const box = track.current;
    const path = line.current;
    const img = plane.current;
    const clipper = clip.current;
    const inner = trailBox.current;
    if (!box || !path || !img || !clipper || !inner) return;

    const length = path.getTotalLength();
    // Points along the path, measured once: where it is (x, y) and which way it heads.
    const pts = Array.from({ length: 601 }, (_, i) => {
      const l = (length * i) / 600;
      const a = path.getPointAtLength(l);
      const b = path.getPointAtLength(Math.min(length, l + 6));
      return { x: a.x, y: a.y, vx: b.x - a.x, vy: b.y - a.y };
    });
    const y0 = pts[0].y;
    const y1 = pts[pts.length - 1].y;
    const cta = box.querySelector<HTMLElement>('#decolar');
    const card = cta?.firstElementChild as HTMLElement | null;

    // Sizes, refreshed on resize only.
    const m = { top: 0, w: 1, h: 1, imgH: 1, cardTop: 0, cardBottom: 0 };
    const measure = () => {
      m.top = box.getBoundingClientRect().top + window.scrollY;
      m.w = box.offsetWidth / 1000;
      m.h = box.offsetHeight / 1000;
      m.imgH = img.offsetHeight;
      m.cardTop = cta && card ? cta.offsetTop + card.offsetTop : Infinity;
      m.cardBottom = card ? m.cardTop + card.offsetHeight : Infinity;
    };
    measure();

    const state = { p: 0, dir: 1, ang: 0 };
    const progress = () => {
      const span = box.offsetHeight - window.innerHeight;
      return span <= 0 ? 0 : Math.min(1, Math.max(0, (window.scrollY - m.top) / span));
    };

    /** Puts the plane on the line for progress `p`; returns true once its tilt and facing have settled. */
    const place = (p: number): boolean => {
      const targetY = y0 + (y1 - y0) * p;
      let lo = 0;
      let hi = pts.length - 1;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (pts[mid].y >= targetY) hi = mid;
        else lo = mid + 1;
      }
      const s = pts[lo];
      const dx = s.vx * m.w;
      const dy = s.vy * m.h;
      const dir = dx < -0.5 ? -1 : 1;
      const ang = Math.max(-22, Math.min(22, (Math.atan2(dy, Math.abs(dx) + 0.001) * 180) / Math.PI));
      state.dir += (dir - state.dir) * 0.1;
      state.ang += (ang - state.ang) * 0.1;
      const pathY = s.y * m.h;
      let y = pathY;
      let front = false;
      if (m.cardTop !== Infinity) {
        // Over the last stretch the plane drifts to a spot just under the card's text, whatever the page height.
        const dock = m.cardBottom - m.imgH * 0.75 - 14;
        const k = Math.min(1, Math.max(0, (p - 0.9) / 0.1));
        y += (dock - y1 * m.h) * k * k * (3 - 2 * k);
        // In front of the card as soon as it touches it, so it never slips behind the red.
        front = y + m.imgH * 0.45 >= m.cardTop;
      }
      img.style.zIndex = front ? '3' : '0';
      img.style.transform = `translate(${s.x * m.w}px, ${y}px) translate(-50%, -55%) scaleX(${state.dir.toFixed(3)}) rotate(${state.ang.toFixed(2)}deg)`;
      // The red trail: a box clipped to [0, pathY] slides down while its content slides back up.
      const H = box.offsetHeight;
      clipper.style.transform = `translate3d(0, ${(pathY - H).toFixed(1)}px, 0)`;
      inner.style.transform = `translate3d(0, ${(H - pathY).toFixed(1)}px, 0)`;
      return Math.abs(dir - state.dir) < 0.01 && Math.abs(ang - state.ang) < 0.05;
    };

    if (prefersReducedMotion()) {
      place(progress());
      return;
    }
    state.p = progress();
    let frame = 0;
    const tick = () => {
      frame = 0;
      const target = progress();
      state.p += (target - state.p) * 0.12;
      const near = Math.abs(target - state.p) < 0.0003;
      if (near) state.p = target;
      const settled = place(state.p);
      if (!near || !settled) frame = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const remeasure = () => {
      measure();
      wake();
    };
    wake();
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', remeasure);
    const resize = new ResizeObserver(remeasure); // images and events.json change the page height
    resize.observe(box);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', wake);
      window.removeEventListener('resize', remeasure);
      resize.disconnect();
    };
  }, [compact]);

  return (
    <div ref={track} className="relative">
      <svg aria-hidden="true" viewBox="0 0 1000 1000" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible">
        <path ref={line} d={d} fill="none" stroke="#fff" strokeOpacity="0.2" strokeWidth="2" strokeDasharray="2 10" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
      {/* The red trail is drawn once; the clipping box above slides over it (transforms only). */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div ref={clip} className="absolute inset-x-0 top-0 h-full overflow-hidden will-change-transform" style={{ transform: 'translate3d(0, -100%, 0)' }}>
          <div ref={trailBox} className="absolute inset-0 will-change-transform">
            <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" className="h-full w-full overflow-visible">
              <path d={d} fill="none" stroke="#FA1629" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
        </div>
      </div>
      <img ref={plane} src={images.mascots.plane} alt="" className="pointer-events-none absolute left-0 top-0 z-0 w-[88px] will-change-transform md:w-[250px]" style={{ transform: 'translate(-999px, 0)' }} />
      {children}
    </div>
  );
}
