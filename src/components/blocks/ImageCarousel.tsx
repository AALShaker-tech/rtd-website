import type { Block } from "@/lib/content";
import { mediaByPrefix, mediaExists } from "@/lib/content";
import { BlockImage } from "@/components/BlockImage";
import { CarouselTrack } from "./CarouselTrack";

/**
 * Gallery carousel. Pictures come from the block's `pictures` array, unioned
 * with everything measured under `galleryPrefix` — so freshly downloaded
 * gallery images appear without editing content JSON.
 */
export function ImageCarousel({ block }: { block: Block }) {
  const explicit = (block.pictures ?? []).map((p) => ({ src: p.src, alt: p.alt ?? "" }));
  const discovered = block.galleryPrefix
    ? mediaByPrefix(block.galleryPrefix)
        .filter((src) => !explicit.some((p) => p.src === src))
        .map((src) => ({ src, alt: "" }))
    : [];
  const pictures = [...explicit, ...discovered].filter((p) => mediaExists(p.src));

  if (!pictures.length) {
    // graceful pre-download state
    return (
      <div className="grid w-full gap-4 sm:grid-cols-3">
        {(block.pictures ?? [{ alt: "معرض الصور" }]).slice(0, 3).map((p, i) => (
          <BlockImage key={i} src={"src" in p && p.src ? p.src : `pending-${i}`} alt={p.alt ?? "معرض الصور"} />
        ))}
      </div>
    );
  }

  return (
    <CarouselTrack>
      {pictures.map((p) => (
        <div key={p.src} className="w-[85%] flex-none snap-center sm:w-[45%] lg:w-[31%]">
          <BlockImage src={p.src} alt={p.alt || "من معرض صور رتد"} className="aspect-[4/3] w-full object-cover" />
        </div>
      ))}
    </CarouselTrack>
  );
}
