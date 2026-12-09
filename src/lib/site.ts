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
 * The Airo-hosted site posted to server-side endpoints (/api/contact,
 * /api/quote-page, /api/register-2027). Those live on GoDaddy's
 * infrastructure and disappear with the subscription, so forms now post
 * directly to FormSubmit, which emails each submission to the address
 * below. No server required.
 *
 * First submission to a new address triggers a one-time confirmation
 * email from FormSubmit that must be accepted before delivery starts.
 */
export const FORM_ENDPOINT = 'https://formsubmit.co/info@rvtlights.com';

export const CONTACT = {
  email: 'info@rvtlights.com',
  phone: '(240) 875-0448',
  phoneHref: 'tel:12408750448',
  areaServed: 'Central Maryland',
} as const;
