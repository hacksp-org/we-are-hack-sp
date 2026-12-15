import { cdn } from '../lib/cdn';

/**
 * Partners in the logo strip. Upload the logo to the CDN under sponsors/
 * (see content/images.ts) and add a line here. `height` evens out logos
 * with different proportions. Logos are drawn white on the dark page (CSS
 * filter), so any colour version works. `flag: true` is for a logo with its own
 * lettering (the Hack Club flag PNG: black flag, white name): it is only inverted,
 * so the flag turns white and the name stays dark and readable.
 */
export const sponsors: { name: string; logo: string; height: number; flag?: boolean }[] = [
  { name: 'Hack Club', logo: cdn('sponsors/hackclub-black.png'), height: 44, flag: true },
  { name: 'NOIC', logo: cdn('sponsors/noic.webp'), height: 26 },
  { name: 'Dr. Consulta', logo: cdn('sponsors/dr-consulta-blue.webp'), height: 24 },
  { name: 'Taqtile', logo: cdn('sponsors/taqtile-logo-black.png'), height: 24 },
  { name: 'IME USP', logo: cdn('sponsors/ime-usp-blue.png'), height: 32 },
  { name: 'NewHack', logo: cdn('sponsors/newhack-white.avif'), height: 18 },
];
