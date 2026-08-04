import { NextResponse, type NextRequest } from "next/server";

/** Public pages that have a markdown rendition for AI agents. Must stay in
 * sync with AGENT_MARKDOWN in src/content/agent/markdown.ts and the matcher
 * below. */
const MARKDOWN_PATHS = new Set([
  "/",
  "/about",
  "/fleet",
  "/fleet/classic",
  "/fleet/executive",
  "/fleet/royal",
  "/services",
  "/contact",
]);

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Markdown for Agents: when a client explicitly asks for text/markdown,
  // serve the markdown rendition. Browsers send text/html, never
  // text/markdown, so human traffic is untouched.
  if (MARKDOWN_PATHS.has(pathname) && (req.headers.get("accept") ?? "").includes("text/markdown")) {
    const url = req.nextUrl.clone();
    url.pathname = pathname === "/" ? "/agent-md" : `/agent-md${pathname}`;
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/about",
    "/fleet",
    "/fleet/classic",
    "/fleet/executive",
    "/fleet/royal",
    "/services",
    "/contact",
  ],
};
