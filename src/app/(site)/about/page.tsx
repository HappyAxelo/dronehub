import type { Metadata } from "next";
import { Target, Eye, Wrench, Plane, Cpu, Lightbulb } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { getSiteSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About",
  description:
    "The mission and vision of the Drone Knowledge & Skills Hub — ACEIoT, University of Rwanda.",
};

const pillars = [
  { icon: Plane, title: "Fly", text: "Certified piloting for survey, mapping and autonomous missions." },
  { icon: Wrench, title: "Build & Maintain", text: "Designing, assembling and sustaining research-grade UAVs." },
  { icon: Cpu, title: "Program", text: "PX4, ROS, computer vision and AI on the edge." },
  { icon: Lightbulb, title: "Apply", text: "Real-world use cases across agriculture, health, mapping and more." },
];

export default async function AboutPage() {
  const s = await getSiteSettings();

  return (
    <>
      <PageHero
        eyebrow="About the Hub"
        title={
          <>
            Talent and technology for{" "}
            <span className="text-gradient">autonomous flight.</span>
          </>
        }
        description={s.aboutIntro}
      />

      {/* Mission & Vision */}
      <section className="bg-white py-16 dark:bg-navy-deep md:py-24">
        <div className="container-x grid gap-6 lg:grid-cols-2">
          <Reveal as="article">
            <div className="group relative h-full overflow-hidden rounded-[2rem] bg-gradient-to-br from-deepblue-700 via-deepblue-800 to-navy p-8 text-white shadow-card sm:p-10">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-sky-glow/20 blur-3xl transition-transform duration-700 group-hover:scale-150" />
              <div className="noise absolute inset-0 opacity-[0.05]" />
              <div className="relative">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md">
                  <Target className="h-7 w-7 text-sky-glow" />
                </span>
                <h2 className="mt-6 font-display text-3xl font-bold">Our Mission</h2>
                <p className="mt-4 text-lg leading-relaxed text-white/85">{s.mission}</p>
              </div>
            </div>
          </Reveal>

          <Reveal as="article" index={1}>
            <div className="group relative h-full overflow-hidden rounded-[2rem] bg-gradient-to-br from-deepblue-600 via-deepblue-800 to-deepblue-950 p-8 text-white shadow-card sm:p-10">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-deepblue-400/25 blur-3xl transition-transform duration-700 group-hover:scale-150" />
              <div className="noise absolute inset-0 opacity-[0.05]" />
              <div className="relative">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md">
                  <Eye className="h-7 w-7 text-sky-glow" />
                </span>
                <h2 className="mt-6 font-display text-3xl font-bold">Our Vision</h2>
                <p className="mt-4 text-lg leading-relaxed text-white/85">{s.vision}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* What we do */}
      <section className="border-t border-slate-200/60 bg-slate-50 py-16 dark:border-white/5 dark:bg-navy md:py-24">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow mb-4">
              <span className="h-px w-6 bg-deepblue-500" /> What we do
            </p>
            <h2 className="max-w-2xl font-display text-3xl font-bold leading-tight text-navy dark:text-white sm:text-4xl">
              From making drones to flying them — and everything in between.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p, i) => (
              <Reveal key={p.title} index={i} as="article">
                <div className="h-full rounded-3xl border border-slate-200/70 bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-card dark:border-white/10 dark:bg-white/[0.03]">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-deepblue-50 text-deepblue-600 dark:bg-deepblue-500/10 dark:text-deepblue-300">
                    <p.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-navy dark:text-white">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
