import { prizesByEvent } from './awards';

/**
 * Award-winning projects, filled in by hand. The list is EMPTY on purpose:
 * the gallery on the home stays hidden until there is at least one project, so
 * nothing made up ever ships. Each project has a card in the home gallery and
 * a page of its own at hacksp.org/projetos/<slug>.
 *
 * HOW TO ADD A PROJECT
 *   1. Copy the example block at the bottom of this file into `projects`
 *      (remove the `//` at the start of each line).
 *   2. Fill in the fields:
 *        slug         the end of the page address: 'meu-projeto' opens
 *                     /projetos/meu-projeto. Lowercase, no spaces or accents,
 *                     dashes between words, and different for every project
 *        name         project name
 *        eventId      which hackathon: 'foton-noic' (Fóton Refratar), 'drx' or 'daydream-sp'
 *        prize        EXACTLY one of the labels for that event in content/awards.ts:
 *                       Fóton Refratar: '1º lugar', '2º lugar', '3º lugar' (twice),
 *                                       'Prêmio criativo', 'Prêmio técnico'
 *                       DRX and Daydream SP: '1º lugar', '2º lugar', '3º lugar'
 *        description  short description (one or two sentences)
 *        members      names of the participants, one string each
 *        team         (optional) team name; the card shows it, or the members if empty
 *        github       (optional) link to the repository; the button only shows if set
 *        image        (optional) the banner, see below
 *   3. Save. The card appears in the home gallery (one tab per hackathon that
 *      has projects) and opens the project's page.
 *
 * GOOD TO KNOW
 *   - A prize with no project yet shows as "a divulgar" on its card.
 *   - Fóton Refratar has two "3º lugar": add two projects with that prize, and
 *     they appear in the order they are listed here.
 *   - A hackathon with no project in the list gets no tab.
 *   - Banner: upload it to the CDN under site/projetos/ (see the folder list
 *     at the top of content/images.ts), then use cdn('site/projetos/<file>.jpg')
 *     with `import { cdn } from '../lib/cdn'` at the top of this file. Without
 *     one, the card and the page are drawn without a picture. A wide picture
 *     (about 16:8) fits the page best.
 *   - Run the check after editing:
 *       node .claude/skills/site-check/scripts/check-site.mjs --site <site> --api hacksp-backend-org --online
 *     (it opens every CDN image and fails on one that does not exist).
 */
export interface Project {
  slug: string;
  name: string;
  eventId: keyof typeof prizesByEvent | (string & {});
  prize: string;
  description: string;
  members: string[];
  team?: string;
  github?: string;
  image?: string;
}

export const projects: Project[] = [
  // TEST PROJECT: made up, to see the gallery and the project page. Delete this block.
  {
    slug: 'projeto-de-teste',
    name: 'Projeto de teste',
    eventId: 'foton-noic',
    prize: '1º lugar',
    description: 'Um projeto inventado só para testar a galeria e a página do projeto. Aqui entra uma ou duas frases sobre o que ele faz.',
    members: ['Ana Souza', 'Bruno Lima', 'Carla Dias'],
    team: 'Time de teste',
    github: 'https://github.com/hacksp-org',
    image: '/og.jpg',
  },
  // EXAMPLE (copy, un-comment and edit):
  // {
  //   slug: 'nome-do-projeto',
  //   name: 'Nome do projeto',
  //   eventId: 'foton-noic',
  //   prize: '1º lugar',
  //   description: 'Uma ou duas frases sobre o que o projeto faz.',
  //   members: ['Nome Sobrenome', 'Nome Sobrenome'],
  //   team: 'Nome do time',
  //   github: 'https://github.com/…',
  //   image: cdn('site/projetos/nome-do-projeto.jpg'),
  // },
];

export const projectBySlug = (slug: string) => projects.find((project) => project.slug === slug);
