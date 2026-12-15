import { cdn } from '../lib/cdn';

/**
 * EVERY IMAGE AND VIDEO OF THE SITE IS SET HERE.
 *
 * How to add one:
 *   1. Upload the file to the CDN bucket (cdn.hacksp.org, Cloudflare R2)
 *      under the folder listed next to its slot below.
 *   2. Write its path here with cdn('...'). Nothing else changes: every slot
 *      already has its place in the layout. An empty slot draws nothing, so
 *      the site never shows a placeholder for a photo or video that is missing.
 *   3. Check it: `node .claude/skills/site-check/scripts/check-site.mjs
 *      --site <this repo> --online` opens every cdn('...') below and fails on
 *      a missing file.
 *
 * Folders on the CDN:
 *   site/hero/         photos (or the video + poster) behind the first screen
 *   site/como-funciona/ photos behind the red "Como funciona" band
 *   site/comunidade/   photo in the Discord card
 *   site/cta/          photos behind the red "Pronto pra decolar?" card
 *   site/projetos/     one image per winning project (see content/projects.ts)
 *   site/mascote/      the capybaras
 *   site/foton/        the Estrelinha poses of the Fóton page
 *   sponsors/          partner logos (see content/sponsors.ts)
 *   brand/             Hack SP logos
 *
 * Not here:
 *   - Event photos and banners come from events.json in the `events`
 *     repository (fields `photos` and `bannerUrl`), so each event carries
 *     its own pictures and changes without a deploy of this site.
 *   - The link preview image is public/og.jpg (referenced in index.html).
 *
 * Photos: JPG or WebP, about 1600px on the long side, under 400 KB.
 * Video: MP4 (H.264), muted-safe, under 8 MB, always with a poster image.
 * Only photos of minors with image-use consent on file.
 */
export const images = {
  /** First screen. With a video it plays muted in a loop; without one, up to 8 photos form a 4×2 mosaic. */
  hero: {
    video: undefined as string | undefined, // cdn('site/hero/hero.mp4')
    poster: undefined as string | undefined, // cdn('site/hero/poster.jpg')
    mosaic: [
      // cdn('site/hero/01.jpg'), … up to 8
    ] as string[],
  },
  /** Three columns behind the red "Como funciona" band. */
  howItWorks: [
    // cdn('site/como-funciona/01.jpg'), cdn('site/como-funciona/02.jpg'), cdn('site/como-funciona/03.jpg'),
  ] as string[],
  /** The photo in the Discord card. */
  community: undefined as string | undefined, // cdn('site/comunidade/01.jpg')
  /** Four columns behind the final red card. */
  finalCta: [
    // cdn('site/cta/01.jpg'), … up to 4
  ] as string[],

  /**
   * The capybaras. Still served from this repository (public/mascot) because
   * they are not on the CDN yet; once uploaded to site/mascote/, switch each
   * line to cdn('site/mascote/<file>') and delete public/mascot.
   */
  mascots: {
    plane: '/mascot/capivara-aviao.png', // transparent background
    hoodie: '/mascot/capivara.png', // transparent background
    coding: '/mascot/capivara-programando.png', // drawn on the brand's dark grey
  },

  /**
   * The Estrelinha (Fóton's mascot), one pose per edition on the /foton trail.
   * Served from this repository (public/foton) until uploaded to the CDN
   * under site/foton/.
   */
  estrelinha: {
    refratar: '/foton/estrelinha-animada.webp',
    refletir: '/foton/estrelinha-pensando.webp',
    transmitir: '/foton/estrelinha-espiando.webp',
  },

  /** Header and footer logo. */
  logoWhite: cdn('brand/logos/logo-horizontal-white-red.png'),
};

/** Link of the "ver o vídeo completo" chip, shown only when `hero.video` is set. */
export const fullVideo = 'https://youtu.be/cVLTBsyJduM';
