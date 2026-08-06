# rtd.sa — رتد للنقل الفاخر

Arabic-first, fully-RTL marketing site for a luxury chauffeur-driven van rental
company in Riyadh. Dark, cinematic design with wave dividers. Replaces the
Durable-hosted site: all 204 blog posts and the full media library were
imported from it (see "Imported content" below).

## Stack

Next.js 15 (App Router) · TypeScript · Tailwind CSS · Framer Motion ·
MapLibre GL · IBM Plex Sans Arabic (self-hosted via next/font/local, so
builds never need to reach Google Fonts).

## Local setup

```bash
npm install
cp .env.example .env.local   # fill in values as needed
npm run dev                  # http://localhost:3000
```

`npm run build` / `npm run typecheck` / `npm run lint` must all pass.

## Environment variables (`.env.example`)

| Var | Purpose |
| --- | --- |
| `NEXT_PUBLIC_APP_URL` | Public origin — sitemap, robots, OG URLs |
| `RESEND_API_KEY` | Contact-form delivery via Resend (form 503s without it) |
| `CONTACT_TO_EMAIL` / `CONTACT_FROM_EMAIL` | Contact-form addressing |

## Where to edit things

| What | Where |
| --- | --- |
| Phone, WhatsApp, socials, email, map pin | `src/config/site.ts` |
| Nav, footer, cookie, CTA labels | `src/content/chrome.ts` |
| Home copy (hero, sections) | `src/content/home.ts` |
| **Pricing plans** (4 cards) | `src/content/pricing.ts` |
| Vehicle classes, features, galleries | `src/content/classes.ts` |
| **Trips** (9 entries on /trips) | `src/content/trips.ts` |
| About page blocks | `src/content/about.ts` |
| Colors / design tokens | `src/app/globals.css` + `tailwind.config.ts` |

Every string is stored as `{ ar, en }` (`src/content/locale.ts`) — the site
renders Arabic today; switching `locale` scaffolds the bilingual version.

## Pages

`/` (hero, fleet, pricing, corporate contact form, map) ·
`/executive` `/royal` `/classic` (shared class template) ·
`/trips` (light theme, filterable trip picker) · `/about` · `/privacy-policy` ·
`/blog` + `/blog/[slug]` (204 imported posts, Arabic)

Old Durable slugs (`/vvip`, `/new-page-2`, `/sim-vip`, `/new-page-2-2-2`,
`/new-page`) 301 to the new routes via `next.config.mjs`.

## Imported content

- `content/posts/` — 204 blog posts extracted from Durable (Getty stock
  references stripped; see `scripts/strip-getty.mjs`). Rendered by
  `src/app/blog/` via `src/lib/posts.ts`.
- `public/media/` — full media archive (~950 MB) downloaded from Durable
  before cancellation, with `manifest.json` mapping each file to its original
  page and role. Blog images serve from here; the hero/card/gallery slots in
  `public/images/` were filled from these originals.
- `content/raw/` — verbatim Durable page payloads (reference only).
- `scripts/extract-durable.mjs` etc. — the import pipeline, kept for the record.

## Images

All images in `public/images/` are generated placeholders — see
[public/images/README.md](public/images/README.md) for the slot list and
aspect ratios. Replace one with real photography via:

```bash
npm run image -- <slot> <photo>
```

Regenerate all placeholders: `node scripts/placeholders.mjs`
