import type { Block } from "@/lib/content";
import { Section, SectionHeading } from "./Section";

/**
 * Location block. Durable used Mapbox; this renders a keyless OpenStreetMap
 * embed plus a Google Maps link. Swap for Mapbox GL if a token is added.
 */
export function MapBlock({ block }: { block: Block }) {
  const lat = block.lat ?? 24.7135517;
  const lng = block.lng ?? 46.6752957;
  const d = 0.02;
  const bbox = `${lng - d},${lat - d},${lng + d},${lat + d}`;

  return (
    <Section block={block}>
      <SectionHeading block={block} />
      {block.address && <p className="mt-2 text-lg opacity-80">{block.address}</p>}
      <div className="mt-8 w-full overflow-hidden rounded-2xl">
        <iframe
          title={block.headline ?? "موقعنا"}
          src={`https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lng}`}
          className="h-[420px] w-full border-0"
          loading="lazy"
        />
      </div>
      <a
        href={`https://www.google.com/maps?q=${lat},${lng}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 font-semibold underline underline-offset-4"
      >
        افتح في خرائط قوقل
      </a>
    </Section>
  );
}
