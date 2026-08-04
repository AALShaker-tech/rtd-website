import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPost, listPosts } from "@/lib/content";
import { BlockImage } from "@/components/BlockImage";

export function generateStaticParams() {
  return listPosts().map((post) => ({ slug: post.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return { title: post.seo?.title ?? post.title, description: post.seo?.description };
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <article className="bg-sand text-ink">
      <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
        <h1 className="font-heading text-3xl leading-snug md:text-5xl">{post.title}</h1>
        {post.publishedAt && (
          <p className="mt-3 text-sm opacity-60">{new Date(post.publishedAt).toLocaleDateString("ar-SA")}</p>
        )}
        {post.image && <BlockImage src={post.image} alt={post.title} className="mt-8 w-full" priority />}
        <div className="prose-rtl mt-8 leading-relaxed" dangerouslySetInnerHTML={{ __html: post.content }} />
      </div>
    </article>
  );
}
