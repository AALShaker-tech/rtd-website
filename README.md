# rtd.sa — رتد للنقل الفاخر

Arabic-first, fully-RTL marketing site for a luxury chauffeur-driven van rental
company in Riyadh. Dark, cinematic design with wave dividers; all copy is
clearly-marked placeholder text awaiting the client's final content.

## Stack

Next.js 15 (App Router) · TypeScript · Tailwind CSS · Framer Motion ·
MapLibre GL · IBM Plex Sans Arabic (next/font).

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
`/trips` (light theme, filterable trip picker) · `/about` · `/privacy-policy`

## Images

All images in `public/images/` are generated placeholders — see
[public/images/README.md](public/images/README.md) for the slot list and
aspect ratios. Replace one with real photography via:

```bash
npm run image -- <slot> <photo>
```

Regenerate all placeholders: `node scripts/placeholders.mjs`
