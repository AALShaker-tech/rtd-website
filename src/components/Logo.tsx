import Link from "next/link";
import Image from "next/image";
import { site } from "@/config/site";

/**
 * Brand logo. `on` picks the variant for the surface it sits on:
 * dark surfaces get white+mint, the mint footer gets all-white.
 */
export function Logo({ on = "dark" }: { on?: "dark" | "mint" }) {
  return (
    <Link href="/" aria-label={site.name} className="inline-flex">
      <Image
        src={on === "mint" ? "/images/logo-white.png" : "/images/logo-dark.png"}
        alt={site.name}
        width={430}
        height={160}
        priority
        className="h-10 w-auto lg:h-14"
      />
    </Link>
  );
}
