import { images } from './images';

/**
 * The Fóton series: three editions, one per behaviour of light. Refratar was
 * the first hackathon; Refletir and Transmitir are announced but have no date
 * or place yet, so they appear as "em breve" and are not clickable.
 *
 * Data that changes (date, address of a finished edition) comes from
 * events.json through `eventId`; the texts below are only what events.json
 * does not carry. When Refletir gets a date and place, add its event to
 * events.json, set `eventId` here and change `status` to 'open'.
 */
export interface Edition {
  id: 'refratar' | 'refletir' | 'transmitir';
  name: string;
  /** The idea behind the name. */
  idea: string;
  format: string;
  /** Shown while there is no event in events.json. */
  when: string;
  status: 'done' | 'open' | 'soon';
  /** Id in events.json; only editions that have a page. */
  eventId?: string;
  /** Edition colours (the Fóton brand guide). */
  bg: string;
  fg: string;
  star: string;
}

export const editions: Edition[] = [
  {
    id: 'refratar',
    name: 'Refratar',
    idea: 'A luz muda de direção e se abre em muitas.',
    format: 'São Paulo · presencial',
    when: '13 de dezembro de 2026',
    status: 'done',
    eventId: 'foton-noic',
    bg: '#19181D',
    fg: '#F1E7D8',
    star: images.estrelinha.refratar,
  },
  {
    id: 'refletir',
    name: 'Refletir',
    idea: 'A luz volta, como no espelho d’água.',
    format: 'Fortaleza · presencial',
    when: 'Data e local em breve',
    status: 'soon',
    bg: '#252D40',
    fg: '#CAD7F5',
    star: images.estrelinha.refletir,
  },
  {
    id: 'transmitir',
    name: 'Transmitir',
    idea: 'A luz viaja: direto, à distância.',
    format: 'Online',
    when: 'Data em breve',
    status: 'soon',
    bg: '#4F462A',
    fg: '#F6EAC3',
    star: images.estrelinha.transmitir,
  },
];

/** The edition an events.json id belongs to, with its position in the series (1 = first). */
export function editionOf(eventId: string) {
  const index = editions.findIndex((e) => e.eventId === eventId);
  return index < 0 ? null : { edition: editions[index], number: index + 1 };
}

/** The partnership with NOIC that runs the series. */
export const partnership = {
  partner: 'NOIC',
  until: 'julho de 2027',
};
