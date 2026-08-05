import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { CookieNotice } from "@/components/CookieNotice";
import { I18nProvider } from "@/i18n/I18nProvider";
import { getT } from "@/i18n/server";
import { dirOf } from "@/content/locale";
import { site } from "@/config/site";
import { arabicFont } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — تنقّل فاخر بسائق خاص`,
    template: `%s | ${site.name}`,
  },
  description:
    "رتد للنقل الفاخر — سيارات مرسيدس مايباخ بسائقين محترفين: توصيل المطار، حجز بالساعة، ورحلات بين المدن.",
  openGraph: {
    type: "website",
    locale: "ar_SA",
    siteName: site.name,
    images: [{ url: "/images/og-cover.webp", width: 1200, height: 630 }],
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { locale } = await getT();

  return (
    <html lang={locale} dir={dirOf(locale)} className={arabicFont.variable} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        <I18nProvider initialLocale={locale}>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppFab />
          <CookieNotice />
        </I18nProvider>
      </body>
    </html>
  );
}
