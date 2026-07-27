import { PageHeader } from "@/components/admin/ui";
import { EventForm } from "@/components/admin/forms/event-form";
import { createEvent } from "../actions";

export default function NewEventPage() {
  return (
    <div className="p-8">
      <PageHeader title="New event" />
      <EventForm action={createEvent} />
    </div>
  );
}
