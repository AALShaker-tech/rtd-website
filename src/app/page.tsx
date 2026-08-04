import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPage } from "@/lib/content";
import { renderBlocks } from "@/components/blocks";

export function generateMetadata(): Metadata {
  const page = getPage("home");
  return { title: { absolute: page?.seo?.title ?? "RTD" }, description: page?.seo?.description };
}

export default function HomePage() {
  const page = getPage("home");
  if (!page) notFound();
  return <>{renderBlocks(page.blocks)}</>;
}
