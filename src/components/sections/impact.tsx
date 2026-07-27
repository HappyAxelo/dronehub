"use client";

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { useEffect, useRef } from "react";
import { impactStats, type Stat } from "@/content/impact";
import { SectionHeading } from "@/components/ui/section-heading";

export function Impact() {
  return (
    <section
      id="impact"
      className="relative overflow-hidden bg-blue-navy py-24 text-white md:py-32"
    >
      {/* glow */}
      <div className="pointer-events-none absolute inset-0 bg-glow-radial opacity-70" />
      <div className="pointer-events-none absolute -left-40 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-deepblue-500/20 blur-[120px]" />

      <div className="container-x relative">
        <SectionHeading
          dark
          align="center"
          eyebrow="Measured Impact"
          title={
            <>
              Real missions. Real graduates.
              <br />
              <span className="text-gradient bg-gradient-to-r from-sky-glow to-white">
                Real impact across Africa.
              </span>
            </>
          }
        />

        <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3 lg:gap-x-12">
          {impactStats.map((stat, i) => (
            <Counter key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Counter({ stat, index }: { stat: Stat; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v).toLocaleString());

  useEffect(() => {
    if (!inView) return;
    const controls = animate(count, stat.value, {
      duration: 2,
      delay: index * 0.1,
      ease: [0.16, 1, 0.3, 1],
    });
    return controls.stop;
  }, [inView, count, stat.value, index]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className="text-center"
    >
      <div className="flex items-baseline justify-center font-display text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
        <motion.span>{rounded}</motion.span>
        <span className="text-gradient bg-gradient-to-b from-sky-glow to-deepblue-400">
          {stat.suffix}
        </span>
      </div>
      <p className="mt-3 text-sm font-medium uppercase tracking-[0.15em] text-slate-300">
        {stat.label}
      </p>
    </motion.div>
  );
}
