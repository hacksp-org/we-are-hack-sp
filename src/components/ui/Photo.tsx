/**
 * A background photo (or video) that fills its `relative` parent. With no
 * `src` it paints a neutral tone, so a section looks finished before its
 * photos exist — set them in `src/content/images.ts` or events.json.
 */
interface Props {
  src?: string;
  alt?: string;
  /** Tone used while there is no photo. */
  tone?: string;
  className?: string;
}

export function Photo({ src, alt = '', tone = '#1d1d1d', className = '' }: Props) {
  if (!src) return <div aria-hidden="true" className={`absolute inset-0 ${className}`} style={{ background: tone }} />;
  return <img src={src} alt={alt} loading="lazy" decoding="async" className={`absolute inset-0 h-full w-full object-cover ${className}`} style={{ background: tone }} />;
}

/** Up to `count` photos side by side in equal columns, as one background. */
export function PhotoStrip({ photos, count, tone, rows = 1 }: { photos: string[]; count: number; tone?: string; rows?: number }) {
  const cells = Array.from({ length: count * rows }, (_, i) => photos[i]);
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 grid gap-1"
      style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))`, gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))` }}
    >
      {cells.map((src, i) => (
        <div key={i} className="relative">
          <Photo src={src} tone={tone} />
        </div>
      ))}
    </div>
  );
}
