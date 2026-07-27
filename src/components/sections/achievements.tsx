"use client";

import { motion } from "framer-motion";
import { achievements } from "@/content/achievements";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

export function Achievements() {
  return (
    <section className="relative bg-white py-24 dark:bg-navy md:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Evidence-Based Achievements"
          title={
            <>
              Partnerships that
              <br />
              <span className="text-gradient">move a nation forward.</span>
            </>
          }
          description="Delivered with government and international partners — the numbers speak for themselves."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {achievements.map((a, i) => (
            <motion.article
              key={a.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                "group relative overflow-hidden rounded-3xl bg-gradient-to-br p-8 text-white shadow-card sm:p-10",
                a.gradient
              )}
            >
              {/* decorative glow */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-sky-glow/20 blur-3xl transition-transform duration-700 group-hover:scale-150" />
              <div className="noise absolute inset-0 opacity-[0.05]" />

              <div className="relative">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                  {a.partner}
                </p>

                <div className="mt-8 flex items-baseline gap-4">
                  <span className="font-display text-7xl font-extrabold leading-none tracking-tight sm:text-8xl">
                    {a.metric}
                  </span>
                  <span className="text-sm font-medium uppercase tracking-[0.15em] text-white/80">
                    {a.metricLabel}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-2xl font-bold">{a.title}</h3>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-white/80">
                  {a.summary}
                </p>

                <div className="mt-8 flex flex-wrap gap-2">
                  {a.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-medium text-white/90 backdrop-blur-sm"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
