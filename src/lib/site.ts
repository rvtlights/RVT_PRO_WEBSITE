/** Canonical origin used for SEO tags and structured data. */
export const SITE_ORIGIN = 'https://rvtlightspro.com';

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
