import { asc } from "drizzle-orm";
import { Plus } from "lucide-react";
import { PageHeader, Button } from "@/components/admin/ui";
import { ResourceTable } from "@/components/admin/resource-table";
import { db } from "@/db";
import { trainingPrograms } from "@/db/schema";
import { deleteProgram } from "./actions";

export const dynamic = "force-dynamic";

async function getRows() {
  try {
    return await db
      .select()
      .from(trainingPrograms)
      .orderBy(asc(trainingPrograms.sortOrder));
  } catch {
    return [];
  }
}

export default async function TrainingAdminPage() {
  const rows = await getRows();

  return (
    <div className="p-8">
      <PageHeader
        title="Training"
        description="Programs shown on the Training & Certification page."
        action={
          <Button href="/admin/training/new">
            <Plus className="h-4 w-4" /> New program
          </Button>
        }
      />
      <ResourceTable
        columns={["Title", "Duration", "Level"]}
        emptyTitle="No programs yet"
        emptyHint="Add your first training program."
        rows={rows.map((p) => ({
          id: p.id,
          editHref: `/admin/training/${p.id}`,
          deleteLabel: `Delete “${p.title}”?`,
          deleteAction: async () => {
            "use server";
            await deleteProgram(p.id);
          },
          cells: [p.title, p.duration ?? "—", p.level ?? "—"],
        }))}
      />
    </div>
  );
}
