import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPage, listPageSlugs } from "@/lib/content";
import { renderBlocks } from "@/components/blocks";

export function generateStaticParams() {
  return listPageSlugs().map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getPage(slug);
  if (!page) return {};
  return { title: { absolute: page.seo?.title ?? page.label }, description: page.seo?.description };
}

export default async function ContentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getPage(slug);
  if (!page) notFound();
  return <>{renderBlocks(page.blocks)}</>;
}
