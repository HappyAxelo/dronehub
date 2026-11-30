import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getNewsBySlug, getPublishedNews } from "@/lib/queries";
import { NewsCard } from "@/components/news-card";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getNewsBySlug(slug);
  if (!post) return { title: "Article not found" };
  return {
    title: post.title,
    description: post.excerpt ?? undefined,
  };
}

function formatDate(d: Date | null) {
  if (!d) return "";
  return new Date(d).toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getNewsBySlug(slug);
  if (!post) notFound();

  const others = (await getPublishedNews())
    .filter((p) => p.id !== post.id)
    .slice(0, 3);

  return (
    <article>
      {/* Hero */}
      <header className="relative overflow-hidden bg-navy-deep pt-40 pb-16">
        <div className="absolute inset-0 bg-gradient-to-br from-deepblue-800 via-deepblue-900 to-navy" />
        {post.coverImage && (
          <div
            className="absolute inset-0 bg-cover bg-center opacity-40"
            style={{ backgroundImage: `url(${post.coverImage})` }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/60 to-transparent" />

        <div className="container-x relative">
          <Link
            href="/news"
            className="mb-8 inline-flex items-center gap-2 text-sm text-slate-300 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> Back to newsroom
          </Link>
          <p className="eyebrow mb-4 text-deepblue-300">
            <span className="h-px w-6 bg-deepblue-400" />
            {post.category}
          </p>
          <h1 className="max-w-4xl font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl text-balance">
            {post.title}
          </h1>
          <time className="mt-6 block text-sm text-slate-500 dark:text-slate-400">
            {formatDate(post.publishedAt)}
          </time>
        </div>
      </header>

      {/* Body */}
      <div className="bg-white py-16 dark:bg-navy-deep md:py-20">
        <div className="container-x">
          <div className="mx-auto max-w-3xl">
            {post.excerpt && (
              <p className="mb-8 border-l-2 border-deepblue-500 pl-6 text-xl font-medium leading-relaxed text-navy dark:text-slate-200">
                {post.excerpt}
              </p>
            )}
            <div className="whitespace-pre-wrap text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              {post.body || "Full article content coming soon."}
            </div>
          </div>
        </div>
      </div>

      {/* More */}
      {others.length > 0 && (
        <section className="border-t border-slate-200/60 bg-slate-50 py-16 dark:border-white/5 dark:bg-navy md:py-20">
          <div className="container-x">
            <h2 className="mb-10 font-display text-2xl font-bold text-navy dark:text-white">
              More from the newsroom
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((p, i) => (
                <NewsCard key={p.id} post={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
