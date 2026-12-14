import { prizesByEvent } from './awards';

/**
 * Award-winning projects, filled in by hand. The list is EMPTY on purpose:
 * the gallery on the home stays hidden until there is at least one project, so
 * nothing made up ever ships.
 *
 * HOW TO ADD A PROJECT
 *   1. Copy the example block at the bottom of this file into `projects`
 *      (remove the `//` at the start of each line).
 *   2. Fill in the fields:
 *        name     project name, as it should appear on the card
 *        team     team name or the people's names
 *        eventId  which hackathon: 'foton-noic' (Fóton Refratar), 'drx' or 'daydream-sp'
 *        prize    EXACTLY one of the labels for that event in content/awards.ts:
 *                   Fóton Refratar: '1º lugar', '2º lugar', '3º lugar' (twice),
 *                                   'Prêmio criativo', 'Prêmio técnico'
 *                   DRX and Daydream SP: '1º lugar', '2º lugar', '3º lugar'
 *        image    (optional) a picture of the project, see below
 *        url      (optional) link to the project (demo, repository, video)
 *   3. Save. The home gallery shows one tab per hackathon that has projects.
 *
 * GOOD TO KNOW
 *   - A prize with no project yet shows as "a divulgar" on its card.
 *   - Fóton Refratar has two "3º lugar": add two projects with that prize, and
 *     they appear in the order they are listed here.
 *   - A hackathon with no project in the list gets no tab.
 *   - Image: upload it to the CDN under site/projetos/ (see the folder list at
 *     the top of content/images.ts), then use cdn('site/projetos/<file>.jpg')
 *     with `import { cdn } from '../lib/cdn'` at the top of this file. Without
 *     an image the card is drawn without a picture.
 *   - Run the check after editing:
 *       node .claude/skills/site-check/scripts/check-site.mjs --site <site> --api hacksp-backend-org --online
 *     (it opens every CDN image and fails on one that does not exist).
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
  // EXAMPLE (copy, un-comment and edit):
  // {
  //   name: 'Nome do projeto',
  //   team: 'Nome do time',
  //   eventId: 'foton-noic',
  //   prize: '1º lugar',
  //   image: cdn('site/projetos/nome-do-projeto.jpg'),
  //   url: 'https://…',
  // },
];
