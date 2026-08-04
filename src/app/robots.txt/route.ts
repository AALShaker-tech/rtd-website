import { isProduction } from "@/lib/app-env";
import { absoluteUrl } from "@/lib/site";

// robots.txt (RFC 9309) with AI-crawler rules and Content Signals
// (https://contentsignals.org/). Same policy as the concierge platform: AI
// assistants are welcome to read and cite the site, training crawlers are not.
export const dynamic = "force-dynamic";

const TRAINING_CRAWLERS = [
  "GPTBot",
  "ClaudeBot",
  "Claude-Web",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "meta-externalagent",
  "Bytespider",
];

const ASSISTANT_CRAWLERS = ["OAI-SearchBot", "ChatGPT-User", "Claude-User", "Claude-SearchBot", "PerplexityBot"];

function group(agents: string[], rules: string[]): string {
  return [...agents.map((a) => `User-agent: ${a}`), ...rules].join("\n");
}

export async function GET() {
  const body = isProduction
    ? [
        "# RTD — corporate site (https://www.rfc-editor.org/rfc/rfc9309)",
        "",
        "# Content Signals (https://contentsignals.org/): usable for search and",
        "# as live AI-assistant input, not for model training.",
        group(["*"], ["Content-Signal: search=yes, ai-input=yes, ai-train=no", "Allow: /"]),
        "",
        "# AI search & assistant agents — explicitly welcome.",
        group(ASSISTANT_CRAWLERS, ["Allow: /"]),
        "",
        "# AI training crawlers — opted out (matches ai-train=no above).",
        group(TRAINING_CRAWLERS, ["Disallow: /"]),
        "",
        `Sitemap: ${absoluteUrl("/sitemap.xml")}`,
        "",
      ].join("\n")
    : ["# Non-production deployment — not for crawling or indexing.", group(["*"], ["Disallow: /"]), ""].join("\n");

  return new Response(body, {
    status: 200,
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
