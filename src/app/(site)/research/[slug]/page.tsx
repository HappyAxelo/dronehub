import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, Github, Database, Target, Users, TrendingUp } from "lucide-react";
import { getProjectBySlug } from "@/lib/queries";
import { Reveal } from "@/components/ui/reveal";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProjectBySlug(slug);
  if (!p) return { title: "Project not found" };
  return { title: p.title, description: p.summary ?? undefined };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = await getProjectBySlug(slug);
  if (!p) notFound();

  return (
    <>
      <header className="relative overflow-hidden bg-navy-deep pt-40 pb-20">
        <div className="absolute inset-0 bg-gradient-to-br from-deepblue-700 via-deepblue-900 to-navy" />
        {p.heroImage && (
          <div
            className="absolute inset-0 bg-cover bg-center opacity-40"
            style={{ backgroundImage: `url(${p.heroImage})` }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/50 to-transparent" />

        <div className="container-x relative">
          <Link
            href="/research"
            className="mb-8 inline-flex items-center gap-2 text-sm text-slate-300 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> Back to research
          </Link>
          <p className="eyebrow mb-4 text-deepblue-300">
            <span className="h-px w-6 bg-deepblue-400" />
            {p.status} project
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl text-balance">
            {p.title}
          </h1>
          {p.summary && (
            <p className="mt-6 max-w-2xl text-lg text-slate-300">{p.summary}</p>
          )}

          {(p.githubUrl || p.datasetUrl) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {p.githubUrl && (
                <a href={p.githubUrl} target="_blank" rel="noreferrer" className="btn-ghost">
                  <Github className="h-4 w-4" /> Code
                </a>
              )}
              {p.datasetUrl && (
                <a href={p.datasetUrl} target="_blank" rel="noreferrer" className="btn-ghost">
                  <Database className="h-4 w-4" /> Dataset
                </a>
              )}
            </div>
          )}
        </div>
      </header>

      <section className="bg-white py-16 dark:bg-navy-deep md:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-3">
          <div className="space-y-12 lg:col-span-2">
            {p.objectives && p.objectives.length > 0 && (
              <Reveal>
                <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-navy dark:text-white">
                  <Target className="h-6 w-6 text-deepblue-500" /> Objectives
                </h2>
                <ul className="mt-5 space-y-3">
                  {p.objectives.map((o) => (
                    <li
                      key={o}
                      className="flex items-start gap-3 rounded-xl border border-slate-200/70 px-4 py-3 text-slate-700 dark:border-white/10 dark:text-slate-300"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-deepblue-500" />
                      {o}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}

            {p.impact && (
              <Reveal index={1}>
                <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-navy dark:text-white">
                  <TrendingUp className="h-6 w-6 text-deepblue-500" /> Impact
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                  {p.impact}
                </p>
              </Reveal>
            )}
          </div>

          <div className="space-y-6">
            {p.fundingPartners && p.fundingPartners.length > 0 && (
              <Reveal>
                <div className="rounded-2xl border border-slate-200/70 bg-slate-50 p-6 dark:border-white/10 dark:bg-white/[0.03]">
                  <h3 className="font-display text-lg font-bold text-navy dark:text-white">
                    Funding partners
                  </h3>
                  <ul className="mt-4 space-y-2">
                    {p.fundingPartners.map((f) => (
                      <li key={f} className="text-sm text-slate-600 dark:text-slate-300">
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )}

            {p.team && p.team.length > 0 && (
              <Reveal index={1}>
                <div className="rounded-2xl border border-slate-200/70 bg-slate-50 p-6 dark:border-white/10 dark:bg-white/[0.03]">
                  <h3 className="flex items-center gap-2 font-display text-lg font-bold text-navy dark:text-white">
                    <Users className="h-5 w-5 text-deepblue-500" /> Team
                  </h3>
                  <ul className="mt-4 space-y-2">
                    {p.team.map((t) => (
                      <li key={t} className="text-sm text-slate-600 dark:text-slate-300">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
