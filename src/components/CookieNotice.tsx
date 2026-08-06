"use client";

import { useEffect, useState } from "react";
import { chrome } from "@/content/chrome";
import { useI18n } from "@/i18n/I18nProvider";

const KEY = "rtd-cookie-ok";

/** Small cream card, bottom-centre; dismissal persists in localStorage. */
export function CookieNotice() {
  const [show, setShow] = useState(false);
  const { t } = useI18n();

  useEffect(() => {
    if (!localStorage.getItem(KEY)) setShow(true);
  }, []);

  if (!show) return null;

  return (
    <div
      role="region"
      aria-label="إشعار ملفات تعريف الارتباط"
      className="fixed bottom-5 left-1/2 z-50 flex w-[calc(100%-2.5rem)] max-w-md -translate-x-1/2 items-center gap-4 rounded-2xl bg-cream px-5 py-4 text-charcoal shadow-xl"
    >
      <p className="flex-1 text-xs leading-relaxed">{t(chrome.cookieText)}</p>
      <button
        type="button"
        onClick={() => {
          localStorage.setItem(KEY, "1");
          setShow(false);
        }}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-charcoal text-xs font-semibold transition hover:bg-charcoal hover:text-cream"
      >
        {t(chrome.cookieConfirm)}
      </button>
    </div>
  );
}
