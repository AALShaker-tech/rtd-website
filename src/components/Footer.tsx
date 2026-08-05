import Link from "next/link";
import { nav, chrome } from "@/content/chrome";
import { getT } from "@/i18n/server";
import { site, telHref } from "@/config/site";
import { Logo } from "./Logo";
import { WaveDivider } from "./WaveDivider";

/** Solid mint footer, entered through a wave divider. */
export async function Footer() {
  const { t } = await getT();
  return (
    <footer>
      <WaveDivider variant="s-curve" fill="var(--accent-mint)" className="bg-night" />
      <div className="bg-mint text-charcoal">
        <div className="container-site flex flex-col gap-10 py-14 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <Logo on="mint" />
            <p className="mt-4 text-sm leading-relaxed opacity-80">{t(chrome.footerTagline)}</p>
          </div>

          <nav aria-label="روابط التذييل" className="flex flex-col gap-2">
            {nav.map((l) => (
              <Link key={l.href} href={l.href} className="text-sm font-medium hover:underline">
                {t(l.label)}
              </Link>
            ))}
            <Link href="/privacy-policy" className="text-sm font-medium hover:underline">
              {t(chrome.privacyLink)}
            </Link>
          </nav>

          <div className="flex flex-col items-start gap-4">
            <a href={telHref} className="btn-pill-dark" dir="ltr">
              {site.phoneDisplay}
            </a>
            {/* App Store badge — the app link lives on every page via the footer. */}
            <a
              href={site.appStore}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-xl bg-charcoal px-5 py-2.5 text-white transition hover:scale-[1.03]"
            >
              <svg viewBox="0 0 384 512" className="h-7 w-7 fill-current" aria-hidden="true">
                <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
              </svg>
              <span className="text-start leading-tight">
                <span className="block text-[11px] opacity-75">{t(chrome.appBadgeTop)}</span>
                <span className="block text-base font-semibold">{t(chrome.appBadgeBottom)}</span>
              </span>
            </a>
          </div>
        </div>
        <div className="container-site border-t border-charcoal/15 py-5 text-xs opacity-70">
          © {new Date().getFullYear()} {site.name} — {t(chrome.rights)}
        </div>
      </div>
    </footer>
  );
}
