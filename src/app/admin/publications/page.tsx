import { desc } from "drizzle-orm";
import { Plus } from "lucide-react";
import { PageHeader, Button } from "@/components/admin/ui";
import { ResourceTable } from "@/components/admin/resource-table";
import { db } from "@/db";
import { publications } from "@/db/schema";
import { deletePublication } from "./actions";

export const dynamic = "force-dynamic";

async function getRows() {
  try {
    return await db.select().from(publications).orderBy(desc(publications.year));
  } catch {
    return [];
  }
}

export default async function PublicationsAdminPage() {
  const rows = await getRows();

  return (
    <div className="p-8">
      <PageHeader
        title="Publications"
        description="Journal & conference papers, reports and datasets."
        action={
          <Button href="/admin/publications/new">
            <Plus className="h-4 w-4" /> New publication
          </Button>
        }
      />
      <ResourceTable
        columns={["Title", "Authors", "Year"]}
        emptyTitle="No publications yet"
        emptyHint="Add your first publication."
        rows={rows.map((p) => ({
          id: p.id,
          editHref: `/admin/publications/${p.id}`,
          deleteLabel: `Delete this publication?`,
          deleteAction: async () => {
            "use server";
            await deletePublication(p.id);
          },
          cells: [p.title, p.authors ?? "—", p.year ?? "—"],
        }))}
      />
    </div>
  );
}
