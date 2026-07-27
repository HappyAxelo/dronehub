"use client";

import { useActionState } from "react";
import { Field, Text, Area, FormError, SubmitBar } from "@/components/admin/form-kit";
import type { FormState } from "@/app/admin/partners/actions";
import type { InferSelectModel } from "drizzle-orm";
import type { partners } from "@/db/schema";

type Partner = InferSelectModel<typeof partners>;

export function PartnerForm({
  action,
  partner,
}: {
  action: (p: FormState, fd: FormData) => Promise<FormState>;
  partner?: Partner;
}) {
  const [state, formAction] = useActionState<FormState, FormData>(action, undefined);
  return (
    <form action={formAction} className="max-w-2xl space-y-5">
      <Field label="Name">
        <Text name="name" required defaultValue={partner?.name} placeholder="Auterion" />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Website URL">
          <Text name="url" type="url" defaultValue={partner?.url} placeholder="https://…" />
        </Field>
        <Field label="Sort order">
          <Text name="sortOrder" type="number" defaultValue={partner?.sortOrder ?? 0} />
        </Field>
      </div>
      <Field label="Logo URL" hint="Optional — a wordmark is shown if omitted.">
        <Text name="logo" type="url" defaultValue={partner?.logo} placeholder="https://…" />
      </Field>
      <Field label="Description">
        <Area name="description" defaultValue={partner?.description} rows={3} />
      </Field>
      <FormError error={state?.error} />
      <SubmitBar isEdit={!!partner} cancelHref="/admin/partners" />
    </form>
  );
}
