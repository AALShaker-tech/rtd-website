import { AGENT_MARKDOWN } from "@/content/agent/markdown";

// Markdown for Agents: the middleware rewrites public pages here when the
// client sends `Accept: text/markdown` (browsers keep getting HTML). See
// https://developers.cloudflare.com/fundamentals/reference/markdown-for-agents/
export const dynamic = "force-dynamic";

/** Rough token estimate (~4 chars/token) for the x-markdown-tokens header. */
function estimateTokens(text: string): number {
  return Math.ceil(text.length / 4);
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug } = await params;
  const path = slug?.length ? `/${slug.join("/")}` : "/";
  const page = AGENT_MARKDOWN[path];
  if (!page) {
    return new Response("Not found\n", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  }
  return new Response(page.body, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "x-markdown-tokens": String(estimateTokens(page.body)),
      Vary: "Accept",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
