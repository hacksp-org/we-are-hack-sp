import { useCallback, useSyncExternalStore } from 'react';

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

/*
 * The events live in a tiny store so every component shares one copy and the
 * page never waits for the network twice:
 *   - memory: one request per page load;
 *   - localStorage: the last good copy, shown at once on the next visit while a
 *     fresh one is fetched in the background (stale-while-revalidate). A copy
 *     younger than FRESH_MS is not even re-fetched.
 * Reading the cache can never break the page: bad or missing data is ignored.
 */
const STORAGE_KEY = 'hacksp:events:v1';
const FRESH_MS = 5 * 60 * 1000;
const TIMEOUT_MS = 8000;

interface Snapshot {
  map: EventsMap | null;
  failed: boolean;
}

const readCache = (): { map: EventsMap; at: number } | null => {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null') as { map?: unknown; at?: unknown } | null;
    if (raw && typeof raw.at === 'number' && raw.map && typeof raw.map === 'object') return { map: raw.map as EventsMap, at: raw.at };
  } catch {
    /* private mode, quota, corrupt JSON: no cache */
  }
  return null;
};

const writeCache = (map: EventsMap) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ map, at: Date.now() }));
  } catch {
    /* ignore */
  }
};

const stored = readCache();
let snapshot: Snapshot = { map: stored?.map ?? null, failed: false };
let fetchedAt = stored?.at ?? 0;
let inFlight: Promise<void> | null = null;
const listeners = new Set<() => void>();

const publish = (next: Snapshot) => {
  snapshot = next;
  listeners.forEach((fn) => fn());
};

/** Fetches events.json unless a fresh copy is already here (or `force`). Never rejects. */
function refresh(force = false): Promise<void> {
  if (inFlight) return inFlight;
  if (!force && snapshot.map && Date.now() - fetchedAt < FRESH_MS) return Promise.resolve();
  if (!snapshot.map && snapshot.failed) publish({ map: null, failed: false }); // retrying: back to the skeleton
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  inFlight = fetch(EVENTS_URL, { signal: controller.signal })
    .then((response) => {
      if (!response.ok) throw new Error(`events.json: HTTP ${response.status}`);
      return response.json() as Promise<EventsMap>;
    })
    .then((map) => {
      fetchedAt = Date.now();
      writeCache(map);
      publish({ map, failed: false });
    })
    .catch(() => {
      // Keep showing the cached copy if there is one; only an empty page needs to say it failed.
      if (!snapshot.map) publish({ map: null, failed: true });
    })
    .finally(() => {
      clearTimeout(timer);
      inFlight = null;
    });
  return inFlight;
}

const subscribe = (fn: () => void) => {
  listeners.add(fn);
  void refresh();
  return () => {
    listeners.delete(fn);
  };
};
const getSnapshot = () => snapshot;

/** Starts the request early (the home does it at start-up) so pages find the data ready. */
export const preloadEvents = () => void refresh();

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
  /** True only while there is nothing to show yet (no cached copy either). */
  loading: boolean;
  failed: boolean;
  /** Tries again after a failure. */
  retry: () => void;
}

export function useEvents(): EventsState {
  const { map, failed } = useSyncExternalStore(subscribe, getSnapshot);
  const retry = useCallback(() => void refresh(true), []);
  const events = map ? Object.values(map) : [];
  return {
    events,
    upcoming: events.filter((event) => event.status === 'upcoming'),
    past: events.filter((event) => event.status === 'past').reverse(),
    map,
    loading: map === null && !failed,
    failed,
    retry,
  };
}

/** Distinguishes "could not load" (try again) from "does not exist" (go to the list). */
export function useEvent(slug: string): { event: EventInfo | null; loading: boolean; failed: boolean; retry: () => void } {
  const { map, loading, failed, retry } = useEvents();
  return { event: map ? findEvent(map, slug) : null, loading, failed, retry };
}
