import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { NewsCard } from "@/components/news-card";
import { Reveal } from "@/components/ui/reveal";
import { getPublishedNews } from "@/lib/queries";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "News",
  description:
    "Research, training, partnerships and innovation from the Drone Knowledge & Skills Hub.",
};

const CATEGORIES = [
  "all",
  "research",
  "training",
  "events",
  "partnerships",
  "innovation",
  "awards",
  "announcements",
] as const;

function formatDate(d: Date | null) {
  if (!d) return "";
  return new Date(d).toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function NewsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category = "all" } = await searchParams;
  const all = await getPublishedNews();

  const filtered =
    category === "all" ? all : all.filter((p) => p.category === category);

  const featured = category === "all" ? all.find((p) => p.featured) ?? all[0] : null;
  const rest = featured ? filtered.filter((p) => p.id !== featured.id) : filtered;

  return (
    <>
      <PageHero
        eyebrow="Newsroom"
        title={
          <>
            Stories from the <span className="text-gradient">frontier</span> of
            drone research.
          </>
        }
        description="Breakthroughs, partnerships, training milestones and events — as they happen."
      />

      <section className="bg-white py-16 dark:bg-navy-deep md:py-24">
        <div className="container-x">
          {/* Category filter */}
          <div className="no-scrollbar mb-12 flex gap-2 overflow-x-auto pb-2">
            {CATEGORIES.map((c) => {
              const active = c === category;
              return (
                <Link
                  key={c}
                  href={c === "all" ? "/news" : `/news?category=${c}`}
                  className={cn(
                    "shrink-0 rounded-full px-4 py-2 text-sm font-medium capitalize transition-colors",
                    active
                      ? "bg-deepblue-600 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10"
                  )}
                >
                  {c}
                </Link>
              );
            })}
          </div>

          {all.length === 0 ? (
            <EmptyNews />
          ) : (
            <>
              {/* Featured */}
              {featured && (
                <Reveal>
                  <Link
                    href={`/news/${featured.slug}`}
                    className="group mb-12 grid overflow-hidden rounded-[2rem] border border-slate-200/70 bg-white transition-all hover:shadow-card dark:border-white/10 dark:bg-white/[0.03] lg:grid-cols-2"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto">
                      <div className="absolute inset-0 bg-gradient-to-br from-deepblue-700 via-deepblue-800 to-navy" />
                      {featured.coverImage && (
                        <div
                          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                          style={{ backgroundImage: `url(${featured.coverImage})` }}
                        />
                      )}
                    </div>
                    <div className="flex flex-col justify-center p-8 lg:p-12">
                      <span className="eyebrow mb-4">Featured · {featured.category}</span>
                      <h2 className="font-display text-2xl font-bold leading-tight text-navy transition-colors group-hover:text-deepblue-600 dark:text-white dark:group-hover:text-deepblue-300 sm:text-3xl">
                        {featured.title}
                      </h2>
                      {featured.excerpt && (
                        <p className="mt-4 text-slate-500 dark:text-slate-400">
                          {featured.excerpt}
                        </p>
                      )}
                      <div className="mt-6 flex items-center gap-3 text-sm">
                        <span className="font-semibold text-deepblue-600 dark:text-deepblue-300">
                          Read the story
                        </span>
                        <ArrowRight className="h-4 w-4 text-deepblue-600 transition-transform group-hover:translate-x-1 dark:text-deepblue-300" />
                        <span className="text-slate-500 dark:text-slate-400">
                          {formatDate(featured.publishedAt)}
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              )}

              {/* Grid */}
              {rest.length > 0 ? (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {rest.map((post, i) => (
                    <NewsCard key={post.id} post={post} index={i} />
                  ))}
                </div>
              ) : (
                !featured && <EmptyNews filtered />
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}

function EmptyNews({ filtered = false }: { filtered?: boolean }) {
  return (
    <div className="rounded-3xl border border-dashed border-slate-300 py-20 text-center dark:border-white/15">
      <p className="text-lg font-medium text-slate-600 dark:text-slate-300">
        {filtered ? "No articles in this category yet." : "No published articles yet."}
      </p>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
        Check back soon — or publish one from the admin console.
      </p>
    </div>
  );
}
