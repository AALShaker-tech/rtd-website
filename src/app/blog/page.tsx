import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { listPosts, postDate } from "@/lib/posts";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "المدونة",
  description: "مقالات رتد للنقل الفاخر عن التنقل الراقي في الرياض والمملكة.",
};

export default function BlogIndex() {
  const posts = listPosts();

  return (
    <section className="bg-night py-20 sm:py-28">
      <div className="container-site">
        <Reveal className="text-center">
          <span className="eyebrow">مقالاتنا</span>
          <h1 className="h-display mt-4 text-3xl sm:text-5xl">المدونة</h1>
        </Reveal>
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <Reveal key={post.slug} delay={Math.min(i, 5) * 0.06}>
              <Link
                href={`/blog/${post.slug}`}
                className="group block overflow-hidden rounded-3xl bg-charcoal ring-1 ring-white/10 transition-transform duration-300 hover:-translate-y-1"
              >
                {post.image && (
                  <div className="relative aspect-video">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="p-6">
                  <h2 className="text-lg font-bold leading-snug group-hover:text-mint">{post.title}</h2>
                  {post.publishedAt && <p className="mt-3 text-xs text-white/50">{postDate(post)}</p>}
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
