import { conciergeUrl } from "@/lib/site";
import { CONTACT } from "@/i18n/dictionaries";

/**
 * Agent-facing markdown renditions of the public pages, served when a client
 * asks for `Accept: text/markdown` (see src/middleware.ts). The corporate site
 * is informational; all transactional capability lives on the concierge
 * platform, so every page points agents there.
 */

const bookingBlock = `## Booking & contact

- Unified phone number: ${CONTACT.phone}
- Build a door-to-door journey: ${conciergeUrl("/journey")}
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

const classesBlock = `## Vehicle classes

- **Classic (فئة كلاسك)** — refined, comfortable sedans for everyday journeys and airport transfers.
- **Executive (الفئة التنفيذية)** — business-grade vehicles and chauffeurs for meetings, delegations and corporate travel.
- **Royal (فئة رويال)** — the most exclusive vehicles for VIP arrivals, weddings and state-level occasions.
`;

const home = `# RTD Premium Ride — رحلات فاخرة

RTD Premium Ride is a Saudi chauffeured luxury transportation company
(Arabic-first, English available). It offers three chauffeured vehicle
classes — Classic, Executive and Royal — and a door-to-door airport journey
service: home pickup → in-airport assistance → arrival meet & greet → hotel
transfer → return trip. Every request receives a tailored offer; no fixed
prices are published.

${classesBlock}
${bookingBlock}`;

const about = `# About RTD Premium Ride

RTD Premium Ride is a Saudi luxury transportation company built around one
belief: getting there should feel as good as arriving. Professional
chauffeurs, an immaculate fleet, and service in Arabic and English.

With the door-to-door service, that same standard extends to the entire
airport journey — from home, through the terminal, to the hotel and back.

${bookingBlock}`;

const fleet = `# RTD vehicle classes

Three chauffeured classes, one standard of care.

${classesBlock}
${bookingBlock}`;

const services = `# RTD door-to-door journeys

Compose a complete airport journey. Every service can be added or skipped —
clients pay only for what the trip needs.

- **Home pickup** — a chauffeured luxury vehicle collects you from your door, timed to your flight.
- **In-airport assistance** — meet & assist through check-in, baggage and security at departure.
- **Arrival meet & greet** — a dedicated agent welcomes you at your destination.
- **Hotel & city transfers** — seamless chauffeured transfer to your hotel or residence.
- **Return journey** — the same care in reverse, configured independently.

${bookingBlock}`;

const contact = `# Contact RTD Premium Ride

- Unified phone number: ${CONTACT.phone}
- WhatsApp: available via the number above and in booking confirmations
- Online: submit a journey request and receive a personal offer

${bookingBlock}`;

export const AGENT_MARKDOWN: Record<string, { title: string; body: string }> = {
  "/": { title: "RTD Premium Ride", body: home },
  "/about": { title: "About RTD Premium Ride", body: about },
  "/fleet": { title: "RTD vehicle classes", body: fleet },
  "/services": { title: "RTD door-to-door journeys", body: services },
  "/contact": { title: "Contact RTD Premium Ride", body: contact },
};
