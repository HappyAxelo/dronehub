import type { Metadata } from "next";
import { Mail, GraduationCap, Linkedin } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { getFaculty } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "People",
  description:
    "Researchers, engineers, students and leadership behind the Drone Knowledge & Skills Hub.",
};

const CATEGORY_ORDER = ["leadership", "researcher", "engineer", "student", "staff"];
const CATEGORY_LABELS: Record<string, string> = {
  leadership: "Leadership",
  researcher: "Researchers",
  engineer: "Engineers",
  student: "Students",
  staff: "Technical Staff",
};

export default async function PeoplePage() {
  const people = await getFaculty();

  const grouped = new Map<string, typeof people>();
  for (const person of people) {
    const key = person.category ?? "staff";
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key)!.push(person);
  }
  const sortedKeys = [...grouped.keys()].sort(
    (a, b) => CATEGORY_ORDER.indexOf(a) - CATEGORY_ORDER.indexOf(b)
  );

  return (
    <>
      <PageHero
        eyebrow="People"
        title={
          <>
            The minds behind the <span className="text-gradient">mission.</span>
          </>
        }
        description="A multidisciplinary team of researchers, engineers and students advancing autonomous systems in Africa."
      />

      <section className="bg-white py-16 dark:bg-navy-deep md:py-24">
        <div className="container-x space-y-16">
          {people.length === 0 ? (
            <Empty />
          ) : (
            sortedKeys.map((key) => (
              <div key={key}>
                <h2 className="mb-8 font-display text-2xl font-bold text-navy dark:text-white">
                  {CATEGORY_LABELS[key] ?? key}
                </h2>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {grouped.get(key)!.map((person, i) => (
                    <Reveal key={person.id} index={i} as="article">
                      <div className="group h-full overflow-hidden rounded-3xl border border-slate-200/70 bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-card dark:border-white/10 dark:bg-white/[0.03]">
                        <div className="relative aspect-square overflow-hidden">
                          <div className="absolute inset-0 bg-gradient-to-br from-deepblue-700 via-deepblue-800 to-navy" />
                          {person.photo ? (
                            <div
                              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                              style={{ backgroundImage: `url(${person.photo})` }}
                            />
                          ) : (
                            <div className="absolute inset-0 flex items-center justify-center">
                              <span className="font-display text-5xl font-bold text-white/80">
                                {person.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .slice(0, 2)
                                  .join("")}
                              </span>
                            </div>
                          )}
                        </div>
                        <div className="p-5">
                          <h3 className="font-display text-lg font-bold text-navy dark:text-white">
                            {person.name}
                          </h3>
                          {person.role && (
                            <p className="mt-0.5 text-sm text-deepblue-600 dark:text-deepblue-300">
                              {person.role}
                            </p>
                          )}
                          {person.interests && person.interests.length > 0 && (
                            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                              {person.interests.join(" · ")}
                            </p>
                          )}
                          <div className="mt-4 flex items-center gap-3">
                            {person.email && (
                              <a
                                href={`mailto:${person.email}`}
                                aria-label="Email"
                                className="text-slate-500 dark:text-slate-400 transition-colors hover:text-deepblue-500"
                              >
                                <Mail className="h-4 w-4" />
                              </a>
                            )}
                            {person.scholarUrl && (
                              <a
                                href={person.scholarUrl}
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Google Scholar"
                                className="text-slate-500 dark:text-slate-400 transition-colors hover:text-deepblue-500"
                              >
                                <GraduationCap className="h-4 w-4" />
                              </a>
                            )}
                            {person.linkedinUrl && (
                              <a
                                href={person.linkedinUrl}
                                target="_blank"
                                rel="noreferrer"
                                aria-label="LinkedIn"
                                className="text-slate-500 dark:text-slate-400 transition-colors hover:text-deepblue-500"
                              >
                                <Linkedin className="h-4 w-4" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            ))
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
        Team profiles are being added.
      </p>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Check back soon.</p>
    </div>
  );
}
