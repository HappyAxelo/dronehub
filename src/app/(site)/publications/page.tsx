import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { PublicationsBrowser } from "@/components/publications-browser";
import { getPublications } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Publications",
  description:
    "Journal papers, conference papers, technical reports and datasets from the Hub.",
};

export default async function PublicationsPage() {
  const items = await getPublications();

  return (
    <>
      <PageHero
        eyebrow="Publications"
        title={
          <>
            Peer-reviewed <span className="text-gradient">research output.</span>
          </>
        }
        description="Journal and conference papers, technical reports, datasets and open-source software."
      />

      <section className="bg-white py-16 dark:bg-navy-deep md:py-24">
        <div className="container-x">
          {items.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 py-20 text-center dark:border-white/15">
              <p className="text-lg font-medium text-slate-600 dark:text-slate-300">
                Publications are being catalogued.
              </p>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Check back soon.</p>
            </div>
          ) : (
            <PublicationsBrowser items={items} />
          )}
        </div>
      </section>
    </>
  );
}
