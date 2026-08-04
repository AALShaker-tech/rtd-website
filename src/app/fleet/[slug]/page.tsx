import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FLEET_CLASSES, getFleetClass } from "@/content/fleet";
import { FleetClassView } from "./FleetClassView";

export function generateStaticParams() {
  return FLEET_CLASSES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const cls = getFleetClass((await params).slug);
  if (!cls) return {};
  // Arabic-first site: the Arabic title/description are canonical for SEO.
  return { title: cls.seoTitle.ar, description: cls.seoDescription.ar };
}

export default async function FleetClassPage({ params }: { params: Promise<{ slug: string }> }) {
  const cls = getFleetClass((await params).slug);
  if (!cls) notFound();
  return <FleetClassView cls={cls} />;
}
