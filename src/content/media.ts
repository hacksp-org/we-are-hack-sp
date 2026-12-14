/**
 * Photos and video used as backgrounds. Empty for now: every slot renders a
 * neutral dark block until a file is set here, so the layout is final and the
 * media can be added without touching a component.
 *
 * Only use photos of minors with image-use consent on file.
 * Prefer files on cdn.hacksp.org; a video should be short, muted-safe and
 * have a poster image.
 */
export interface HeroMedia {
  /** MP4/WebM, plays muted in a loop behind the hero. */
  video?: string;
  poster?: string;
  /** Shown when there is no video: up to 8 photos in a 4×2 mosaic. */
  mosaic: string[];
}

export const media = {
  hero: { video: undefined, poster: undefined, mosaic: [] } as HeroMedia,
  /** Behind the red "Como funciona" band (three columns, under the red). */
  howItWorks: [] as string[],
  community: undefined as string | undefined,
  /** Behind the final red call to action (four columns). */
  finalCta: [] as string[],
  /** Link of the "ver o vídeo completo" chip on the hero. */
  fullVideo: 'https://youtu.be/cVLTBsyJduM',
};
