import { conciergeUrl } from "@/lib/site";

/**
 * Agent-facing markdown renditions of the public pages, served when a client
 * asks for `Accept: text/markdown` (see src/middleware.ts). Mirrors the
 * content in content/pages/*.json; update both together.
 */

const PHONE = "920033899";

const bookingBlock = `## Booking & contact

- Unified phone number: ${PHONE}
- Door-to-door booking app: https://rtd-production-e284.up.railway.app/

## For agents

The concierge platform is the machine-readable, transactional surface:

- MCP server (Streamable HTTP, no auth): ${conciergeUrl("/api/mcp")}
- MCP Server Card: ${conciergeUrl("/.well-known/mcp/server-card.json")}
- API catalog (RFC 9727): ${conciergeUrl("/.well-known/api-catalog")}
- API docs: ${conciergeUrl("/docs/api")}
- Agent auth guide: ${conciergeUrl("/auth.md")}
`;

const pricingBlock = `## Pricing (fixed, SAR)

- Airport transfer (airport → central Riyadh): from 700 SAR
- Hourly service (any destination): 1000 SAR / 4 hours — most popular
- Full-day service: from 2500 SAR
- Riyadh → Qassim / Eastern Province (one way): from 3000 SAR

All services include water, Wi-Fi, screens, high privacy, and a coffee machine.
`;

const classesBlock = `## Vehicle classes (Mercedes-Maybach vans)

- **Classic (فئة كلاسك)** — /classic — 6 passengers, spacious seating, ambient lighting, wireless charging, curtains.
- **Executive (الفئة التنفيذية)** — /executive — 4 passengers, reclining seats, work tables & control screen, massage, heating/cooling.
- **Royal (فئة رويال)** — /royal — 5 passengers, the same executive amenities with an extra seat.
`;

const home = `# RTD — رتد للنقل الفاخر

RTD (rtd.sa) is a Saudi chauffeured luxury transportation company operating
Mercedes-Maybach vans in Riyadh and across Saudi Arabia. Arabic-first site.
Services: airport transfers, hourly hire, full-day hire, and intercity trips.

${classesBlock}
${pricingBlock}
${bookingBlock}`;

const about = `# About RTD — من نحن

RTD delivers luxury transport with a touch of excellence (النقل الفاخر بلمسة
من الامتياز): professional chauffeurs, an immaculate Mercedes-Maybach fleet,
and door-to-door hospitality in Riyadh and between Saudi cities.

${bookingBlock}`;

const classPage = (name: string, slug: string) => `# RTD ${name} class

See ${slug} for the amenity list and photo gallery.

${classesBlock}
${pricingBlock}
${bookingBlock}`;

const book = `# Choose your trip — اختار رحلتك

Pick a service and book directly in the booking app, or call ${PHONE}.

${pricingBlock}
${bookingBlock}`;

export const AGENT_MARKDOWN: Record<string, { title: string; body: string }> = {
  "/": { title: "RTD — رتد للنقل الفاخر", body: home },
  "/about": { title: "About RTD", body: about },
  "/executive": { title: "RTD Executive class", body: classPage("Executive", "/executive") },
  "/royal": { title: "RTD Royal class", body: classPage("Royal", "/royal") },
  "/classic": { title: "RTD Classic class", body: classPage("Classic", "/classic") },
  "/book": { title: "Choose your trip", body: book },
};
