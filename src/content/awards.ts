/**
 * Prizes of each hackathon, in the order they are shown. The home gallery has
 * one tab per event and one card per prize below; the winners themselves are
 * in `projects.ts`.
 *
 * Keyed by the event id in events.json. Fóton Refratar had two third places
 * and two special prizes, so its list repeats "3º lugar".
 */
const podium = ['1º lugar', '2º lugar', '3º lugar'];

export const prizesByEvent: Record<string, string[]> = {
  'foton-noic': ['1º lugar', '2º lugar', '3º lugar', '3º lugar', 'Prêmio criativo', 'Prêmio técnico'],
  drx: podium,
  'daydream-sp': podium,
};
