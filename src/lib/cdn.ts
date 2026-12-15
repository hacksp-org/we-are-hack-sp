/**
 * cdn.hacksp.org is the Cloudflare R2 bucket behind every Hack SP site.
 * `cdn('site/hero/01.jpg')` → `https://cdn.hacksp.org/site/hero/01.jpg`.
 * VITE_CDN_URL overrides the host (e.g. a dev bucket); nothing else should.
 */
const CDN = (import.meta.env.VITE_CDN_URL || 'https://cdn.hacksp.org').replace(/\/$/, '');

export const cdn = (path: string) => `${CDN}/${path.replace(/^\//, '')}`;
