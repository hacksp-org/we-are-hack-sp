/**
 * A background photo that fills its `relative` parent. With no `src` it
 * renders nothing: the section keeps its own background and nothing hints at
 * a photo that is not there. Photos are set in `src/content/images.ts` or
 * events.json.
 */
import { useState } from 'react';

interface Props {
  src?: string;
  alt?: string;
  /** Painted behind the photo while it loads. */
  tone?: string;
  className?: string;
}

export function Photo({ src, alt = '', tone = '#1d1d1d', className = '' }: Props) {
  // A wide strip (like Fóton's 4:1 banner) cropped to fill a tall phone card shows a blown-up fragment,
  // so on phones it keeps its proportions at the top. Photos and other shapes keep filling the box.
  const [wide, setWide] = useState(false);
  if (!src) return null;
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      ref={(img) => {
        if (img?.complete && img.naturalHeight) setWide(img.naturalWidth / img.naturalHeight > 2.5);
      }}
      onLoad={(e) => setWide(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight > 2.5)}
      className={`absolute inset-0 h-full w-full object-cover ${wide ? 'max-md:object-contain max-md:object-top' : ''} ${className}`}
      style={{ background: tone }}
    />
  );
}

/**
 * Photos side by side in equal columns, as one background: at most `count`
 * per row and `rows` rows. Only the photos that exist are drawn (two photos
 * make two columns); with none it renders nothing.
 */
export function PhotoStrip({ photos, count, tone, rows = 1 }: { photos: string[]; count: number; tone?: string; rows?: number }) {
  const cells = photos.filter(Boolean).slice(0, count * rows);
  if (!cells.length) return null;
  const columns = Math.min(count, cells.length);
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 grid gap-1"
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, gridTemplateRows: `repeat(${Math.ceil(cells.length / columns)}, minmax(0, 1fr))` }}
    >
      {cells.map((src, i) => (
        <div key={i} className="relative">
          <Photo src={src} tone={tone} />
        </div>
      ))}
    </div>
  );
}
