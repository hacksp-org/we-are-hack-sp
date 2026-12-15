import { paths } from '../lib/paths';

/**
 * Copy that more than one component uses, or that someone will want to edit
 * without reading JSX. Page-specific sentences stay in their page.
 */

export const nav: { id: NavId; label: string; to: string }[] = [
  { id: 'hackathons', label: 'Hackathons', to: paths.hackathons },
  { id: 'evento', label: 'Fóton', to: paths.foton },
  { id: 'como', label: 'Como funciona', to: paths.howItWorks },
  { id: 'transparencia', label: 'Transparência', to: paths.transparency },
  { id: 'regras', label: 'Código de conduta', to: paths.conduct },
];
export type NavId = 'home' | 'hackathons' | 'evento' | 'como' | 'transparencia' | 'regras' | 'outro';

export const tagline = 'Hackathons feitos por e para estudantes do Ensino Médio em São Paulo.';

export const steps = [
  { title: 'Chega e monta um time', body: 'De 2 a 4 pessoas. Veio sozinho? Normal, a gente ajuda.' },
  { title: 'Aprende no caminho', body: 'Mentores e workshops pra quem nunca programou e pra quem já manda bem.' },
  { title: 'Constrói', body: 'Um app, site ou jogo, do jeito que der. Feito é melhor que perfeito.', snippet: 'while (!pronto) codar();' },
  { title: 'Mostra pra todo mundo', body: 'Na demo final. E ainda concorre a prêmio.' },
];

export const faq = [
  {
    question: 'Preciso saber programar?',
    answer: 'Não. Tem mentoria e workshop pra quem nunca programou. Muita gente faz o primeiro projeto num hackathon nosso.',
  },
  { question: 'Quanto custa?', answer: 'Nada. Inscrição, comida, materiais e prêmios são de graça pra todo mundo, sempre.' },
  {
    question: 'Quem pode participar?',
    answer: 'Estudantes do Ensino Médio, mais ou menos de 14 a 18 anos. Sempre com adultos supervisionando e um código de conduta.',
  },
  {
    question: 'Tenho menos de 18. E aí?',
    answer: 'Um responsável assina a autorização pela sua conta do Hack SP. A gente manda tudo por e-mail.',
  },
];

export const legalUpdated = '31 de agosto de 2026';
