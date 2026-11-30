import type { Metadata } from "next";
import { and, eq, desc } from "drizzle-orm";
import { Calendar, MapPin, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { db } from "@/db";
import { events } from "@/db/schema";
import type { InferSelectModel } from "drizzle-orm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Events",
  description: "Workshops, demonstrations, conferences and training events from the Hub.",
};

type Event = InferSelectModel<typeof events>;

async function getEvents() {
  try {
    return await db
      .select()
      .from(events)
      .where(eq(events.status, "published"))
      .orderBy(desc(events.startsAt));
  } catch {
    return [];
  }
}

function fmt(d: Date | null) {
  if (!d) return "Date TBA";
  return new Date(d).toLocaleDateString(undefined, {
    weekday: "short",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function EventsPage() {
  const all = await getEvents();
  const now = Date.now();
  const upcoming = all
    .filter((e) => e.startsAt && new Date(e.startsAt).getTime() >= now)
    .sort((a, b) => new Date(a.startsAt!).getTime() - new Date(b.startsAt!).getTime());
  const past = all.filter((e) => !e.startsAt || new Date(e.startsAt).getTime() < now);

  return (
    <>
      <PageHero
        eyebrow="Events"
        title={
          <>
            Workshops, demos and <span className="text-gradient">gatherings.</span>
          </>
        }
        description="Join us in the field, the lab and the lecture hall."
      />

      <section className="bg-white py-16 dark:bg-navy-deep md:py-24">
        <div className="container-x space-y-16">
          {all.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 py-20 text-center dark:border-white/15">
              <p className="text-lg font-medium text-slate-600 dark:text-slate-300">
                No events scheduled yet.
              </p>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Check back for upcoming sessions.</p>
            </div>
          ) : (
            <>
              {upcoming.length > 0 && (
                <div>
                  <h2 className="mb-8 font-display text-2xl font-bold text-navy dark:text-white">
                    Upcoming
                  </h2>
                  <div className="space-y-4">
                    {upcoming.map((e, i) => (
                      <EventRow key={e.id} event={e} index={i} upcoming />
                    ))}
                  </div>
                </div>
              )}
              {past.length > 0 && (
                <div>
                  <h2 className="mb-8 font-display text-2xl font-bold text-navy dark:text-white">
                    Past events
                  </h2>
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {past.map((e, i) => (
                      <Reveal key={e.id} index={i} as="article">
                        <div className="h-full overflow-hidden rounded-3xl border border-slate-200/70 dark:border-white/10">
                          <div className="relative aspect-[16/9] bg-gradient-to-br from-deepblue-800 to-navy">
                            {e.coverImage && (
                              <div
                                className="absolute inset-0 bg-cover bg-center opacity-70"
                                style={{ backgroundImage: `url(${e.coverImage})` }}
                              />
                            )}
                          </div>
                          <div className="p-5">
                            <p className="text-xs text-slate-500 dark:text-slate-400">{fmt(e.startsAt)}</p>
                            <h3 className="mt-1 font-display font-bold text-navy dark:text-white">
                              {e.title}
                            </h3>
                          </div>
                        </div>
                      </Reveal>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}

function EventRow({
  event: e,
  index,
  upcoming,
}: {
  event: Event;
  index: number;
  upcoming?: boolean;
}) {
  return (
    <Reveal index={index} as="article">
      <div className="group grid gap-6 rounded-3xl border border-slate-200/70 bg-white p-6 transition-all hover:shadow-card dark:border-white/10 dark:bg-white/[0.03] md:grid-cols-[auto_1fr_auto] md:items-center">
        <div className="flex h-16 w-16 flex-col items-center justify-center rounded-2xl bg-deepblue-600 text-white">
          <span className="text-xs uppercase">
            {e.startsAt
              ? new Date(e.startsAt).toLocaleDateString(undefined, { month: "short" })
              : "TBA"}
          </span>
          <span className="font-display text-xl font-bold">
            {e.startsAt ? new Date(e.startsAt).getDate() : "—"}
          </span>
        </div>
        <div>
          <h3 className="font-display text-lg font-bold text-navy dark:text-white">
            {e.title}
          </h3>
          <div className="mt-1 flex flex-wrap gap-4 text-sm text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4" /> {fmt(e.startsAt)}
            </span>
            {e.location && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4" /> {e.location}
              </span>
            )}
          </div>
        </div>
        {upcoming && e.registrationUrl && (
          <a
            href={e.registrationUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-primary shrink-0"
          >
            Register <ArrowUpRight className="h-4 w-4" />
          </a>
        )}
      </div>
    </Reveal>
  );
}
