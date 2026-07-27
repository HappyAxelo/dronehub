"use client";

import { partners } from "@/content/partners";

export function Partners() {
  // Duplicate the list for a seamless infinite marquee.
  const row = [...partners, ...partners];

  return (
    <section
      id="partners"
      className="border-y border-slate-200/60 bg-slate-50 py-20 dark:border-white/5 dark:bg-navy-deep"
    >
      <div className="container-x">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
          Trusted by leading institutions & partners
        </p>
      </div>

      <div className="group relative mt-12 overflow-hidden">
        {/* edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-slate-50 to-transparent dark:from-navy-deep" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-slate-50 to-transparent dark:from-navy-deep" />

        <div className="flex w-max animate-[marquee_38s_linear_infinite] gap-4 group-hover:[animation-play-state:paused]">
          {row.map((p, i) => (
            <div
              key={`${p.name}-${i}`}
              className="flex h-20 min-w-[200px] items-center justify-center rounded-2xl border border-slate-200/70 bg-white px-8 dark:border-white/10 dark:bg-white/[0.03]"
            >
              <span className="whitespace-nowrap font-display text-lg font-bold text-slate-500 transition-colors hover:text-deepblue-500 dark:text-slate-400">
                {p.name}
              </span>
            </div>
          ))}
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
