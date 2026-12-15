/**
 * How each event looks on the site. events.json says *what* an event is; this
 * says how its cards are painted. An event without an entry here gets
 * `defaultTheme` and still renders — add an entry when its art exists.
 *
 * Keyed by the event's `id` in events.json.
 */
export interface EventTheme {
  /** Short name for cards ("Fóton Refratar", not the full title in events.json). */
  title: string;
  /** "com o NOIC" — who it was made with. */
  partner?: string;
  bg: string;
  fg: string;
  /** Colour of the corner cut-out on cards. */
  shard: string;
  /** Overlay over the photo: transparent at the top, the event colour at the bottom. */
  overlay: string;
  /** Optional offset shadow on the title (DRX's yellow). */
  titleShadow?: string;
}

export const defaultTheme: EventTheme = {
  title: '',
  bg: '#1f1f1f',
  fg: '#ffffff',
  shard: '#FA1629',
  overlay: 'linear-gradient(180deg, rgba(31,31,31,.25) 0%, rgba(31,31,31,.94) 72%)',
};

export const eventThemes: Record<string, EventTheme> = {
  'foton-noic': {
    title: 'Fóton Refratar',
    partner: 'com o NOIC',
    bg: '#19181D',
    fg: '#F1E7D8',
    shard: '#FA1629',
    overlay: 'linear-gradient(180deg, rgba(25,24,29,.25) 0%, rgba(25,24,29,.94) 72%)',
  },
  'drx': {
    title: 'DRX',
    partner: 'com a Dr. Consulta',
    bg: '#3B12E0',
    fg: '#ffffff',
    shard: '#FA1629',
    overlay: 'linear-gradient(180deg, rgba(59,18,224,.25) 0%, rgba(59,18,224,.94) 72%)',
    titleShadow: '4px 4px 0 #F2B705',
  },
  'daydream-sp': {
    title: 'Daydream SP',
    partner: 'com o Hack Club',
    bg: '#FA1629',
    fg: '#ffffff',
    shard: '#151515',
    overlay: 'linear-gradient(180deg, rgba(250,22,41,.25) 0%, rgba(214,10,30,.95) 72%)',
  },
};

export function themeFor(id: string, fallbackTitle: string): EventTheme {
  const theme = eventThemes[id];
  return theme ?? { ...defaultTheme, title: fallbackTitle };
}
