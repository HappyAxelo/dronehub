"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, GraduationCap, Plane, Radar, Cpu } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

const pillars = [
  { icon: Plane, label: "Drone Pilot Training" },
  { icon: Radar, label: "GIS & Remote Sensing" },
  { icon: Cpu, label: "Autonomous Flight · PX4" },
  { icon: GraduationCap, label: "Research & Certification" },
];

export function TrainingCta() {
  return (
    <section className="relative overflow-hidden bg-navy py-24 text-white md:py-32">
      <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-[radial-gradient(circle_at_80%_20%,rgba(30,136,229,0.25),transparent_60%)]" />

      <div className="container-x relative grid items-center gap-16 lg:grid-cols-2">
        <div>
          <Reveal>
            <p className="eyebrow mb-5 text-deepblue-300">
              <span className="h-px w-6 bg-deepblue-400" />
              Training & Certification
            </p>
          </Reveal>
          <Reveal index={1}>
            <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
              Learn to fly, build and
              <br />
              <span className="text-gradient bg-gradient-to-r from-sky-glow to-white">
                deploy autonomous systems.
              </span>
            </h2>
          </Reveal>
          <Reveal index={2}>
            <p className="mt-6 max-w-md text-slate-300">
              Hands-on programs spanning piloting, photogrammetry, computer
              vision, ROS and mission planning — for students, professionals and
              trainers.
            </p>
          </Reveal>
          <Reveal index={3}>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/training#apply" className="btn-primary group">
                Apply Now
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="/training" className="btn-outline">
                View Programs
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {pillars.map((p, i) => (
            <motion.div
              key={p.label}
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="glass-dark flex flex-col justify-between rounded-3xl p-6 transition-shadow hover:shadow-glow"
            >
              <p.icon className="h-8 w-8 text-deepblue-300" />
              <p className="mt-10 font-display text-lg font-semibold leading-snug">
                {p.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
