import type { Metadata } from "next";
import Link from "next/link";
import { listPosts } from "@/lib/content";
import { BlockImage } from "@/components/BlockImage";

export const metadata: Metadata = {
  title: "المدونة",
  description: "مقالات رتد للنقل الفاخر عن التنقل الراقي في السعودية.",
};

export default function BlogIndex() {
  const posts = listPosts();

  return (
    <div className="bg-sand text-ink">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <h1 className="font-heading text-4xl md:text-6xl">المدونة</h1>
        {posts.length === 0 ? (
          <p className="mt-8 text-lg opacity-70">
            سيتم نشر المقالات قريباً. (Run <code dir="ltr">node scripts/extract-durable.mjs</code> to import the 204 posts
            from the live site.)
          </p>
        ) : (
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group overflow-hidden rounded-2xl bg-white shadow-lg transition-transform hover:-translate-y-1"
              >
                {post.image && <BlockImage src={post.image} alt={post.title} className="aspect-video w-full rounded-none object-cover" />}
                <div className="p-5">
                  <h2 className="font-heading text-xl leading-snug group-hover:underline">{post.title}</h2>
                  {post.publishedAt && (
                    <p className="mt-2 text-sm opacity-60">{new Date(post.publishedAt).toLocaleDateString("ar-SA")}</p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
