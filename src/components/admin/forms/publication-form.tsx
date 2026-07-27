"use client";

import { useActionState } from "react";
import { Field, Text, Area, FormError, SubmitBar } from "@/components/admin/form-kit";
import type { FormState } from "@/app/admin/publications/actions";
import type { InferSelectModel } from "drizzle-orm";
import type { publications } from "@/db/schema";

type Publication = InferSelectModel<typeof publications>;

export function PublicationForm({
  action,
  publication,
}: {
  action: (p: FormState, fd: FormData) => Promise<FormState>;
  publication?: Publication;
}) {
  const [state, formAction] = useActionState<FormState, FormData>(action, undefined);
  return (
    <form action={formAction} className="max-w-2xl space-y-5">
      <Field label="Title">
        <Text name="title" required defaultValue={publication?.title} />
      </Field>
      <Field label="Authors">
        <Text name="authors" defaultValue={publication?.authors} placeholder="A. Author, B. Author" />
      </Field>
      <div className="grid gap-5 sm:grid-cols-3">
        <Field label="Year">
          <Text name="year" type="number" defaultValue={publication?.year} placeholder="2026" />
        </Field>
        <Field label="Category">
          <Text name="category" defaultValue={publication?.category} placeholder="Journal paper" />
        </Field>
        <Field label="DOI">
          <Text name="doi" defaultValue={publication?.doi} placeholder="10.1109/…" />
        </Field>
      </div>
      <Field label="Venue">
        <Text name="venue" defaultValue={publication?.venue} placeholder="IEEE Transactions on…" />
      </Field>
      <Field label="PDF URL">
        <Text name="pdfUrl" type="url" defaultValue={publication?.pdfUrl} placeholder="https://…" />
      </Field>
      <Field label="Citation">
        <Area name="citation" defaultValue={publication?.citation} rows={3} />
      </Field>
      <FormError error={state?.error} />
      <SubmitBar isEdit={!!publication} cancelHref="/admin/publications" />
    </form>
  );
}
