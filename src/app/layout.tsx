import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { isProduction } from "@/lib/app-env";
import { siteUrl } from "@/lib/site";
import { theme, mediaExists } from "@/lib/content";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "RTD | رتد للنقل الفاخر — هنا تتجسد الرفاهية في التنقل",
    template: "%s | RTD رتد للنقل الفاخر",
  },
  description:
    "رتد للنقل الفاخر — خدمات نقل فاخرة بسيارات مرسيدس مايباخ في الرياض والمملكة العربية السعودية. نقل من المطار، حجز بالساعة، وخدمة كامل اليوم.",
  icons: mediaExists(theme.favicon) ? { icon: theme.favicon } : undefined,
  robots: isProduction ? undefined : { index: false, follow: false },
};

const GOOGLE_FONTS =
  "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500&family=Open+Sans:wght@400;600;700&family=Noto+Sans+Arabic:wght@400;600;700&family=Noto+Kufi+Arabic:wght@400;500&display=swap";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const headerNav = theme.nav.filter((n) => n.showOnHeader).map(({ slug, label }) => ({ slug, label }));
  const footerNav = theme.nav.filter((n) => n.showOnFooter).map(({ slug, label }) => ({ slug, label }));
  const logo = { src: theme.logo.src, available: mediaExists(theme.logo.src) };

  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* <link> instead of next/font: build environments without egress can't
            fetch Google Fonts at compile time; the visitor's browser can. */}
        <link rel="stylesheet" href={GOOGLE_FONTS} />
      </head>
      <body className="flex min-h-screen flex-col">
        <Header nav={headerNav} cta={theme.header.cta} logo={logo} />
        <main className="flex-1">{children}</main>
        <Footer nav={footerNav} cta={theme.footer.cta} logo={logo} />
      </body>
    </html>
  );
}
