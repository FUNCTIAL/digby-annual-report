const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/**
 * Prefixes a `public/` asset path with Astro's configured `base` URL
 * (e.g., `/digby-annual-report/executives.png`).
 */
export function withBase(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${BASE}${normalized}`;
}
