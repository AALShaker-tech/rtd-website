"use client";

import { useState } from "react";
import { home } from "@/content/home";
import { useI18n } from "@/i18n/I18nProvider";

type Status = "idle" | "sending" | "ok" | "error";

const c = home.contact;

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { t } = useI18n();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const errs: Record<string, string> = {};
    if (!data.name?.trim()) errs.name = t(c.name);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email || "")) errs.email = t(c.email);
    if (!/^[+\d][\d\s-]{7,}$/.test(data.mobile || "")) errs.mobile = t(c.mobile);
    if (!data.message?.trim()) errs.message = t(c.message);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("ok");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const invalid = (k: string) =>
    errors[k] ? "border-red-400/70 focus-visible:outline-red-400" : "";

  return (
    <form onSubmit={onSubmit} noValidate className="mx-auto max-w-3xl">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="sr-only">{t(c.name)}</label>
          <input id="cf-name" name="name" required placeholder={t(c.name)} className={`input-pill ${invalid("name")}`} aria-invalid={!!errors.name} />
        </div>
        <div>
          <label htmlFor="cf-email" className="sr-only">{t(c.email)}</label>
          <input id="cf-email" name="email" type="email" required placeholder={t(c.email)} className={`input-pill ${invalid("email")}`} aria-invalid={!!errors.email} dir="ltr" />
        </div>
        <div>
          <label htmlFor="cf-mobile" className="sr-only">{t(c.mobile)}</label>
          <input id="cf-mobile" name="mobile" type="tel" required placeholder={t(c.mobile)} className={`input-pill ${invalid("mobile")}`} aria-invalid={!!errors.mobile} dir="ltr" />
        </div>
        <div>
          <label htmlFor="cf-company" className="sr-only">{t(c.company)}</label>
          <input id="cf-company" name="company" placeholder={t(c.company)} className="input-pill" />
        </div>
      </div>

      {/* Honeypot — invisible to humans, irresistible to bots. */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="cf-website">Website</label>
        <input id="cf-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-4">
        <label htmlFor="cf-message" className="sr-only">{t(c.message)}</label>
        <textarea
          id="cf-message"
          name="message"
          required
          rows={5}
          placeholder={t(c.message)}
          className={`w-full rounded-3xl border border-white/10 bg-charcoal px-6 py-4 text-sm text-white placeholder:text-white/40 ${invalid("message")}`}
          aria-invalid={!!errors.message}
        />
      </div>

      <div className="mt-6 flex flex-col items-center gap-4">
        <button type="submit" disabled={status === "sending"} className="btn-pill min-w-48 disabled:opacity-50">
          {status === "sending" ? t(c.sending) : t(c.submit)}
        </button>
        <p aria-live="polite" className="min-h-5 text-sm">
          {status === "ok" && <span className="text-mint">{t(c.success)}</span>}
          {status === "error" && <span className="text-red-400">{t(c.error)}</span>}
        </p>
        <p className="text-xs text-white/50">{t(c.spamNote)}</p>
      </div>
    </form>
  );
}
