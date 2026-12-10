# RVT Lights Pro — Website

Marketing site and free-quote funnel for RVT Lights Pro, a professional holiday
lighting installation business serving Central Maryland.

This is a static site: React + TypeScript + Vite + Tailwind, prerendered at
build time to plain HTML. There is no server, database, or backend to run in
production — the quote form on the homepage posts directly to
[formsubmit.co](https://formsubmit.co), which emails submissions straight to
the business inbox.

## Tech stack

- **React 19 + TypeScript** — UI
- **Vite** — dev server and build
- **Tailwind CSS + shadcn/ui** — styling and component primitives
- **React Router** (static data router) — routing, used only to drive
  prerendering; the shipped site is static HTML
- **react-helmet** — per-page `<title>`/meta/JSON-LD, baked in at build time

## Project structure

```text
src/
  pages/            Page content: index.tsx (home), faq.tsx, _404.tsx
  content/pages/     Editable copy as JSON (home.json, faq.json) — imported directly by the pages
  layouts/           RootLayout (header/footer wrapper), Website (structural container)
  layouts/parts/     Header.tsx, Footer.tsx — edit these directly to change site chrome
  components/ui/     shadcn/ui primitives
  entry-server.tsx   Shared render() used by the dev server (SSR) and by the prerender script
  main.tsx           Client entry point; hydrates the prerendered HTML
scripts/
  prerender.ts       Build-time static site generator (see "How the build works")
public/
  images/            logo.png, favicon.png, hero.png — replace these with real photos any time
  robots.txt, CNAME  Static files served as-is
```

## Running locally

Requires Node.js 22+.

```bash
npm install
npm run dev        # http://localhost:5173, live SSR (not prerendered)
```

## How the build works

```bash
npm run build
```

This runs three steps:

1. `vite build` — builds the client bundle to `dist/`.
2. `vite build --ssr src/entry-server.tsx` — builds a throwaway server-rendering
   bundle to `dist/.prerender/` (not shipped).
3. `scripts/prerender.ts` — calls `render()` from that bundle for every route
   (`/`, `/faq`, and a 404 page), writes real static HTML files into `dist/`,
   generates `dist/sitemap.xml`, and deletes `dist/.prerender/`.

The result is a plain folder of static files — `dist/index.html`,
`dist/faq/index.html`, `dist/404.html`, plus assets. Any static host works:

```bash
npm run preview    # serve dist/ locally to sanity-check the production build
```

## Forms and email

All three forms (homepage 2027 registration, `/quote`, `/contact`) POST to
`/api/submit`, a Cloudflare Pages Function in
[`functions/api/submit.ts`](functions/api/submit.ts). For each submission it:

1. emails the lead to the business — if this fails the visitor is sent to
   `/thank-you?error=1` telling them to phone instead, so a lead is never
   lost silently;
2. emails the customer a branded acknowledgement — best effort, a failure
   here is logged but never fails the submission;
3. redirects to `/thank-you`.

Mail is sent through [Resend](https://resend.com). The forms are plain
HTML POSTs, so they work with JavaScript disabled.

### Required setup

In the Cloudflare Pages project → **Settings → Environment variables**:

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | yes | Resend API key. Add as an **encrypted** variable. |
| `NOTIFY_TO` | no | Where leads are sent. Defaults to `info@rvtlights.com`. |
| `MAIL_FROM` | no | Sender. Defaults to `RVT Lights Pro <noreply@rvtlights.com>`. Must be on a domain verified in Resend. |

You must also **verify the sending domain in Resend** (add the DNS records
it gives you) before any mail will deliver.

### Testing forms locally

`npm run dev` and `npm run preview` serve static files only — there is no
function runtime, so submitting a form 405s. To exercise the real handler:

```bash
echo "RESEND_API_KEY=re_your_key" > .dev.vars   # gitignored
npm run preview:cf
```

### Changing the auto-reply wording

The acknowledgement copy lives in the `FORMS` map at the top of
`functions/api/submit.ts` — one entry per form type with its subject,
opening line, and "what happens next" steps.

## Deployment

Production is **Cloudflare Pages**, which (unlike GitHub Pages) can run the
form handler in `functions/`.

### Cloudflare Pages setup

1. In the Cloudflare dashboard → **Workers & Pages → Create → Pages →
   Connect to Git**, pick this repo.
2. Build settings:
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Node version: `22` (set `NODE_VERSION=22` if the default is older)
   - Leave `SITE_BASE` unset — Cloudflare serves from the domain root.
3. Add the environment variables from **Forms and email** above.
4. Add `rvtlightspro.com` under **Custom domains**, then point DNS at
   Cloudflare as instructed there.

Functions in `functions/` are picked up automatically; no extra config.

### GitHub Pages (interim preview only)

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) still
publishes a preview to `rvtlights.github.io/RVT_PRO_WEBSITE/` on every push
to `master`. **Forms do not work there** — GitHub Pages cannot run the
function, so submissions 404. Delete that workflow and `public/CNAME` once
Cloudflare Pages is live.

### Base path (important)

The site is built for the **domain root** by default. While it is served
from the GitHub Pages *project* URL
(`rvtlights.github.io/RVT_PRO_WEBSITE/`), every asset and internal link
needs that sub-path prefix, so the workflow builds with:

```bash
SITE_BASE=/RVT_PRO_WEBSITE/ npm run build
```

**After DNS is pointed at GitHub Pages**, delete the `SITE_BASE` env
block from [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)
so the site builds for `rvtlightspro.com` at the root. Leaving it set
would prefix every URL with `/RVT_PRO_WEBSITE/` on the real domain and
break the site.

### One-time setup (can't be done from git)

1. In the GitHub repo settings → **Pages**, set the source to **GitHub
   Actions**.
2. At your domain's DNS provider, point `rvtlightspro.com` at GitHub Pages:
   - Apex (`@`) → `A` records to `185.199.108.153`, `185.199.109.153`,
     `185.199.110.153`, `185.199.111.153`
   - `www` → `CNAME` to `<your-github-username>.github.io`
   - (`public/CNAME` already tells GitHub Pages to serve this domain.)

## Editing content

- **Page copy**: edit `src/content/pages/home.json` / `faq.json` — no code
  changes needed for text/headline changes.
- **Header/footer/nav**: edit `src/layouts/parts/Header.tsx` /
  `Footer.tsx` directly.
- **Photos**: replace `public/images/hero.png` and `public/images/logo.png`
  with real files of the same name (or update the `<img src>` in
  `src/pages/index.tsx` / `Header.tsx` / `Footer.tsx` if you rename them). The
  current images are a placeholder: `hero.png` is an AI-generated stand-in,
  and `logo.png` is the real RVT Lights Pro logo recovered from an earlier
  commit.
- **Quote form destination**: the form in `src/pages/index.tsx` posts to
  `https://formsubmit.co/noreply@rvtlights.com` — change the `action` URL to
  redirect submissions elsewhere.

## Scripts

- `npm run dev` — dev server with hot reload
- `npm run build` — production build (see above)
- `npm run preview` — serve the built `dist/` locally
- `npm run test` / `test:ui` / `test:coverage` — Vitest
- `npm run lint` / `lint:fix` — ESLint
- `npm run type-check` — `tsc --noEmit`
- `npm run format` — Prettier
