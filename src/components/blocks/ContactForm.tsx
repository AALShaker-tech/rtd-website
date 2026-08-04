"use client";

import { useState } from "react";

interface Field {
  name: string;
  label: string;
  kind: string;
  required?: boolean;
}

export function ContactForm({ fields, submitLabel }: { fields: Field[]; submitLabel: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return <p className="mt-8 rounded-2xl bg-teal px-6 py-4 text-lg font-semibold text-ink">تم استلام رسالتك، بنكون في خدمتك في اقرب وقت ممكن.</p>;
  }

  return (
    <form onSubmit={onSubmit} className="mt-10 grid w-full max-w-2xl gap-5 text-start">
      {fields.map((f) =>
        f.kind === "textarea" ? (
          <label key={f.name} className="grid gap-2">
            <span className="font-semibold">{f.label}{f.required && " *"}</span>
            <textarea
              name={f.name}
              required={f.required}
              rows={5}
              className="rounded-2xl border border-ink/20 bg-white px-4 py-3 text-ink outline-none focus:border-ink"
            />
          </label>
        ) : (
          <label key={f.name} className="grid gap-2">
            <span className="font-semibold">{f.label}{f.required && " *"}</span>
            <input
              name={f.name}
              type={f.kind}
              required={f.required}
              dir={f.kind === "email" || f.kind === "tel" ? "ltr" : undefined}
              className="rounded-2xl border border-ink/20 bg-white px-4 py-3 text-ink outline-none focus:border-ink"
            />
          </label>
        ),
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-2 rounded-2xl bg-ink px-8 py-3 text-lg font-semibold text-white transition-transform hover:scale-[1.02] disabled:opacity-60"
      >
        {status === "sending" ? "جارٍ الإرسال…" : submitLabel}
      </button>
      {status === "error" && (
        <p className="text-secondary">
          تعذر الإرسال حالياً — تواصل معنا مباشرة على <a href="tel:920033899" className="font-bold underline" dir="ltr">920033899</a>
        </p>
      )}
    </form>
  );
}
