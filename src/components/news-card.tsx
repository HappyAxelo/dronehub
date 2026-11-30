import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import type { NewsPost } from "@/db/schema";

const categoryColors: Record<string, string> = {
  research: "#1E88E5",
  training: "#4ade80",
  events: "#a78bfa",
  partnerships: "#38bdf8",
  innovation: "#f59e0b",
  awards: "#f472b6",
  announcements: "#94a3b8",
};

function formatDate(d: Date | null) {
  if (!d) return "";
  return new Date(d).toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function NewsCard({ post, index = 0 }: { post: NewsPost; index?: number }) {
  const accent = categoryColors[post.category] ?? "#1E88E5";
  return (
    <Reveal index={index} as="article">
      <Link
        href={`/news/${post.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/70 bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-card dark:border-white/10 dark:bg-white/[0.03]"
      >
        {/* cover */}
        <div className="relative aspect-[16/10] overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-deepblue-700 via-deepblue-800 to-navy" />
          {post.coverImage && (
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url(${post.coverImage})` }}
            />
          )}
          <span
            className="absolute left-4 top-4 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-white backdrop-blur-sm"
            style={{ backgroundColor: `${accent}cc` }}
          >
            {post.category}
          </span>
        </div>

        {/* body */}
        <div className="flex flex-1 flex-col p-6">
          <time className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {formatDate(post.publishedAt)}
          </time>
          <h3 className="mt-2 font-display text-lg font-bold leading-snug text-navy transition-colors group-hover:text-deepblue-600 dark:text-white dark:group-hover:text-deepblue-300">
            {post.title}
          </h3>
          {post.excerpt && (
            <p className="mt-2 line-clamp-2 text-sm text-slate-500 dark:text-slate-400">
              {post.excerpt}
            </p>
          )}
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-deepblue-600 dark:text-deepblue-300">
            Read more
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}
