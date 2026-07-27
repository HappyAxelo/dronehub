import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { PageHeader } from "@/components/admin/ui";
import { EventForm } from "@/components/admin/forms/event-form";
import { db } from "@/db";
import { events } from "@/db/schema";
import { updateEvent, type FormState } from "../actions";

export const dynamic = "force-dynamic";

export default async function EditEventPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [event] = await db.select().from(events).where(eq(events.id, id)).limit(1);
  if (!event) notFound();

  const action = async (p: FormState, fd: FormData) => {
    "use server";
    return updateEvent(id, p, fd);
  };

  return (
    <div className="p-8">
      <PageHeader title="Edit event" description={event.title} />
      <EventForm action={action} event={event} />
    </div>
  );
}
