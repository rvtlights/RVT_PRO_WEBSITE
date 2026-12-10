/** Canonical origin used for SEO tags and structured data. */
export const SITE_ORIGIN = 'https://rvtlightspro.com';

/**
 * Deployment base path, without a trailing slash.
 *
 * Normally "" (the site lives at the domain root). When the build sets
 * SITE_BASE — e.g. the GitHub Pages project URL at
 * /RVT_PRO_WEBSITE/ before DNS cutover — Vite exposes it as BASE_URL and
 * every internal link and asset path has to carry that prefix.
 */
export const BASE_PATH = import.meta.env.BASE_URL.replace(/\/+$/, '');

/**
 * Prefix a root-relative path with the deployment base.
 *
 * Use for every internal href and for assets served out of public/
 * (Vite only rewrites asset URLs it can see at build time, not strings
 * like "/images/logo.png"). External URLs and bare hashes pass through.
 */
export function withBase(path: string): string {
  if (!path.startsWith('/')) return path;
  return `${BASE_PATH}${path}`;
}

/**
 * Form submissions.
 *
 * Posts to our own Cloudflare Pages Function (functions/api/submit.ts),
 * which emails the lead to the business and sends the customer an
 * acknowledgement via Resend, then redirects to /thank-you.
 *
 * This only works on Cloudflare Pages — `npm run dev` and `vite preview`
 * serve static files with no function runtime, so submitting locally
 * 405s. Use `npm run preview:cf` to exercise the real handler.
 */
export const FORM_ENDPOINT = '/api/submit';

export const CONTACT = {
  email: 'info@rvtlights.com',
  phone: '(240) 875-0448',
  phoneHref: 'tel:12408750448',
  areaServed: 'Central Maryland',
} as const;
