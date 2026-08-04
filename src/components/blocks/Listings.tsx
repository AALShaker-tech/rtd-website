import type { Block } from "@/lib/content";
import { Section, SectionHeading } from "./Section";
import { BlockImage } from "@/components/BlockImage";

/** Durable's real-estate-listings block, repurposed on rtd.sa as the trip picker. */
export function Listings({ block }: { block: Block }) {
  return (
    <Section block={block}>
      <SectionHeading block={block} />
      <div className="mt-10 grid w-full gap-6 sm:grid-cols-2">
        {(block.items ?? []).map((it) => (
          <a
            key={it.title}
            href={it.href ?? "#contact"}
            className="group flex flex-col rounded-2xl bg-white/80 p-6 text-ink shadow-lg transition-transform hover:-translate-y-1"
          >
            {it.image && <BlockImage src={it.image} alt={it.title} className="mb-4 aspect-video w-full object-cover" />}
            <h3 className="font-heading text-2xl">{it.title}</h3>
            {it.price && <p className="mt-2 text-xl font-bold text-secondary">{it.price}</p>}
            {it.desc && <p className="mt-2 opacity-80">{it.desc}</p>}
            <span className="mt-4 font-semibold underline underline-offset-4 opacity-80 group-hover:opacity-100">
              {it.cta ?? "احجز الآن"}
            </span>
          </a>
        ))}
      </div>
    </Section>
  );
}
