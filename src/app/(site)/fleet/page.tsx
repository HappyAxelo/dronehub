import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, Gauge, Timer, Radio } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { getFleet } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Drone Fleet",
  description:
    "Enterprise multirotors, fixed-wing UAVs and custom research platforms operated by the Hub.",
};

export default async function FleetPage() {
  const fleet = await getFleet();

  return (
    <>
      <PageHero
        eyebrow="The Fleet"
        title={
          <>
            Aircraft engineered for <span className="text-gradient">research</span>,
            mapping and autonomy.
          </>
        }
        description="From enterprise multirotors to fixed-wing and custom PX4 platforms — each aircraft is mission-ready."
      />

      <section className="bg-white py-16 dark:bg-navy-deep md:py-24">
        <div className="container-x">
          {fleet.length === 0 ? (
            <Empty />
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {fleet.map((drone, i) => (
                <Reveal key={drone.id} index={i} as="article">
                  <Link
                    href={`/fleet/${drone.slug}`}
                    className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-slate-200/70 bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-card dark:border-white/10 dark:bg-white/[0.03]"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-deepblue-700 via-deepblue-800 to-navy" />
                      {drone.image && (
                        <div
                          className="absolute inset-0 bg-cover bg-center opacity-80 transition-transform duration-700 group-hover:scale-105"
                          style={{ backgroundImage: `url(${drone.image})` }}
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/70 to-transparent" />
                      {drone.category && (
                        <span className="absolute left-5 top-5 rounded-full bg-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md">
                          {drone.category}
                        </span>
                      )}
                      <span className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white opacity-0 backdrop-blur-md transition-opacity duration-500 group-hover:opacity-100">
                        <ArrowUpRight className="h-5 w-5" />
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <h2 className="font-display text-xl font-bold text-navy transition-colors group-hover:text-deepblue-600 dark:text-white dark:group-hover:text-deepblue-300">
                        {drone.name}
                      </h2>
                      <div className="mt-5 grid grid-cols-3 gap-3 border-t border-slate-200/60 pt-5 dark:border-white/10">
                        <Spec icon={Gauge} label="Payload" value={drone.payload} />
                        <Spec icon={Timer} label="Endurance" value={drone.endurance} />
                        <Spec icon={Radio} label="Range" value={drone.range} />
                      </div>
                    </div>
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

function Spec({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Gauge;
  label: string;
  value: string | null;
}) {
  return (
    <div>
      <Icon className="h-4 w-4 text-deepblue-500" />
      <p className="mt-2 text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
        {label}
      </p>
      <p className="text-sm font-semibold text-navy dark:text-white">
        {value ?? "—"}
      </p>
    </div>
  );
}

function Empty() {
  return (
    <div className="rounded-3xl border border-dashed border-slate-300 py-20 text-center dark:border-white/15">
      <p className="text-lg font-medium text-slate-600 dark:text-slate-300">
        The fleet showcase is being prepared.
      </p>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Aircraft will appear here soon.</p>
    </div>
  );
}
