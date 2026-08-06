import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, listPosts, postDate } from "@/lib/posts";

export function generateStaticParams() {
  return listPosts().map((post) => ({ slug: post.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.seo?.title ?? post.title,
    description: post.seo?.description,
    openGraph: post.image ? { images: [{ url: post.image }] } : undefined,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <article className="bg-night py-20 sm:py-28">
      <div className="container-site max-w-3xl">
        <Link href="/blog" className="text-sm text-mint hover:underline">
          → المدونة
        </Link>
        <h1 className="h-display mt-6 text-3xl leading-tight sm:text-4xl">{post.title}</h1>
        {post.publishedAt && <p className="mt-4 text-sm text-white/50">{postDate(post)}</p>}
        {post.image && (
          <div className="relative mt-10 aspect-video overflow-hidden rounded-3xl">
            <Image src={post.image} alt={post.title} fill priority sizes="(max-width: 768px) 100vw, 768px" className="object-cover" />
          </div>
        )}
        <div className="post-body mt-10" dangerouslySetInnerHTML={{ __html: post.content }} />
      </div>
    </article>
  );
}
