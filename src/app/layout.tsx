import type { Metadata } from "next";
import { cookies } from "next/headers";
import { I18nProvider } from "@/i18n/I18nProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { isProduction } from "@/lib/app-env";
import { siteUrl } from "@/lib/site";
import type { Locale } from "@/i18n/dictionaries";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "RTD Premium Ride — رحلات فاخرة | Luxury Chauffeured Transportation",
    template: "%s | RTD Premium Ride",
  },
  description:
    "RTD Premium Ride is a chauffeured luxury transportation service in Saudi Arabia — Classic, Executive and Royal classes, and complete door-to-door airport journeys.",
  robots: isProduction ? undefined : { index: false, follow: false },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const stored = cookieStore.get("rtd_site_locale")?.value;
  // Arabic-first: the brand's primary audience reads Arabic; English is the toggle.
  const initialLocale: Locale = stored === "en" ? "en" : "ar";
  const dir = initialLocale === "ar" ? "rtl" : "ltr";

  return (
    <html lang={initialLocale} dir={dir}>
      <body className="flex min-h-screen flex-col bg-charcoal-950 font-sans text-white antialiased">
        <I18nProvider initialLocale={initialLocale}>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppButton />
        </I18nProvider>
      </body>
    </html>
  );
}
