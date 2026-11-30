import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { getResearch } from "@/lib/queries";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Research & Innovation",
  description:
    "Applied UAV research spanning edge AI, autonomous navigation, mapping and medical logistics.",
};

const statusStyles: Record<string, string> = {
  active: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  planned: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
  completed: "bg-slate-500/15 text-slate-600 dark:text-slate-300",
};

export default async function ResearchPage() {
  const projects = await getResearch();

  return (
    <>
      <PageHero
        eyebrow="Research & Innovation"
        title={
          <>
            Where drones meet <span className="text-gradient">edge AI</span> and
            autonomy.
          </>
        }
        description="Field-driven projects with real datasets, open code and measurable impact across Africa."
      />

      <section className="bg-white py-16 dark:bg-navy-deep md:py-24">
        <div className="container-x">
          {projects.length === 0 ? (
            <Empty />
          ) : (
            <div className="grid gap-6 lg:grid-cols-2">
              {projects.map((p, i) => (
                <Reveal key={p.id} index={i} as="article">
                  <Link
                    href={`/research/${p.slug}`}
                    className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-slate-200/70 bg-white p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-card dark:border-white/10 dark:bg-white/[0.03]"
                  >
                    <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-deepblue-500/10 blur-3xl transition-transform duration-700 group-hover:scale-150" />
                    <div className="relative flex items-center gap-3">
                      <span
                        className={cn(
                          "rounded-full px-3 py-1 text-xs font-semibold capitalize",
                          statusStyles[p.status]
                        )}
                      >
                        {p.status}
                      </span>
                      {p.featured && (
                        <span className="text-xs font-semibold uppercase tracking-wider text-deepblue-600 dark:text-deepblue-300">
                          Featured
                        </span>
                      )}
                    </div>

                    <h2 className="relative mt-5 font-display text-2xl font-bold leading-tight text-navy transition-colors group-hover:text-deepblue-600 dark:text-white dark:group-hover:text-deepblue-300">
                      {p.title}
                    </h2>
                    {p.summary && (
                      <p className="relative mt-3 flex-1 text-slate-500 dark:text-slate-400">
                        {p.summary}
                      </p>
                    )}

                    {p.fundingPartners && p.fundingPartners.length > 0 && (
                      <div className="relative mt-6 flex flex-wrap gap-2">
                        {p.fundingPartners.map((f) => (
                          <span
                            key={f}
                            className="rounded-full border border-slate-200/70 px-3 py-1 text-xs text-slate-500 dark:border-white/10 dark:text-slate-400"
                          >
                            {f}
                          </span>
                        ))}
                      </div>
                    )}

                    <span className="relative mt-6 inline-flex items-center gap-1 text-sm font-semibold text-deepblue-600 dark:text-deepblue-300">
                      Explore project
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

function Empty() {
  return (
    <div className="rounded-3xl border border-dashed border-slate-300 py-20 text-center dark:border-white/15">
      <p className="text-lg font-medium text-slate-600 dark:text-slate-300">
        Research projects are being published.
      </p>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Check back soon.</p>
    </div>
  );
}
