# RTD corporate website (rtd.sa)

Arabic-first (RTL) corporate site for RTD — رتد للنقل الفاخر, the Mercedes-Maybach
chauffeur service in Riyadh. Rebuilt from the Durable-hosted site as a
content-driven Next.js app; every page renders from JSON in `content/`, so the
Durable content model survives without the lock-in. The transactional booking
app lives separately on Railway (`NEXT_PUBLIC_CONCIERGE_URL` / the booking URL
in `content/theme.json`).

## Stack

Next.js 15 (App Router) · React 19 · Tailwind CSS · TypeScript. No database.
See [ARCHITECTURE.md](./ARCHITECTURE.md) for the block system.

## Routes

| Route | Old Durable slug | Page |
| --- | --- | --- |
| `/` | `/` | الصفحة الرئيسة — hero, fleet, pricing, contact, map |
| `/executive` | `/vvip` | الفئة التنفيذية |
| `/royal` | `/new-page-2` | فئة رويال |
| `/classic` | `/sim-vip` | فئة كلاسك |
| `/book` | `/new-page-2-2-2` | اختار رحلتك |
| `/about` | `/new-page` | من نحن |
| `/privacy-policy` | `/privacy-policy` | placeholder — see below |
| `/blog`, `/blog/[slug]` | same | 204 posts, populated by extraction |

301 redirects from every old slug are configured in `next.config.mjs`.

## Importing the remaining content from Durable

The core pages are already in `content/pages/`. The blog (204 posts) and all
media (~510 files, ~943 MB) must be pulled from the live site **before the
Durable subscription is cancelled** — the CDN URLs die with the account. From
a machine with normal internet access:

```bash
node scripts/extract-durable.mjs           # 204 posts -> content/posts/, raw pages -> content/raw/
node scripts/download-media.mjs --core-only  # brand/home/fleet/blog covers (~226 MB)
node scripts/download-media.mjs            # (optional) everything incl. inline blog images (~943 MB)
node scripts/rewrite-images.mjs --dry      # verify the URL -> /media/ rewrite map
node scripts/rewrite-images.mjs            # apply it to content/
npm i -D image-size && node scripts/image-sizes.mjs  # dimensions for next/image
```

Until the media exists locally, components render quiet placeholders instead
of broken images. Compress before committing the full set, e.g.:
`npx @squoosh/cli --webp '{"quality":80}' -d public/media public/media/**/*.{jpg,png}`.

### Known content issues carried over from the audit

- **Privacy policy**: the live 2018 text describes a marketplace *mobile app*,
  not this chauffeur service, and predates Saudi PDPL. The site ships a
  placeholder; the extraction script archives the original at
  `content/legal/legacy-privacy-2018.html`. Have a PDPL-compliant policy
  drafted before launch.
- **Licensing**: two blog images are unlicensed Getty comps and the favicon is
  a free-tier Noun Project icon — buy licences or replace before launch.
- **About page** body copy in `content/pages/about.json` is provisional; swap
  in the verbatim text from `content/raw/pages/new-page.json` after extraction.
- Classic/Royal shared the same hero photo on the old site; galleries need
  Arabic alt text (all alts were null in Durable).

## Development

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm run lint && npm run typecheck
```

Environment variables: see `.env.example` (site URL, environment, concierge
URL, and Resend keys for the contact form).

## Agent readiness

- `robots.txt` with Content-Signal (search=yes, ai-input=yes, ai-train=no)
- `sitemap.xml` including blog posts
- Markdown-for-Agents: request any core page with `Accept: text/markdown`
- `Link` headers on `/` pointing at the concierge API catalog
