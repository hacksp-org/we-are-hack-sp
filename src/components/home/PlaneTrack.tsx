import { useEffect, useRef, useState, type ReactNode } from 'react';
import { prefersReducedMotion } from '../../lib/motion';
import { images } from '../../content/images';

/**
 * The plane capybara flying down a dashed line as the page scrolls, behind
 * the sections it wraps. The red trail fills up to the plane; at the very end
 * the plane comes to the front to "land" on the last card.
 *
 * Progress comes from where the wrapper sits on screen, eased toward the
 * target each frame so the flight stays smooth. The line is drawn in a
 * 1000×1000 box stretched over the wrapper. It starts a little below the top
 * so the plane does not sit on the partners strip.
 */
const PATH =
  'M 860 45 C 860 110, 140 90, 140 160 C 140 230, 860 220, 860 300 C 860 380, 140 370, 140 450 C 140 530, 860 520, 860 600 C 860 680, 160 670, 160 760 C 160 860, 380 900, 520 930 L 760 935';

/**
 * Phones: the page is narrow and very tall, so the desktop zigzag turns into a
 * steep scribble across the text. This one stays in a calm wave on the right
 * and lands in the bottom corner of the last card, clear of its text.
 */
const PATH_COMPACT =
  'M 830 28 C 830 100, 620 90, 620 170 C 620 240, 820 230, 820 300 C 820 370, 620 360, 620 430 C 620 500, 820 490, 820 560 C 820 630, 620 620, 620 690 C 620 760, 800 770, 700 850 C 650 900, 520 960, 400 982 L 300 988';

const PHONE = '(max-width: 767px)';

export function PlaneTrack({ children }: { children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const line = useRef<SVGPathElement>(null);
  const trail = useRef<SVGPathElement>(null);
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
    if (!box || !path || !img) return;

    const length = path.getTotalLength();
    const samples = Array.from({ length: 601 }, (_, i) => {
      const l = (length * i) / 600;
      return { l, y: path.getPointAtLength(l).y };
    });
    const y0 = samples[0].y;
    const y1 = samples[samples.length - 1].y;
    const state = { p: 0, dir: 1, ang: 0 };

    const progress = () => {
      const rect = box.getBoundingClientRect();
      const span = rect.height - window.innerHeight;
      return span <= 0 ? 0 : Math.min(1, Math.max(0, -rect.top / span));
    };

    const place = (p: number) => {
      const targetY = y0 + (y1 - y0) * p;
      const s = samples.find((q) => q.y >= targetY) ?? samples[samples.length - 1];
      const a = path.getPointAtLength(s.l);
      const b = path.getPointAtLength(Math.min(length, s.l + 6));
      const w = box.offsetWidth / 1000;
      const h = box.offsetHeight / 1000;
      const dx = (b.x - a.x) * w;
      const dy = (b.y - a.y) * h;
      const dir = dx < -0.5 ? -1 : 1;
      const ang = Math.max(-22, Math.min(22, (Math.atan2(dy, Math.abs(dx) + 0.001) * 180) / Math.PI));
      state.dir += (dir - state.dir) * 0.1;
      state.ang += (ang - state.ang) * 0.1;
      img.style.zIndex = p > 0.955 ? '3' : '0';
      img.style.transform = `translate(${a.x * w}px, ${a.y * h}px) translate(-50%, -55%) scaleX(${state.dir.toFixed(3)}) rotate(${state.ang.toFixed(2)}deg)`;
      if (trail.current) trail.current.style.strokeDashoffset = String(1000 - (1000 * s.l) / length);
    };

    if (prefersReducedMotion()) {
      place(progress());
      return;
    }
    state.p = progress();
    let frame = 0;
    const tick = () => {
      state.p += (progress() - state.p) * 0.06;
      place(state.p);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [compact]);

  return (
    <div ref={track} className="relative">
      <svg aria-hidden="true" viewBox="0 0 1000 1000" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible">
        <path ref={line} d={d} fill="none" stroke="#fff" strokeOpacity="0.2" strokeWidth="2" strokeDasharray="2 10" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        <path ref={trail} d={d} fill="none" stroke="#FA1629" strokeWidth="3" strokeLinecap="round" pathLength={1000} strokeDasharray="1000" strokeDashoffset="1000" vectorEffect="non-scaling-stroke" />
      </svg>
      <img ref={plane} src={images.mascots.plane} alt="" className="pointer-events-none absolute left-0 top-0 z-0 w-[88px] will-change-transform md:w-[250px]" style={{ transform: 'translate(-999px, 0)' }} />
      {children}
    </div>
  );
}
