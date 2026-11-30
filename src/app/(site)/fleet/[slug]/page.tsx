import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, Gauge, Timer, Radio, Cpu } from "lucide-react";
import { getDroneBySlug } from "@/lib/queries";
import { Reveal } from "@/components/ui/reveal";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const drone = await getDroneBySlug(slug);
  if (!drone) return { title: "Aircraft not found" };
  return { title: drone.name, description: drone.category ?? undefined };
}

export default async function DroneDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const drone = await getDroneBySlug(slug);
  if (!drone) notFound();

  const headline = [
    { icon: Gauge, label: "Payload", value: drone.payload },
    { icon: Timer, label: "Endurance", value: drone.endurance },
    { icon: Radio, label: "Range", value: drone.range },
    { icon: Cpu, label: "Software", value: drone.software },
  ];
  const specEntries = Object.entries(drone.specs ?? {});

  return (
    <>
      {/* Hero */}
      <header className="relative overflow-hidden bg-navy-deep pt-40 pb-20">
        <div className="absolute inset-0 bg-gradient-to-br from-deepblue-700 via-deepblue-900 to-navy" />
        {drone.image && (
          <div
            className="absolute inset-0 bg-cover bg-center opacity-45"
            style={{ backgroundImage: `url(${drone.image})` }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/50 to-transparent" />

        <div className="container-x relative">
          <Link
            href="/fleet"
            className="mb-8 inline-flex items-center gap-2 text-sm text-slate-300 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> Back to fleet
          </Link>
          {drone.category && (
            <p className="eyebrow mb-4 text-deepblue-300">
              <span className="h-px w-6 bg-deepblue-400" />
              {drone.category}
            </p>
          )}
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            {drone.name}
          </h1>

          {/* headline specs */}
          <div className="mt-10 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
            {headline.map((s) => (
              <div
                key={s.label}
                className="glass-dark rounded-2xl p-4"
              >
                <s.icon className="h-5 w-5 text-deepblue-300" />
                <p className="mt-3 text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {s.label}
                </p>
                <p className="text-sm font-semibold text-white">{s.value ?? "—"}</p>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Details */}
      <section className="bg-white py-16 dark:bg-navy-deep md:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-3">
          {/* Applications + sensors */}
          <div className="lg:col-span-2 space-y-12">
            {drone.applications && drone.applications.length > 0 && (
              <Reveal>
                <h2 className="font-display text-2xl font-bold text-navy dark:text-white">
                  Applications
                </h2>
                <div className="mt-5 flex flex-wrap gap-3">
                  {drone.applications.map((a) => (
                    <span
                      key={a}
                      className="rounded-full border border-deepblue-200 bg-deepblue-50 px-4 py-2 text-sm font-medium text-deepblue-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                    >
                      {a}
                    </span>
                  ))}
                </div>
              </Reveal>
            )}

            {drone.sensors && drone.sensors.length > 0 && (
              <Reveal index={1}>
                <h2 className="font-display text-2xl font-bold text-navy dark:text-white">
                  Sensors & payload
                </h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {drone.sensors.map((s) => (
                    <li
                      key={s}
                      className="flex items-center gap-3 rounded-xl border border-slate-200/70 px-4 py-3 text-sm text-slate-700 dark:border-white/10 dark:text-slate-300"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-deepblue-500" />
                      {s}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </div>

          {/* Spec sheet */}
          <Reveal index={2}>
            <div className="rounded-2xl border border-slate-200/70 bg-slate-50 p-6 dark:border-white/10 dark:bg-white/[0.03]">
              <h3 className="font-display text-lg font-bold text-navy dark:text-white">
                Specifications
              </h3>
              <dl className="mt-4 space-y-3 text-sm">
                {headline.map((s) => (
                  <div
                    key={s.label}
                    className="flex items-center justify-between border-b border-slate-200/60 pb-3 last:border-0 dark:border-white/10"
                  >
                    <dt className="text-slate-500 dark:text-slate-400">{s.label}</dt>
                    <dd className="font-semibold text-navy dark:text-white">
                      {s.value ?? "—"}
                    </dd>
                  </div>
                ))}
                {specEntries.map(([k, v]) => (
                  <div
                    key={k}
                    className="flex items-center justify-between border-b border-slate-200/60 pb-3 last:border-0 dark:border-white/10"
                  >
                    <dt className="capitalize text-slate-500 dark:text-slate-400">
                      {k}
                    </dt>
                    <dd className="font-semibold text-navy dark:text-white">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
