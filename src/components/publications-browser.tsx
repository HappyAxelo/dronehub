"use client";

import { useMemo, useState } from "react";
import { Search, FileText, ExternalLink, Quote } from "lucide-react";

export interface PublicationEntry {
  id: string;
  title: string;
  authors: string | null;
  category: string | null;
  year: number | null;
  venue: string | null;
  doi: string | null;
  pdfUrl: string | null;
  citation: string | null;
}

export function PublicationsBrowser({ items }: { items: PublicationEntry[] }) {
  const [q, setQ] = useState("");
  const [year, setYear] = useState<string>("all");

  const years = useMemo(
    () =>
      [...new Set(items.map((i) => i.year).filter(Boolean))].sort(
        (a, b) => (b as number) - (a as number)
      ) as number[],
    [items]
  );

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return items.filter((i) => {
      const matchesYear = year === "all" || String(i.year) === year;
      const matchesTerm =
        !term ||
        [i.title, i.authors, i.venue, i.category]
          .filter(Boolean)
          .some((f) => f!.toLowerCase().includes(term));
      return matchesYear && matchesTerm;
    });
  }, [items, q, year]);

  return (
    <div>
      {/* controls */}
      <div className="mb-10 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500 dark:text-slate-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search title, author, venue…"
            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-navy placeholder:text-slate-500 focus:border-deepblue-400 focus:outline-none focus:ring-1 focus:ring-deepblue-400 dark:border-white/10 dark:bg-white/[0.04] dark:text-white"
          />
        </div>
        <select
          value={year}
          onChange={(e) => setYear(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-navy focus:border-deepblue-400 focus:outline-none dark:border-white/10 dark:bg-white/[0.04] dark:text-white"
        >
          <option value="all" className="dark:bg-navy-deep">All years</option>
          {years.map((y) => (
            <option key={y} value={y} className="dark:bg-navy-deep">
              {y}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <p className="py-16 text-center text-slate-500 dark:text-slate-400">
          No publications match your search.
        </p>
      ) : (
        <div className="space-y-4">
          {filtered.map((p) => (
            <article
              key={p.id}
              className="rounded-2xl border border-slate-200/70 bg-white p-6 transition-colors hover:border-deepblue-300 dark:border-white/10 dark:bg-white/[0.03]"
            >
              <div className="flex flex-wrap items-center gap-2">
                {p.year && (
                  <span className="rounded-full bg-deepblue-50 px-2.5 py-1 text-xs font-semibold text-deepblue-700 dark:bg-deepblue-500/10 dark:text-deepblue-300">
                    {p.year}
                  </span>
                )}
                {p.category && (
                  <span className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {p.category}
                  </span>
                )}
              </div>
              <h3 className="mt-3 font-display text-lg font-bold text-navy dark:text-white">
                {p.title}
              </h3>
              {p.authors && (
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{p.authors}</p>
              )}
              {p.venue && (
                <p className="mt-1 text-sm italic text-slate-500 dark:text-slate-400">
                  {p.venue}
                </p>
              )}
              <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
                {p.pdfUrl && (
                  <a
                    href={p.pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-deepblue-600 hover:underline dark:text-deepblue-300"
                  >
                    <FileText className="h-4 w-4" /> PDF
                  </a>
                )}
                {p.doi && (
                  <a
                    href={`https://doi.org/${p.doi}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-slate-500 hover:text-deepblue-500 dark:text-slate-400"
                  >
                    <ExternalLink className="h-4 w-4" /> DOI: {p.doi}
                  </a>
                )}
                {p.citation && (
                  <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400" title={p.citation}>
                    <Quote className="h-4 w-4" /> Cite
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
