import { conciergeUrl } from "@/lib/site";

/**
 * Agent-facing markdown renditions of the public pages, served when a client
 * asks for `Accept: text/markdown` (see src/middleware.ts). The corporate site
 * is informational; all transactional capability lives on the concierge
 * platform, so every page points agents there.
 */

const bookingBlock = `## Booking

Booking is an interactive flow on the concierge platform:

- Build a journey: ${conciergeUrl("/journey")}
- Ready-made packages: ${conciergeUrl("/packages")}
- Track a request by reference number: ${conciergeUrl("/status")}

## For agents

The concierge platform is the machine-readable, transactional surface:

- MCP server (Streamable HTTP, no auth): ${conciergeUrl("/api/mcp")}
- MCP Server Card: ${conciergeUrl("/.well-known/mcp/server-card.json")}
- API catalog (RFC 9727): ${conciergeUrl("/.well-known/api-catalog")}
- API docs: ${conciergeUrl("/docs/api")}
- Agent auth guide: ${conciergeUrl("/auth.md")}
`;

const home = `# RTD — Luxury Airport Concierge

RTD is a premium, bilingual (Arabic/English) airport concierge and
door-to-door transportation company in Saudi Arabia. Clients compose a
complete travel journey — home pickup → in-airport assistance → arrival
meet & greet → hotel transfer → return trip — and receive a tailored offer
for every request. No fixed prices are published.

## Why RTD

- **Door-to-door, not point-to-point** — every stage of the journey handled by one accountable team; each service can be added or skipped.
- **A tailored offer, every time** — no fixed menus or hidden fees.
- **A fleet that matches the occasion** — luxury sedans, SUVs and vans, chauffeured.

${bookingBlock}`;

const about = `# About RTD

RTD was founded on a simple idea: air travel should feel effortless from your
front door, not just from the departure gate. We combine airport concierge
expertise with premium ground transportation so every stage of the trip is
handled by one accountable team.

We serve travellers across Saudi Arabia in Arabic and English, with a
philosophy of discretion, punctuality and genuine care — for families,
executives, and guests of the Kingdom alike.

${bookingBlock}`;

const services = `# RTD services

Every service can be added or skipped when building a journey — clients pay
only for what the trip needs.

- **Home pickup** — a chauffeured luxury vehicle collects you from your door, timed to your flight.
- **In-airport assistance** — meet & assist through check-in, baggage and security at departure.
- **Arrival meet & greet** — a dedicated agent welcomes you at your destination.
- **Hotel & city transfers** — seamless chauffeured transfer to your hotel or residence.
- **Return journey** — the same care in reverse, configured independently.

${bookingBlock}`;

const contact = `# Contact RTD

The fastest way to reach RTD is to submit a journey request — the team
responds to every request with a personal offer. WhatsApp contact details are
shared in the booking confirmation.

${bookingBlock}`;

export const AGENT_MARKDOWN: Record<string, { title: string; body: string }> = {
  "/": { title: "RTD — Luxury Airport Concierge", body: home },
  "/about": { title: "About RTD", body: about },
  "/services": { title: "RTD services", body: services },
  "/contact": { title: "Contact RTD", body: contact },
};
