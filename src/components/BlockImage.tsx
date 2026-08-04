import Image from "next/image";
import clsx from "clsx";
import { imageSize, mediaExists } from "@/lib/content";

/**
 * next/image with dimensions looked up from content/image-sizes.json.
 * Until scripts/download-media.mjs + image-sizes.mjs have populated the
 * media tree, unknown images render as a quiet placeholder instead of 404s.
 */
export function BlockImage({
  src,
  alt,
  priority,
  className,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
  sizes?: string;
}) {
  const d = imageSize(src);
  if (!d || !mediaExists(src)) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={clsx("flex aspect-video items-center justify-center rounded-2xl bg-ink/10 text-xs opacity-50", className)}
      >
        {alt}
      </div>
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      width={d.width}
      height={d.height}
      priority={priority}
      sizes={sizes}
      className={clsx("rounded-2xl", className)}
    />
  );
}
