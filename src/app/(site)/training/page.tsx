import type { Metadata } from "next";
import { Clock, Award, Layers, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { ApplyForm } from "@/components/apply-form";
import { getTrainingPrograms } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Training & Certification",
  description:
    "Hands-on drone piloting, autonomous flight, GIS and research training programs.",
};

export default async function TrainingPage() {
  const programs = await getTrainingPrograms();

  return (
    <>
      <PageHero
        eyebrow="Training & Certification"
        title={
          <>
            Learn to fly, build and deploy{" "}
            <span className="text-gradient">autonomous systems.</span>
          </>
        }
        description="Certified programs for students, professionals and trainers — from piloting to PX4, computer vision and mission planning."
      />

      {/* Programs timeline */}
      <section className="bg-white py-16 dark:bg-navy-deep md:py-24">
        <div className="container-x">
          {programs.length === 0 ? (
            <Empty />
          ) : (
            <div className="space-y-5">
              {programs.map((p, i) => (
                <Reveal key={p.id} index={i} as="article">
                  <div className="group grid gap-6 rounded-[2rem] border border-slate-200/70 bg-white p-8 transition-all hover:shadow-card dark:border-white/10 dark:bg-white/[0.03] md:grid-cols-[1fr_auto] md:items-center">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h2 className="font-display text-2xl font-bold text-navy dark:text-white">
                          {p.title}
                        </h2>
                        {p.certification && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                            <Award className="h-3.5 w-3.5" /> Certified
                          </span>
                        )}
                      </div>
                      {p.summary && (
                        <p className="mt-3 max-w-2xl text-slate-500 dark:text-slate-400">
                          {p.summary}
                        </p>
                      )}
                      {p.topics && p.topics.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-2">
                          {p.topics.map((t) => (
                            <span
                              key={t}
                              className="rounded-full border border-slate-200/70 px-3 py-1 text-xs text-slate-500 dark:border-white/10 dark:text-slate-400"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex gap-6 md:flex-col md:items-end md:gap-3 md:text-right">
                      {p.duration && (
                        <span className="inline-flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                          <Clock className="h-4 w-4 text-deepblue-500" /> {p.duration}
                        </span>
                      )}
                      {p.level && (
                        <span className="inline-flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                          <Layers className="h-4 w-4 text-deepblue-500" /> {p.level}
                        </span>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Apply */}
      <section
        id="apply"
        className="relative overflow-hidden bg-navy py-16 text-white md:py-24"
      >
        <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-[radial-gradient(circle_at_80%_20%,rgba(30,136,229,0.25),transparent_60%)]" />
        <div className="container-x relative grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow mb-5 text-deepblue-300">
              <span className="h-px w-6 bg-deepblue-400" /> Apply Now
            </p>
            <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl">
              Ready to join the next cohort?
            </h2>
            <ul className="mt-8 space-y-3 text-slate-300">
              {[
                "Hands-on flight and lab time",
                "Industry-recognized certification",
                "Mentorship from Hub researchers",
                "Pathways into research projects",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-deepblue-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <ApplyForm
            programs={programs.map((p) => ({ slug: p.slug, title: p.title }))}
          />
        </div>
      </section>
    </>
  );
}

function Empty() {
  return (
    <div className="rounded-3xl border border-dashed border-slate-300 py-20 text-center dark:border-white/15">
      <p className="text-lg font-medium text-slate-600 dark:text-slate-300">
        Training programs are being scheduled.
      </p>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
        Use the form below to register your interest.
      </p>
    </div>
  );
}
