import { NextRequest, NextResponse } from "next/server";
import { site } from "@/config/site";

export const runtime = "nodejs";

// ponytail: in-memory per-instance rate limit — fine for one Railway instance,
// move to Redis/Upstash if the site ever scales horizontally.
const hits = new Map<string, number[]>();
const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((ts) => now - ts < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const s = (k: string) => (typeof body[k] === "string" ? (body[k] as string).trim() : "");
  const name = s("name");
  const email = s("email");
  const mobile = s("mobile");
  const company = s("company");
  const message = s("message");

  // Honeypot filled → pretend success, drop silently.
  if (s("website")) return NextResponse.json({ ok: true });

  if (
    !name || name.length > 200 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !/^[+\d][\d\s-]{7,20}$/.test(mobile) ||
    !message || message.length > 5000
  ) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) return NextResponse.json({ ok: false }, { status: 429 });

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || site.email;
  const from = process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev";
  if (!key) {
    console.warn("contact: RESEND_API_KEY not set — submission dropped");
    return NextResponse.json({ ok: false }, { status: 503 });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `طلب تواصل جديد — ${name}`,
      text: `الاسم: ${name}\nالبريد: ${email}\nالجوال: ${mobile}\nالشركة: ${company || "-"}\n\n${message}`,
    }),
  });

  if (!res.ok) {
    console.error("contact: resend failed", res.status, await res.text());
    return NextResponse.json({ ok: false }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
