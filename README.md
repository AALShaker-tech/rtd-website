# RTD corporate website (rtd.sa)

Bilingual (Arabic/English) corporate site for RTD, the luxury airport concierge
and door-to-door transportation company. Replaces the previous Durable-hosted
site. The transactional booking platform lives separately at
concierge.rtd.sa ([AALShaker-tech/rtd](https://github.com/AALShaker-tech/rtd)).

## Stack

Next.js 15 (App Router) · React 19 · Tailwind CSS · TypeScript. No database.
Shares the concierge platform's design tokens (charcoal/gold/ivory) and i18n
pattern (client-side locale toggle with RTL support).

## Pages

`/` (home) · `/about` · `/services` · `/contact` — all bilingual, RTL-aware.
Booking CTAs link to the concierge platform (`NEXT_PUBLIC_CONCIERGE_URL`).

## Agent readiness (built in from day one)

- `/robots.txt` — RFC 9309 + AI-crawler rules + Content Signals
  (`search=yes, ai-input=yes, ai-train=no`); `Disallow: /` off-production.
- `/sitemap.xml` — canonical pages; empty off-production.
- Markdown for Agents — `Accept: text/markdown` on any public page returns a
  markdown rendition (`text/markdown` + `x-markdown-tokens`).
- Homepage `Link` headers (RFC 8288) point agents to the concierge platform's
  API catalog, OpenAPI description and docs.

DNS-level discovery (DNS-AID records, DNSSEC) is configured at the DNS host —
see `docs/AGENT_DISCOVERY.md` in the concierge repo.

## Development

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck && npm run lint
npm run build && npm run start
```

## Deployment (Railway)

1. Create a Railway service from this repo.
2. Set `NEXT_PUBLIC_APP_URL=https://rtd.sa`, `NEXT_PUBLIC_APP_ENV=production`,
   `NEXT_PUBLIC_CONCIERGE_URL=https://concierge.rtd.sa`.
3. Add the custom domain `rtd.sa` (and `www.rtd.sa`) in Railway → Networking,
   then point DNS at the target Railway shows (apex needs ALIAS/flattening —
   e.g. Cloudflare — or serve on `www` and redirect the apex).
