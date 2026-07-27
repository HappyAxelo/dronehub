"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, ChevronDown, Play } from "lucide-react";

export function Hero({
  eyebrow,
  line1,
  line2,
  line3,
  subtitle,
  ctaPrimary,
  ctaPrimaryHref,
  ctaSecondary,
  ctaSecondaryHref,
}: {
  eyebrow: string;
  line1: string;
  line2: string;
  line3: string;
  subtitle: string;
  ctaPrimary: string;
  ctaPrimaryHref: string;
  ctaSecondary: string;
  ctaSecondaryHref: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-screen items-center overflow-hidden bg-navy-deep"
    >
      {/* ── Cinematic background (drop-in <video> replaces this in the admin phase) ── */}
      <motion.div style={{ scale }} className="absolute inset-0">
        <CinematicBackground />
      </motion.div>

      {/* Gradient scrims for legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/40 via-navy-deep/30 to-navy-deep" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/80 via-transparent to-transparent" />

      {/* ── Copy ── */}
      <motion.div
        style={{ y, opacity }}
        className="container-x relative z-10 pt-24"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="eyebrow mb-6 text-deepblue-300"
        >
          <span className="h-px w-8 bg-deepblue-400" />
          {eyebrow}
        </motion.p>

        <h1 className="max-w-4xl font-display text-5xl font-extrabold leading-[0.98] tracking-tight text-white sm:text-7xl lg:text-8xl">
          {[line1, line2, line3].map((line, i) => (
            <motion.span
              key={line}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                delay: 0.15 + i * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="block"
            >
              {i === 2 ? <span className="text-gradient">{line}</span> : line}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-8 max-w-xl text-lg text-slate-300"
        >
          {subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Link href={ctaPrimaryHref} className="btn-primary group">
            {ctaPrimary}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link href={ctaSecondaryHref} className="btn-ghost group">
            <Play className="h-4 w-4" />
            {ctaSecondary}
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        style={{ opacity }}
        className="absolute inset-x-0 bottom-8 z-10 flex justify-center"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-white/50"
        >
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <ChevronDown className="h-4 w-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}

/** Pure CSS/SVG cinematic scene — a drone drifting over a glowing horizon grid. */
function CinematicBackground() {
  return (
    <div className="absolute inset-0">
      {/* Base gradient sky */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-10%,#0a5cc4_0%,#002c6b_38%,#02040c_78%)]" />

      {/* Aurora glow blobs */}
      <div className="absolute left-1/2 top-[-10%] h-[60vh] w-[60vw] -translate-x-1/2 rounded-full bg-deepblue-500/25 blur-[120px] animate-pulse-glow" />
      <div className="absolute right-[10%] top-[30%] h-[30vh] w-[30vw] rounded-full bg-sky-glow/20 blur-[100px] animate-pulse-glow" />

      {/* Perspective grid horizon */}
      <div className="absolute inset-x-0 bottom-0 h-[55%] [perspective:600px]">
        <div
          className="absolute inset-0 origin-bottom [transform:rotateX(72deg)] opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(rgba(30,136,229,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(30,136,229,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
            maskImage:
              "linear-gradient(to top, black 0%, transparent 85%)",
            WebkitMaskImage:
              "linear-gradient(to top, black 0%, transparent 85%)",
          }}
        />
      </div>

      {/* Floating drone silhouette */}
      <motion.div
        animate={{ y: [0, -18, 0], rotate: [0, 1.5, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-1/2 top-[42%] -translate-x-1/2"
      >
        <DroneSilhouette className="h-24 w-24 text-deepblue-300 drop-shadow-[0_0_30px_rgba(30,136,229,0.6)] sm:h-32 sm:w-32" />
      </motion.div>

      {/* Star / particle field */}
      <div className="absolute inset-0">
        {PARTICLES.map((p, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-white"
            style={{ left: p.x, top: p.y, width: p.s, height: p.s }}
            animate={{ opacity: [0.15, 0.8, 0.15] }}
            transition={{
              duration: p.d,
              repeat: Infinity,
              delay: p.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Film grain */}
      <div className="noise absolute inset-0 opacity-[0.04] mix-blend-overlay" />
    </div>
  );
}

function DroneSilhouette({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className}>
      {/* rotors */}
      {[
        [26, 26],
        [94, 26],
        [26, 94],
        [94, 94],
      ].map(([cx, cy], i) => (
        <g key={i}>
          <ellipse
            cx={cx}
            cy={cy}
            rx="18"
            ry="4"
            fill="currentColor"
            opacity="0.35"
          />
          <circle cx={cx} cy={cy} r="4" fill="currentColor" />
        </g>
      ))}
      {/* arms */}
      <path
        d="M30 30l18 18M90 30L72 48M30 90l18-18M90 90L72 72"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* body */}
      <rect x="46" y="46" width="28" height="28" rx="7" fill="currentColor" />
      <rect x="52" y="74" width="16" height="6" rx="3" fill="currentColor" opacity="0.7" />
    </svg>
  );
}

const PARTICLES = Array.from({ length: 40 }, (_, i) => ({
  x: `${(i * 53) % 100}%`,
  y: `${(i * 37) % 70}%`,
  s: (i % 3) + 1,
  d: 2 + (i % 4),
  delay: (i % 5) * 0.4,
}));
