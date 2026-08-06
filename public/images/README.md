# صور الموقع — Image slots

All images here are **generated placeholders**. Replace each with real
photography using `npm run image -- <slot> <photo>` (resizes + converts to
WebP automatically), or drop in a correctly-sized WebP with the same name.

| Slot | Size (px) | Ratio | Used on |
| --- | --- | --- | --- |
| `hero-home` | 2560×1440 | 16:9 | Home hero (full viewport) |
| `hero-executive` / `hero-royal` / `hero-classic` | 2560×1200 | 32:15 | Class page hero |
| `card-executive` / `card-royal` / `card-classic` | 1200×1500 | 4:5 | Home fleet cards |
| `trip-<type>-<class>` (types: airport, fullday, intercity) | 1600×1000 | 16:10 | /trips cards — one per product |
| `gallery-<class>-1…6` | 1600×1000 | 16:10 | Class page carousel (6 per class) |
| `og-cover` | 1200×630 | 1.91:1 | Social sharing (OG) |

Photography direction: dark, cinematic, understated — night exteriors and
warm interior detail shots work best against the black background.

Regenerate all placeholders: `node scripts/placeholders.mjs`
