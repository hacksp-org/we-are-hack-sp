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
 *        summary      (optional) a short line for the cards; the card cuts `description` at two lines without it
 *        members      names of the participants, one string each
 *        team         (optional) team name; the card shows it, or the members if empty
 *        github       (optional) link to the repository; without it the page shows a sad broken GitHub mark
 *        demo         (optional) link to a demo video; the button only shows if set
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
  /** (optional) special prizes on top of `prize`, e.g. ['Prêmio técnico']; same labels as in content/awards.ts. */
  extraPrizes?: string[];
  description: string;
  /** (optional) one short line for the cards; without it the card shows the description cut at two lines. */
  summary?: string;
  members: string[];
  team?: string;
  github?: string;
  /** Link to a demo video (YouTube, Loom…); the button only shows if set. */
  demo?: string;
  image?: string;
}

export const projects: Project[] = [
  {
    slug: 'pulso',
    name: 'PULSO',
    eventId: 'foton-noic',
    prize: '1º lugar',
    extraPrizes: ['Prêmio técnico'],
    description:
      'O PULSO é uma plataforma de comunicação e gerenciamento de emergências desenvolvida para funcionar mesmo em situações de colapso da infraestrutura de telecomunicações, em casos de apagões solares.',
    summary: 'Alertas de emergência que funcionam sem internet, em apagões solares.',
    members: ['Alexandre Ioannis Xylaras', 'Alice Carrara Ravagnani', 'Marcos Henrique Rigotti Cursino', 'Pedro Henrique Rigotti Cursino'],
    demo: 'https://www.youtube.com/shorts/esDdkHh1WQU',
    image: '/projetos/pulso.jpg',
  },
  {
    slug: 'corre-pro-mercado',
    name: 'Corre pro Mercado!',
    eventId: 'foton-noic',
    prize: '2º lugar',
    extraPrizes: ['Prêmio criativo'],
    summary: 'Jogo de sobrevivência: corra pelo mercado antes do apagão solar.',
    description:
      'Jogo de sobrevivência em duas fases. Primeiro, uma corrida pelo supermercado com R$ 100 e 60 segundos antes do apagão da tempestade solar. Depois, cinco dias sem energia, em que cada decisão sobre água, comida e risco muda o final.',
    members: ['Gustavo Mirandola Bastos', 'Julia Greco', 'Leonardo Soares Fondello'],
    demo: 'https://www.youtube.com/shorts/Y6mX_X9AzSc',
    image: '/projetos/corre-pro-mercado.jpg',
  },
  {
    slug: 'solaris',
    name: 'Projeto Solaris',
    eventId: 'foton-noic',
    prize: '3º lugar',
    summary: 'Jogo educativo e divertido sobre apagões solares.',
    description: 'Jogo educativo e divertido sobre apagões solares. Há um executável no GitHub para testar.',
    members: ['Bruno Donattic Nogueira Molina', 'Mattias Lapolla', 'Pedro Magalhães Fernandes Batista'],
    github: 'https://github.com/BrunoDNM/Projeto-Solaris',
    image: '/projetos/solaris.jpg',
  },
  {
    slug: 'the-big-olympic-bang',
    name: 'The Big Olympic Bang',
    eventId: 'foton-noic',
    prize: '3º lugar',
    summary: 'Quiz de ciência para sobreviver ao apagão solar.',
    description:
      'Um quiz para sobreviver ao apagão solar. Com 3 vidas, o jogador responde perguntas de física e engenharia, como foguetes, luz natural e armazenamento de energia, e aprende com a explicação de cada resposta.',
    members: ['Christopher Guevara Castaneda', 'Gabriel Tesolin de Siqueira', 'Gabriella Sanches Manfredini', 'Willian de Jesus Ferreira'],
    github: 'https://github.com/tesolin/The-big-solar-bang',
    demo: 'https://www.youtube.com/watch?v=kHexTBuI57A',
    image: '/projetos/the-big-olympic-bang.jpg',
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

/**
 * The prizes of an event in order, each with its project if there is one. A
 * project fills the slot of its `prize` and the slots of its `extraPrizes`.
 * Repeated labels ("3º lugar" twice) take different projects, in list order.
 */
export function slotsFor(eventId: string): { prize: string; project?: Project }[] {
  const taken = new Map<string, Set<Project>>();
  return prizesByEvent[eventId].map((prize) => {
    const used = taken.get(prize) ?? new Set<Project>();
    const project = projects.find((p) => p.eventId === eventId && (p.prize === prize || p.extraPrizes?.includes(prize)) && !used.has(p));
    if (project) used.add(project);
    taken.set(prize, used);
    return { prize, project };
  });
}

/** Winners of an event, each project once, in prize order. */
export function winnersOf(eventId: string): Project[] {
  if (!prizesByEvent[eventId]) return [];
  const list: Project[] = [];
  for (const { project } of slotsFor(eventId)) if (project && !list.includes(project)) list.push(project);
  return list;
}
