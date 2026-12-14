/**
 * Award-winning projects for the home gallery. The section is hidden while
 * this list is empty, so nothing fake ever ships.
 *
 * `eventId` is the id in events.json (it picks the filter chip and colours).
 */
export interface Project {
  name: string;
  team: string;
  prize: string;
  eventId: string;
  image?: string;
  url?: string;
}

export const projects: Project[] = [
  // { name: 'Nome do projeto', team: 'Time', prize: '1º lugar', eventId: 'foton-noic', image: 'https://cdn.hacksp.org/…', url: 'https://…' },
];
