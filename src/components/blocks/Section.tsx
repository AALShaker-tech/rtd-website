import clsx from "clsx";
import type { Block } from "@/lib/content";
import { mediaExists } from "@/lib/content";

const PALETTES = {
  teal: "bg-teal text-ink",
  black: "bg-black text-white",
  sand: "bg-sand text-ink",
  ink: "bg-ink text-white",
} as const;

/**
 * Shared wrapper implementing Durable's block layers: palette background,
 * optional background image with opacity/position, spacing, and alignment.
 */
export function Section({
  block,
  children,
  className,
  id,
}: {
  block: Block;
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const palette = block.layers?.palette ?? "sand";
  const bg = block.layers?.image;
  const hasBg = !!bg && mediaExists(bg.src);
  const align =
    block.align === "center" ? "text-center items-center" : block.align === "left" ? "text-left items-start" : "text-right items-end";
  const vAlign =
    block.verticalAlign === "bottom" ? "justify-end" : block.verticalAlign === "center" ? "justify-center" : "justify-start";

  return (
    <section
      id={id}
      className={clsx("relative overflow-hidden", PALETTES[palette], className)}
      style={{ minHeight: block.spacing?.minHeight }}
    >
      {hasBg && (
        <div
          aria-hidden
          className="absolute inset-0 bg-cover bg-no-repeat"
          style={{
            backgroundImage: `url('${bg.src}')`,
            backgroundPosition: `${bg.positionX ?? "50%"} ${bg.positionY ?? "50%"}`,
            opacity: bg.opacity ?? 1,
            filter: bg.blur ? `blur(${bg.blur}px)` : undefined,
          }}
        />
      )}
      <div
        className={clsx(
          "relative mx-auto flex min-h-[inherit] w-full max-w-6xl flex-col px-5 py-16 sm:px-8 md:py-24",
          align,
          vAlign,
        )}
      >
        {children}
      </div>
    </section>
  );
}

/** Tagline + headline pair used by most blocks. */
export function SectionHeading({ block }: { block: Block }) {
  const size =
    block.headingTextStyle === "xl"
      ? "text-5xl md:text-7xl"
      : block.headingTextStyle === "sm"
        ? "text-2xl md:text-3xl"
        : "text-3xl md:text-5xl";
  return (
    <>
      {block.tagline && <p className="mb-3 text-sm font-semibold tracking-wide opacity-70">{block.tagline}</p>}
      {block.headline && <h2 className={`font-heading leading-[1.11] ${size}`}>{block.headline}</h2>}
      {block.body && <p className="mt-4 max-w-2xl text-lg opacity-90">{block.body}</p>}
    </>
  );
}

export function Buttons({ block }: { block: Block }) {
  if (!block.buttons?.length) return null;
  return (
    <div className="mt-8 flex flex-wrap gap-4">
      {block.buttons.map((b) => (
        <a
          key={b.href + b.label}
          href={b.href}
          className={clsx(
            "inline-block rounded-2xl px-6 py-3 text-base font-semibold transition-transform hover:scale-105",
            b.variant === "ghost" ? "border border-current" : "bg-teal text-ink shadow-lg",
          )}
        >
          {b.label}
        </a>
      ))}
    </div>
  );
}
