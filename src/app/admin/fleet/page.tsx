import { asc } from "drizzle-orm";
import { Plus } from "lucide-react";
import { PageHeader, Button } from "@/components/admin/ui";
import { ResourceTable } from "@/components/admin/resource-table";
import { db } from "@/db";
import { droneFleet } from "@/db/schema";
import { deleteDrone } from "./actions";

export const dynamic = "force-dynamic";

async function getRows() {
  try {
    return await db.select().from(droneFleet).orderBy(asc(droneFleet.sortOrder));
  } catch {
    return [];
  }
}

export default async function FleetAdminPage() {
  const rows = await getRows();

  return (
    <div className="p-8">
      <PageHeader
        title="Drone Fleet"
        description="Aircraft shown on the Fleet showcase."
        action={
          <Button href="/admin/fleet/new">
            <Plus className="h-4 w-4" /> New aircraft
          </Button>
        }
      />
      <ResourceTable
        columns={["Name", "Category", "Order"]}
        emptyTitle="No aircraft yet"
        emptyHint="Add your first drone."
        rows={rows.map((d) => ({
          id: d.id,
          editHref: `/admin/fleet/${d.id}`,
          deleteLabel: `Delete “${d.name}”?`,
          deleteAction: async () => {
            "use server";
            await deleteDrone(d.id);
          },
          cells: [d.name, d.category ?? "—", d.sortOrder],
        }))}
      />
    </div>
  );
}
