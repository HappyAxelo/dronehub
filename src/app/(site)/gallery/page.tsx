import type { Metadata } from "next";
import { desc } from "drizzle-orm";
import { PageHero } from "@/components/sections/page-hero";
import { GalleryGrid } from "@/components/gallery-grid";
import { db } from "@/db";
import { galleryItems } from "@/db/schema";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Drone missions, field work, training and research — in pictures and video.",
};

async function getGallery() {
  try {
    return await db
      .select()
      .from(galleryItems)
      .orderBy(galleryItems.sortOrder, desc(galleryItems.createdAt));
  } catch {
    return [];
  }
}

export default async function GalleryPage() {
  const items = await getGallery();

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title={
          <>
            Missions, fieldwork and{" "}
            <span className="text-gradient">moments</span> from the Hub.
          </>
        }
        description="A visual record of drone operations, training and research across Rwanda and beyond."
      />

      <section className="bg-white py-16 dark:bg-navy-deep md:py-24">
        <div className="container-x">
          {items.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 py-20 text-center dark:border-white/15">
              <p className="text-lg font-medium text-slate-600 dark:text-slate-300">
                The gallery is being curated.
              </p>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Photos and mission videos will appear here soon.
              </p>
            </div>
          ) : (
            <GalleryGrid items={items} />
          )}
        </div>
      </section>
    </>
  );
}
