"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { technologies } from "@/content/technologies";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

export function FeaturedTech() {
  return (
    <section className="relative bg-white py-24 dark:bg-navy-deep md:py-32">
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Featured Technologies"
            title={
              <>
                The tools behind
                <br />
                <span className="text-gradient">breakthrough research.</span>
              </>
            }
          />
          <p className="max-w-sm text-sm text-slate-500 dark:text-slate-400">
            From enterprise multirotors to custom PX4 platforms and edge-AI
            perception — engineered for the field.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {technologies.map((tech, i) => (
            <motion.article
              key={tech.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: (i % 4) * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={cn(
                "group relative aspect-[4/5] overflow-hidden rounded-3xl",
                i === 0 && "sm:col-span-2 sm:aspect-[8/5] lg:col-span-2"
              )}
            >
              {/* Gradient base (always visible) */}
              <div
                className={cn(
                  "absolute inset-0 bg-gradient-to-br",
                  tech.gradient
                )}
              />
              {/* Optional real image over the gradient. The big first card
                  uses `contain` so the full aircraft is always visible. */}
              {tech.image && (
                <div
                  className={cn(
                    "absolute inset-0 bg-center transition-all duration-700 group-hover:scale-105",
                    i === 0
                      ? "bg-contain bg-no-repeat"
                      : "bg-cover opacity-70 mix-blend-luminosity group-hover:scale-110 group-hover:opacity-90"
                  )}
                  style={{ backgroundImage: `url(${tech.image})` }}
                />
              )}
              {/* Readability scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/20 to-transparent" />

              {/* Hover glow ring */}
              <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/10 transition-all duration-500 group-hover:ring-2 group-hover:ring-deepblue-400/60" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <span
                  className="mb-2 inline-flex w-fit items-center rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/90 backdrop-blur-sm"
                  style={{ backgroundColor: `${tech.accent}33` }}
                >
                  {tech.category}
                </span>
                <div className="flex items-end justify-between gap-3">
                  <h3 className="font-display text-xl font-bold leading-tight text-white sm:text-2xl">
                    {tech.title}
                  </h3>
                  <span className="flex h-10 w-10 shrink-0 translate-y-2 items-center justify-center rounded-full bg-white/10 text-white opacity-0 backdrop-blur-md transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
