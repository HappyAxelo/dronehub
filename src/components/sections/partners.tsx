"use client";

import type { InferSelectModel } from "drizzle-orm";
import type { partners as partnersTable } from "@/db/schema";

type Partner = InferSelectModel<typeof partnersTable>;

export function Partners({ partners }: { partners: Partner[] }) {
  if (partners.length === 0) return null;

  // Duplicate the list for a seamless infinite marquee.
  const row = [...partners, ...partners];

  return (
    <section
      id="partners"
      className="border-y border-slate-200/60 bg-slate-50 py-20 dark:border-white/5 dark:bg-navy-deep"
    >
      <div className="container-x">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
          Trusted by leading institutions &amp; partners
        </p>
      </div>

      <div className="group relative mt-12 overflow-hidden">
        {/* edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-slate-50 to-transparent dark:from-navy-deep" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-slate-50 to-transparent dark:from-navy-deep" />

        <div className="flex w-max animate-[marquee_38s_linear_infinite] gap-4 group-hover:[animation-play-state:paused]">
          {row.map((p, i) => {
            const inner = (
              <div className="flex h-24 min-w-[220px] items-center justify-center gap-3 rounded-2xl border border-slate-200/70 bg-white px-8 transition-colors hover:border-deepblue-300 dark:border-white/10 dark:bg-white/[0.03]">
                {p.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={p.logo}
                    alt={p.name}
                    className="max-h-12 max-w-[150px] object-contain"
                  />
                ) : (
                  <span className="whitespace-nowrap text-center font-display text-lg font-bold text-slate-500 dark:text-slate-400">
                    {p.name}
                  </span>
                )}
              </div>
            );
            return p.url ? (
              <a
                key={`${p.id}-${i}`}
                href={p.url}
                target="_blank"
                rel="noreferrer"
                title={`Visit ${p.name}`}
                aria-label={`Visit ${p.name} website`}
                className="shrink-0"
              >
                {inner}
              </a>
            ) : (
              <div key={`${p.id}-${i}`} className="shrink-0" title={p.name}>
                {inner}
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
