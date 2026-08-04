import type { Block } from "@/lib/content";
import { Section, SectionHeading, Buttons } from "./Section";
import { BlockImage } from "@/components/BlockImage";
import { ImageCarousel } from "./ImageCarousel";
import { ContactForm } from "./ContactForm";
import { MapBlock } from "./MapBlock";
import { PricingTable } from "./PricingTable";
import { ServiceList } from "./ServiceList";
import { Listings } from "./Listings";

/** Renders one Durable-style content block by its `type` field. */
function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "banner":
      return (
        <Section block={block} className={block.mergeWithHeader ? "-mt-24 pt-24" : undefined}>
          {block.headline && (
            <h1 className="max-w-3xl font-heading text-5xl leading-[1.11] md:text-7xl">{block.headline}</h1>
          )}
          {block.body && <p className="mt-5 max-w-xl text-lg opacity-90">{block.body}</p>}
          <Buttons block={block} />
        </Section>
      );

    case "plain-text":
    case "page-heading":
    case "about":
      return (
        <Section block={block}>
          <SectionHeading block={block} />
        </Section>
      );

    case "cta":
      return (
        <Section block={block}>
          <SectionHeading block={block} />
          <Buttons block={block} />
        </Section>
      );

    case "privacy-policy":
      return (
        <Section block={block}>
          <div
            className="prose-rtl max-w-3xl space-y-4 leading-relaxed [&_a]:underline"
            dangerouslySetInnerHTML={{ __html: block.body ?? "" }}
          />
        </Section>
      );

    case "image":
      return (
        <Section block={block}>
          <BlockImage
            src={block.src ?? ""}
            alt={block.alt ?? ""}
            sizes="(max-width: 1152px) 100vw, 1152px"
            className={block.imageFit === "contain" ? "w-full object-contain" : "w-full object-cover"}
          />
        </Section>
      );

    case "image-carousel":
      return (
        <Section block={block}>
          <ImageCarousel block={block} />
        </Section>
      );

    case "service-list":
      return <ServiceList block={block} />;

    case "pricing-table":
      return <PricingTable block={block} />;

    case "listings":
    case "real-estate-listings":
      return <Listings block={block} />;

    case "contact":
      return (
        <Section block={block} id="contact">
          <SectionHeading block={block} />
          <ContactForm fields={block.fields ?? []} submitLabel={block.submitLabel ?? "ارسل"} />
        </Section>
      );

    case "map":
      return <MapBlock block={block} />;

    default:
      return null;
  }
}

export function renderBlocks(blocks: Block[]) {
  return blocks.map((b, i) => <BlockView key={`${b.type}-${i}`} block={b} />);
}
