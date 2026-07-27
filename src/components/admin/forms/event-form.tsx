"use client";

import { useActionState } from "react";
import { Field, Text, Area, Select, FormError, SubmitBar } from "@/components/admin/form-kit";
import { MediaInput } from "@/components/admin/media-input";
import { toDatetimeLocal } from "@/lib/utils";
import type { FormState } from "@/app/admin/events/actions";
import type { InferSelectModel } from "drizzle-orm";
import type { events } from "@/db/schema";

type Event = InferSelectModel<typeof events>;

export function EventForm({
  action,
  event,
}: {
  action: (p: FormState, fd: FormData) => Promise<FormState>;
  event?: Event;
}) {
  const [state, formAction] = useActionState<FormState, FormData>(action, undefined);
  return (
    <form action={formAction} className="max-w-2xl space-y-5">
      <Field label="Title">
        <Text name="title" required defaultValue={event?.title} placeholder="Drone Innovation Day" />
      </Field>
      <Field label="Description">
        <Area name="description" defaultValue={event?.description} />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Starts at">
          <Text name="startsAt" type="datetime-local" defaultValue={toDatetimeLocal(event?.startsAt)} />
        </Field>
        <Field label="Ends at">
          <Text name="endsAt" type="datetime-local" defaultValue={toDatetimeLocal(event?.endsAt)} />
        </Field>
      </div>
      <Field label="Location">
        <Text name="location" defaultValue={event?.location} placeholder="ACEIoT, Kigali" />
      </Field>
      <Field label="Cover image">
        <MediaInput name="coverImage" defaultValue={event?.coverImage} endpoint="imageUploader" />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Registration URL">
          <Text name="registrationUrl" type="url" defaultValue={event?.registrationUrl} placeholder="https://…" />
        </Field>
        <Field label="Status">
          <Select
            name="status"
            options={["draft", "published", "archived"]}
            defaultValue={event?.status ?? "published"}
          />
        </Field>
      </div>
      <FormError error={state?.error} />
      <SubmitBar isEdit={!!event} cancelHref="/admin/events" />
    </form>
  );
}
