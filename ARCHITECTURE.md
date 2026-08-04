# Architecture

Content-driven rebuild of the Durable site. Pages are JSON block lists in
`content/pages/*.json`; `renderBlocks()` (src/components/blocks/index.tsx)
dispatches each block by its `type` field, so a page component is a few lines.

## Content model

```
content/
  theme.json          design tokens, nav, header/footer CTAs, logo, booking URL
  pages/*.json        one file per page: { path, label, seo, blocks[] }
  posts/*.json        blog posts: { title, slug, publishedAt, image, seo, content }
  image-sizes.json    local media path -> {width, height}   (scripts/image-sizes.mjs)
  raw/                verbatim Durable payloads for reference (scripts/extract-durable.mjs)
  legal/              archived legacy privacy policy
public/media/         categorised downloaded assets + manifest.json
```

## Block types

| `type` | Component | Notes |
| --- | --- | --- |
| `banner` | index.tsx | hero; `mergeWithHeader` pulls it under the sticky header |
| `plain-text`, `page-heading`, `about` | index.tsx | tagline/headline/body via `SectionHeading` |
| `cta` | index.tsx | heading + buttons |
| `privacy-policy` | index.tsx | trusted HTML body |
| `image` | index.tsx | single image, `aspectRatio`/`imageFit` |
| `image-carousel` | ImageCarousel | `pictures[]` ∪ everything under `galleryPrefix` — downloaded gallery images appear without editing JSON |
| `service-list` | ServiceList | two shapes: fleet cards (image+href) or feature grid (title-only) |
| `pricing-table` | PricingTable | `plans[]` with `popular` highlight |
| `listings` / `real-estate-listings` | Listings | Durable's listings block, repurposed as the trip picker |
| `contact` | ContactForm (client) | posts to `/api/contact` (Resend) |
| `map` | MapBlock | keyless OSM embed + Google Maps link (Durable used Mapbox) |

Shared wrapper: `Section` (blocks/Section.tsx) implements Durable's block
props — `layers` (palette key + background image with opacity/position/blur),
`spacing.minHeight`, `align`, `verticalAlign`. Palettes (bg → text):
teal→ink, black→white, sand→ink, ink→white.

## Media pipeline

`BlockImage` looks dimensions up in `content/image-sizes.json` and checks the
file exists under `public/`; missing media renders an accessible placeholder,
so the site builds and deploys before/without the 943 MB asset pull. The
four scripts in `scripts/` (extract → download → rewrite → measure) are
documented in README.md and in each script header.

## Conventions

- Root layout is `lang="ar" dir="rtl"`; use logical CSS properties
  (`start`/`end`, `ps-*/pe-*`) rather than left/right.
- Fonts load via a `<link>` stylesheet, not `next/font`, so builds succeed in
  environments without egress to Google Fonts.
- Old Durable slugs 301 in `next.config.mjs`; keep them when adding routes.
- Markdown-for-Agents content in `src/content/agent/markdown.ts` must stay in
  sync with `content/pages/` and the middleware matcher.
