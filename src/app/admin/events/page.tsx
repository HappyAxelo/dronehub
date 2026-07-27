import { desc } from "drizzle-orm";
import { Plus } from "lucide-react";
import { PageHeader, Button } from "@/components/admin/ui";
import { ResourceTable } from "@/components/admin/resource-table";
import { db } from "@/db";
import { events } from "@/db/schema";
import { deleteEvent } from "./actions";

export const dynamic = "force-dynamic";

async function getRows() {
  try {
    return await db.select().from(events).orderBy(desc(events.startsAt));
  } catch {
    return [];
  }
}

export default async function EventsAdminPage() {
  const rows = await getRows();

  return (
    <div className="p-8">
      <PageHeader
        title="Events"
        description="Workshops, demos and gatherings."
        action={
          <Button href="/admin/events/new">
            <Plus className="h-4 w-4" /> New event
          </Button>
        }
      />
      <ResourceTable
        columns={["Title", "Date", "Location", "Status"]}
        emptyTitle="No events yet"
        emptyHint="Schedule your first event."
        rows={rows.map((e) => ({
          id: e.id,
          editHref: `/admin/events/${e.id}`,
          deleteLabel: `Delete “${e.title}”?`,
          deleteAction: async () => {
            "use server";
            await deleteEvent(e.id);
          },
          cells: [
            e.title,
            e.startsAt ? new Date(e.startsAt).toLocaleDateString() : "—",
            e.location ?? "—",
            <span key="s" className="capitalize">{e.status}</span>,
          ],
        }))}
      />
    </div>
  );
}
