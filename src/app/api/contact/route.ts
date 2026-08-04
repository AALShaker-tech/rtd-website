import { NextResponse } from "next/server";

/**
 * Contact form handler (replaces Durable's reCAPTCHA-gated form). Sends via
 * Resend when RESEND_API_KEY is configured; otherwise logs and reports
 * failure so the UI can point the visitor at the phone number.
 */
export async function POST(req: Request) {
  let data: Record<string, string>;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid body" }, { status: 400 });
  }

  const name = (data.name || "").trim();
  const email = (data.email || "").trim();
  const message = (data.message || "").trim();
  if (!name || !email || !message) {
    return NextResponse.json({ ok: false, error: "missing required fields" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.warn("contact form received but RESEND_API_KEY / CONTACT_TO_EMAIL are not set", { name, email });
    return NextResponse.json({ ok: false, error: "mail not configured" }, { status: 503 });
  }

  const html = [
    `<p><b>الاسم:</b> ${escapeHtml(name)}</p>`,
    `<p><b>البريد الالكتروني:</b> ${escapeHtml(email)}</p>`,
    data.phone ? `<p><b>رقم الجوال:</b> ${escapeHtml(data.phone)}</p>` : "",
    data.company ? `<p><b>اسم الشركة:</b> ${escapeHtml(data.company)}</p>` : "",
    `<p><b>مضمون الرسالة:</b></p><p>${escapeHtml(message).replace(/\n/g, "<br/>")}</p>`,
  ].join("");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || "RTD Website <onboarding@resend.dev>",
      to: [to],
      reply_to: email,
      subject: `رسالة جديدة من موقع رتد — ${name}`,
      html,
    }),
  });

  if (!res.ok) {
    console.error("resend error", res.status, await res.text());
    return NextResponse.json({ ok: false, error: "send failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
