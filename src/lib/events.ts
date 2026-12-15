import { useEffect, useState } from 'react';

/**
 * Events come from the public `events` repository, not from the API: the panel
 * publishes edits there as pull requests and the site reads the file at
 * runtime, so a new event needs no deploy of this site.
 *
 * The shape below is what the site renders. Anything else in the file is
 * ignored (the site-check skill lists those keys).
 */
export interface EventFaqItem {
  question: string;
  answer: string;
}

export interface EventCopy {
  date: string;
  location: string;
  description: string;
  locationDescription?: string;
  details?: {
    about?: string[];
    audience?: string;
    schedule?: { time: string; title: string; description?: string }[];
    faq?: EventFaqItem[];
  };
}

export interface EventInfo {
  id: string;
  status: 'upcoming' | 'past';
  name: string;
  videoUrl?: string;
  websiteUrl?: string;
  registrationUrl?: string;
  bannerUrl?: string;
  /** Opening artwork shown whole (16:9) on the event page, e.g. Fóton's welcome slide. */
  posterUrl?: string;
  googleMapsUrl?: string;
  translations: { pt: EventCopy; en?: EventCopy };
  stats?: { participants: string; projects: string; duration: string };
  photos?: string[];
  locationPhotos?: string[];
}

export type EventsMap = Record<string, EventInfo>;

/** Short place for a card: "AI House Brasil, Av. …" → "AI House Brasil". */
export const shortPlace = (location: string) => location.split(/[,·]| - /)[0].trim();

/** The image that represents an event: its banner, else its first photo. */
export const coverOf = (event: EventInfo) => event.bannerUrl ?? event.photos?.[0];

const EVENTS_URL = 'https://raw.githubusercontent.com/hacksp-org/events/main/events.json';

// One request per page load, shared by every component that asks.
let cached: Promise<EventsMap> | null = null;

export function fetchEvents(): Promise<EventsMap> {
  cached ??= fetch(EVENTS_URL).then((response) => {
    if (!response.ok) throw new Error(`events.json: HTTP ${response.status}`);
    return response.json() as Promise<EventsMap>;
  });
  cached.catch(() => {
    cached = null; // let the next visit try again
  });
  return cached;
}

/** The file keys each event twice (object key and `id`); a URL may use either. */
export function findEvent(map: EventsMap, slug: string): EventInfo | null {
  return map[slug] ?? Object.values(map).find((event) => event.id === slug) ?? null;
}

interface EventsState {
  events: EventInfo[];
  upcoming: EventInfo[];
  /** Most recent first: the file lists them oldest first. */
  past: EventInfo[];
  map: EventsMap | null;
  loading: boolean;
  failed: boolean;
}

export function useEvents(): EventsState {
  const [state, setState] = useState<{ map: EventsMap | null; failed: boolean }>({ map: null, failed: false });

  useEffect(() => {
    let active = true;
    fetchEvents()
      .then((map) => active && setState({ map, failed: false }))
      .catch(() => active && setState({ map: {}, failed: true }));
    return () => {
      active = false;
    };
  }, []);

  const events = state.map ? Object.values(state.map) : [];
  return {
    events,
    upcoming: events.filter((event) => event.status === 'upcoming'),
    past: events.filter((event) => event.status === 'past').reverse(),
    map: state.map,
    loading: state.map === null,
    failed: state.failed,
  };
}

/** Distinguishes "could not load" (try again) from "does not exist" (go to the list). */
export function useEvent(slug: string): { event: EventInfo | null; loading: boolean; failed: boolean } {
  const { map, loading, failed } = useEvents();
  return { event: map ? findEvent(map, slug) : null, loading, failed };
}
