/**
 * The only place the site talks to main-api.
 *
 * Every call is `request('METHOD', '/api/...')` so the site-check skill can
 * compare them with the backend's routes. A page never calls `fetch` itself:
 * it calls a function here and gets back `{ ok, status, data }`, and decides
 * what each status means for the person in front of it.
 *
 * `VITE_SUBSCRIBE_ENDPOINT` may hold the API origin or a full URL on it; only
 * the origin is used. For local work, point it at the site-check mock
 * (http://localhost:8787), never at production.
 */
const API_ORIGIN = new URL(import.meta.env.VITE_SUBSCRIBE_ENDPOINT).origin;

export interface ApiResult<T> {
  ok: boolean;
  status: number;
  data: T | null;
}

async function request<T>(method: 'GET' | 'POST', path: string, body?: unknown): Promise<ApiResult<T>> {
  const response = await fetch(`${API_ORIGIN}${path}`, {
    method,
    headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  let data: T | null = null;
  try {
    data = (await response.json()) as T;
  } catch {
    data = null;
  }
  return { ok: response.ok, status: response.status, data };
}

// ---------- registration ----------

export interface CreatedRegistration {
  id: string;
  /** Capability for the follow-up calls (dependents). Kept only in this browser. */
  sig: string;
  /** The record is saved before the e-mail is tried; false means the code did not go out. */
  email_delivered?: boolean;
}

/** 201 created · 409 e-mail already registered · 422 invalid field · 429 too many. */
export const createRegistration = (payload: Record<string, string>) =>
  request<CreatedRegistration>('POST', `/api/registrations`, payload);

/** 200 verified · 400 wrong or expired code · 404 unknown id · 429 too many. */
export const verifyEmail = (id: string, code: string) =>
  request<unknown>('POST', `/api/registrations/${id}/verify-email`, { code });

/** 200 sent · 409 already verified · 404 unknown id · 429 too many. */
export const resendCode = (id: string) => request<unknown>('POST', `/api/registrations/${id}/resend-code`);

/** 201 added · 400 bad sig · 403 guardian not verified · 404 unknown id. */
export const addDependent = (guardianId: string, sig: string, fields: Record<string, string>) =>
  request<unknown>('POST', `/api/registrations/${guardianId}/dependents`, { sig, ...fields });

// ---------- newsletter (links in campaign e-mails) ----------

export interface NewsletterState {
  newsletter_opt_in: boolean;
  email?: string | null;
}

const sigQuery = (sig: string) => encodeURIComponent(sig);

/** Reads the state without changing it: mail scanners open every link. */
export const newsletterStatus = (id: string, sig: string) =>
  request<NewsletterState>('GET', `/api/newsletter/${id}/unsubscribe?sig=${sigQuery(sig)}`);

export const unsubscribe = (id: string, sig: string) =>
  request<NewsletterState>('POST', `/api/newsletter/${id}/unsubscribe?sig=${sigQuery(sig)}`);

export const resubscribe = (id: string, sig: string) =>
  request<NewsletterState>('POST', `/api/newsletter/${id}/resubscribe?sig=${sigQuery(sig)}`);
