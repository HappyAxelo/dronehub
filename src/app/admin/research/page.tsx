import { desc } from "drizzle-orm";
import { Plus } from "lucide-react";
import { PageHeader, Button } from "@/components/admin/ui";
import { ResourceTable } from "@/components/admin/resource-table";
import { db } from "@/db";
import { researchProjects } from "@/db/schema";
import { deleteProject } from "./actions";

export const dynamic = "force-dynamic";

async function getRows() {
  try {
    return await db
      .select()
      .from(researchProjects)
      .orderBy(desc(researchProjects.createdAt));
  } catch {
    return [];
  }
}

export default async function ResearchAdminPage() {
  const rows = await getRows();

  return (
    <div className="p-8">
      <PageHeader
        title="Research"
        description="Projects surfaced on the Research & Innovation pages."
        action={
          <Button href="/admin/research/new">
            <Plus className="h-4 w-4" /> New project
          </Button>
        }
      />
      <ResourceTable
        columns={["Title", "Status", "Featured"]}
        emptyTitle="No research projects yet"
        emptyHint="Add your first project."
        rows={rows.map((p) => ({
          id: p.id,
          editHref: `/admin/research/${p.id}`,
          deleteLabel: `Delete “${p.title}”?`,
          deleteAction: async () => {
            "use server";
            await deleteProject(p.id);
          },
          cells: [
            p.title,
            <span key="s" className="capitalize">{p.status}</span>,
            p.featured ? "★" : "—",
          ],
        }))}
      />
    </div>
  );
}
