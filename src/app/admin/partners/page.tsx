import { asc } from "drizzle-orm";
import { Plus } from "lucide-react";
import { PageHeader, Button } from "@/components/admin/ui";
import { ResourceTable } from "@/components/admin/resource-table";
import { db } from "@/db";
import { partners } from "@/db/schema";
import { deletePartner } from "./actions";

export const dynamic = "force-dynamic";

async function getRows() {
  try {
    return await db.select().from(partners).orderBy(asc(partners.sortOrder));
  } catch {
    return [];
  }
}

export default async function PartnersAdminPage() {
  const rows = await getRows();

  return (
    <div className="p-8">
      <PageHeader
        title="Partners"
        description="Institutions and collaborators shown across the site."
        action={
          <Button href="/admin/partners/new">
            <Plus className="h-4 w-4" /> New partner
          </Button>
        }
      />
      <ResourceTable
        columns={["Name", "Website", "Order"]}
        emptyTitle="No partners yet"
        emptyHint="Add your first partner."
        rows={rows.map((p) => ({
          id: p.id,
          editHref: `/admin/partners/${p.id}`,
          deleteLabel: `Delete “${p.name}”?`,
          deleteAction: async () => {
            "use server";
            await deletePartner(p.id);
          },
          cells: [p.name, p.url ?? "—", p.sortOrder],
        }))}
      />
    </div>
  );
}
