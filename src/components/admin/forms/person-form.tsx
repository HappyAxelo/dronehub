"use client";

import { useActionState } from "react";
import {
  Field,
  Text,
  Area,
  Select,
  TagsArea,
  FormError,
  SubmitBar,
} from "@/components/admin/form-kit";
import { MediaInput } from "@/components/admin/media-input";
import type { FormState } from "@/app/admin/people/actions";
import type { InferSelectModel } from "drizzle-orm";
import type { faculty } from "@/db/schema";

type Person = InferSelectModel<typeof faculty>;

export function PersonForm({
  action,
  person,
}: {
  action: (p: FormState, fd: FormData) => Promise<FormState>;
  person?: Person;
}) {
  const [state, formAction] = useActionState<FormState, FormData>(action, undefined);
  return (
    <form action={formAction} className="max-w-2xl space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name">
          <Text name="name" required defaultValue={person?.name} placeholder="Dr. Jane Doe" />
        </Field>
        <Field label="Role">
          <Text name="role" defaultValue={person?.role} placeholder="Director, Drone Hub" />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Category">
          <Select
            name="category"
            options={["leadership", "researcher", "engineer", "student", "staff"]}
            defaultValue={person?.category ?? "researcher"}
          />
        </Field>
        <Field label="Sort order">
          <Text name="sortOrder" type="number" defaultValue={person?.sortOrder ?? 0} />
        </Field>
      </div>
      <Field label="Photo">
        <MediaInput name="photo" defaultValue={person?.photo} endpoint="imageUploader" />
      </Field>
      <Field label="Bio">
        <Area name="bio" defaultValue={person?.bio} />
      </Field>
      <Field label="Research interests">
        <TagsArea name="interests" defaultValue={person?.interests} />
      </Field>
      <div className="grid gap-5 sm:grid-cols-3">
        <Field label="Email">
          <Text name="email" type="email" defaultValue={person?.email} />
        </Field>
        <Field label="Google Scholar">
          <Text name="scholarUrl" type="url" defaultValue={person?.scholarUrl} />
        </Field>
        <Field label="LinkedIn">
          <Text name="linkedinUrl" type="url" defaultValue={person?.linkedinUrl} />
        </Field>
      </div>
      <FormError error={state?.error} />
      <SubmitBar isEdit={!!person} cancelHref="/admin/people" />
    </form>
  );
}
