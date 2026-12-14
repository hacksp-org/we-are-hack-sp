import { cdn } from '../lib/cdn';

/**
 * Partners in the logo strip. Upload the logo to the CDN under sponsors/
 * (see content/images.ts) and add a line here. `height` evens out logos
 * with different proportions. Logos are drawn white on the dark page (CSS
 * filter), so any colour version works.
 */
export const sponsors: { name: string; logo: string; height: number }[] = [
  { name: 'Hack Club', logo: cdn('sponsors/hackclub-white.png'), height: 28 },
  { name: 'NOIC', logo: cdn('sponsors/noic.webp'), height: 26 },
  { name: 'Dr. Consulta', logo: cdn('sponsors/dr-consulta-blue.webp'), height: 24 },
  { name: 'Taqtile', logo: cdn('sponsors/taqtile-logo-black.png'), height: 24 },
  { name: 'IME USP', logo: cdn('sponsors/ime-usp-blue.png'), height: 32 },
  { name: 'NewHack', logo: cdn('sponsors/newhack-white.avif'), height: 18 },
];
