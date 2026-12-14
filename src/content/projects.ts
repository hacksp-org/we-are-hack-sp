import { prizesByEvent } from './awards';

/**
 * Award-winning projects for the home gallery. The section is hidden while
 * this list is empty, so nothing fake ever ships. Each event gets a tab, and
 * a prize without a project yet shows as "a divulgar".
 *
 * `eventId` is the id in events.json. `prize` must be one of the labels in
 * content/awards.ts for that event ("1º lugar", "Prêmio técnico", …); when a
 * label repeats (Fóton Refratar has two "3º lugar"), list the projects in
 * the order they should appear.
 * `image`: upload to the CDN under site/projetos/ and use cdn('…') from
 * lib/cdn.ts (see content/images.ts).
 */
export interface Project {
  name: string;
  team: string;
  prize: string;
  eventId: keyof typeof prizesByEvent | (string & {});
  image?: string;
  url?: string;
}

export const projects: Project[] = [
  // { name: 'Nome do projeto', team: 'Time', prize: '1º lugar', eventId: 'foton-noic', image: cdn('site/projetos/nome-do-projeto.jpg') /* import { cdn } from '../lib/cdn' */, url: 'https://…' },
];
