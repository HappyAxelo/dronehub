import { asc, desc } from "drizzle-orm";
import { Plus } from "lucide-react";
import { PageHeader, Button } from "@/components/admin/ui";
import { ResourceTable } from "@/components/admin/resource-table";
import { db } from "@/db";
import { galleryItems } from "@/db/schema";
import { deleteGalleryItem } from "./actions";

export const dynamic = "force-dynamic";

async function getRows() {
  try {
    return await db
      .select()
      .from(galleryItems)
      .orderBy(asc(galleryItems.sortOrder), desc(galleryItems.createdAt));
  } catch {
    return [];
  }
}

export default async function GalleryAdminPage() {
  const rows = await getRows();

  return (
    <div className="p-8">
      <PageHeader
        title="Gallery"
        description="Images and mission videos shown in the public gallery."
        action={
          <Button href="/admin/gallery/new">
            <Plus className="h-4 w-4" /> New item
          </Button>
        }
      />
      <ResourceTable
        columns={["Title", "Type", "Category", "Order"]}
        emptyTitle="No gallery items yet"
        emptyHint="Upload your first photo or video."
        rows={rows.map((g) => ({
          id: g.id,
          editHref: `/admin/gallery/${g.id}`,
          deleteLabel: "Delete this item?",
          deleteAction: async () => {
            "use server";
            await deleteGalleryItem(g.id);
          },
          cells: [
            g.title ?? "Untitled",
            <span key="t" className="capitalize">{g.type}</span>,
            g.category ?? "—",
            g.sortOrder,
          ],
        }))}
      />
    </div>
  );
}
