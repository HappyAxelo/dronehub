import { asc } from "drizzle-orm";
import { Plus } from "lucide-react";
import { PageHeader, Button } from "@/components/admin/ui";
import { ResourceTable } from "@/components/admin/resource-table";
import { db } from "@/db";
import { faculty } from "@/db/schema";
import { deletePerson } from "./actions";

export const dynamic = "force-dynamic";

async function getRows() {
  try {
    return await db.select().from(faculty).orderBy(asc(faculty.sortOrder));
  } catch {
    return [];
  }
}

export default async function PeopleAdminPage() {
  const rows = await getRows();

  return (
    <div className="p-8">
      <PageHeader
        title="People"
        description="Researchers, engineers, students and leadership."
        action={
          <Button href="/admin/people/new">
            <Plus className="h-4 w-4" /> New person
          </Button>
        }
      />
      <ResourceTable
        columns={["Name", "Role", "Category"]}
        emptyTitle="No people yet"
        emptyHint="Add your first team member."
        rows={rows.map((p) => ({
          id: p.id,
          editHref: `/admin/people/${p.id}`,
          deleteLabel: `Delete “${p.name}”?`,
          deleteAction: async () => {
            "use server";
            await deletePerson(p.id);
          },
          cells: [
            p.name,
            p.role ?? "—",
            <span key="c" className="capitalize">{p.category ?? "—"}</span>,
          ],
        }))}
      />
    </div>
  );
}
