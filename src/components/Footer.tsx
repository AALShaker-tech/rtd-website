import Link from "next/link";
import Image from "next/image";

interface NavItem {
  slug: string;
  label: string;
}

/** Split-right footer: brand on one side, nav + phone CTA on the other. */
export function Footer({
  nav,
  cta,
  logo,
}: {
  nav: NavItem[];
  cta: { label: string; href: string };
  logo: { src: string; available: boolean };
}) {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-14 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div>
          {logo.available ? (
            <Image src={logo.src} alt="RTD رتد للنقل الفاخر" width={160} height={80} className="h-14 w-auto" />
          ) : (
            <span className="font-heading text-3xl font-bold">RTD</span>
          )}
          <p className="mt-4 max-w-xs opacity-70">
            هنا تتجسد الرفاهية في التنقل — رتد للنقل الفاخر، الرياض، المملكة العربية السعودية.
          </p>
        </div>
        <div className="flex flex-col items-start gap-6 md:items-end">
          <nav className="flex flex-wrap gap-x-6 gap-y-2 md:justify-end" aria-label="روابط الموقع">
            {nav.map((item) => (
              <Link key={item.slug} href={item.slug} className="font-semibold opacity-80 hover:opacity-100">
                {item.label}
              </Link>
            ))}
          </nav>
          <a href={cta.href} className="rounded-full bg-teal px-6 py-3 font-bold text-ink transition-transform hover:scale-105">
            {cta.label}
          </a>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-sm opacity-60">© RTD — رتد للنقل الفاخر</div>
    </footer>
  );
}
