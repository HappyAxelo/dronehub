"use client";

import { useActionState } from "react";
import {
  Field,
  Text,
  Area,
  Checkbox,
  TagsArea,
  FormError,
  SubmitBar,
} from "@/components/admin/form-kit";
import type { FormState } from "@/app/admin/training/actions";
import type { InferSelectModel } from "drizzle-orm";
import type { trainingPrograms } from "@/db/schema";

type Program = InferSelectModel<typeof trainingPrograms>;

export function ProgramForm({
  action,
  program,
}: {
  action: (p: FormState, fd: FormData) => Promise<FormState>;
  program?: Program;
}) {
  const [state, formAction] = useActionState<FormState, FormData>(action, undefined);
  return (
    <form action={formAction} className="max-w-2xl space-y-5">
      <Field label="Title">
        <Text name="title" required defaultValue={program?.title} placeholder="Drone Pilot Training" />
      </Field>
      <Field label="Summary">
        <Area name="summary" defaultValue={program?.summary} rows={3} />
      </Field>
      <div className="grid gap-5 sm:grid-cols-3">
        <Field label="Duration">
          <Text name="duration" defaultValue={program?.duration} placeholder="2 weeks" />
        </Field>
        <Field label="Level">
          <Text name="level" defaultValue={program?.level} placeholder="Beginner" />
        </Field>
        <Field label="Next cohort">
          <Text name="nextCohort" type="date" defaultValue={program?.nextCohort ?? undefined} />
        </Field>
      </div>
      <Field label="Topics">
        <TagsArea name="topics" defaultValue={program?.topics} />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Sort order">
          <Text name="sortOrder" type="number" defaultValue={program?.sortOrder ?? 0} />
        </Field>
        <div className="flex items-end pb-3">
          <Checkbox
            name="certification"
            label="Offers certification"
            defaultChecked={program?.certification ?? true}
          />
        </div>
      </div>
      <FormError error={state?.error} />
      <SubmitBar isEdit={!!program} cancelHref="/admin/training" />
    </form>
  );
}
