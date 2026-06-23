// Helpers for building links that respect Astro's configured `base`
// (this site is served from https://sharkweekshane.github.io/personal-site).
// Using these avoids hard-coded "/blog"-style links that break under a base path.

const BASE = import.meta.env.BASE_URL; // e.g. "/personal-site/"

/** Prefix an absolute-from-root path with the site base. `withBase('/blog')` -> `/personal-site/blog`. */
export function withBase(path = '/'): string {
	const base = BASE.endsWith('/') ? BASE.slice(0, -1) : BASE;
	const suffix = path.startsWith('/') ? path : `/${path}`;
	return `${base}${suffix}`;
}

/** A file in /public, base-prefixed. `asset('favicon.svg')` -> `/personal-site/favicon.svg`. */
export function asset(path: string): string {
	const base = BASE.endsWith('/') ? BASE : `${BASE}/`;
	return `${base}${path.replace(/^\//, '')}`;
}
