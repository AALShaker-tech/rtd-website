import type { Metadata } from "next";
import { cookies } from "next/headers";
import { I18nProvider } from "@/i18n/I18nProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { isProduction } from "@/lib/app-env";
import { siteUrl } from "@/lib/site";
import type { Locale } from "@/i18n/dictionaries";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "RTD — Luxury Airport Concierge | كونسيرج المطارات الفاخر",
    template: "%s | RTD",
  },
  description:
    "RTD is a premium airport concierge and door-to-door transportation service in Saudi Arabia. From your home to the aircraft door and onward to your hotel — one seamless journey.",
  robots: isProduction ? undefined : { index: false, follow: false },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const stored = cookieStore.get("rtd_site_locale")?.value;
  const initialLocale: Locale = stored === "ar" ? "ar" : "en";
  const dir = initialLocale === "ar" ? "rtl" : "ltr";

  return (
    <html lang={initialLocale} dir={dir}>
      <body className="flex min-h-screen flex-col bg-charcoal-950 font-sans text-white antialiased">
        <I18nProvider initialLocale={initialLocale}>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </I18nProvider>
      </body>
    </html>
  );
}
