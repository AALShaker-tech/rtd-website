import Link from "next/link";
import type { Block } from "@/lib/content";
import { Section, SectionHeading } from "./Section";
import { BlockImage } from "@/components/BlockImage";

/**
 * Two shapes share this Durable block type: the homepage fleet cards
 * (items with image + href + cta) and the fleet pages' feature grids
 * (title-only items).
 */
export function ServiceList({ block }: { block: Block }) {
  const items = block.items ?? [];
  const isCards = items.some((it) => it.image || it.href);

  return (
    <Section block={block}>
      <SectionHeading block={block} />
      {isCards ? (
        <div className="mt-10 grid w-full gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it) => (
            <div key={it.title} className="flex flex-col overflow-hidden rounded-2xl bg-white/70 shadow-lg backdrop-blur">
              {it.image && <BlockImage src={it.image} alt={it.title} className="aspect-[4/3] w-full rounded-none object-cover" />}
              <div className="flex flex-1 flex-col p-6 text-ink">
                <h3 className="font-heading text-2xl">{it.title}</h3>
                {it.desc && <p className="mt-2 opacity-80">{it.desc}</p>}
                {it.href && (
                  <Link href={it.href} className="mt-auto pt-4 font-semibold text-ink underline underline-offset-4">
                    {it.cta ?? "تعرف عليها"}
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <ul className="mt-10 grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it) => (
            <li key={it.title} className="rounded-2xl border border-current/20 px-5 py-4 text-lg">
              {it.title}
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}
