"use client";

import { useActionState } from "react";
import {
  Field,
  Text,
  Area,
  Select,
  Checkbox,
  TagsArea,
  FormError,
  SubmitBar,
} from "@/components/admin/form-kit";
import { MediaInput } from "@/components/admin/media-input";
import type { FormState } from "@/app/admin/research/actions";
import type { InferSelectModel } from "drizzle-orm";
import type { researchProjects } from "@/db/schema";

type Project = InferSelectModel<typeof researchProjects>;

export function ResearchForm({
  action,
  project,
}: {
  action: (p: FormState, fd: FormData) => Promise<FormState>;
  project?: Project;
}) {
  const [state, formAction] = useActionState<FormState, FormData>(action, undefined);
  return (
    <form action={formAction} className="max-w-2xl space-y-5">
      <Field label="Title">
        <Text name="title" required defaultValue={project?.title} />
      </Field>
      <Field label="Summary">
        <Area name="summary" defaultValue={project?.summary} />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Status">
          <Select
            name="status"
            options={["planned", "active", "completed"]}
            defaultValue={project?.status ?? "active"}
          />
        </Field>
        <div className="flex items-end pb-3">
          <Checkbox name="featured" label="Feature this project" defaultChecked={project?.featured} />
        </div>
      </div>
      <Field label="Objectives">
        <TagsArea name="objectives" defaultValue={project?.objectives} />
      </Field>
      <Field label="Funding partners">
        <TagsArea name="fundingPartners" defaultValue={project?.fundingPartners} />
      </Field>
      <Field label="Team">
        <TagsArea name="team" defaultValue={project?.team} />
      </Field>
      <Field label="Impact">
        <Area name="impact" defaultValue={project?.impact} rows={2} />
      </Field>
      <Field label="Hero image">
        <MediaInput name="heroImage" defaultValue={project?.heroImage} endpoint="imageUploader" />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="GitHub URL">
          <Text name="githubUrl" type="url" defaultValue={project?.githubUrl} placeholder="https://github.com/…" />
        </Field>
        <Field label="Dataset URL">
          <Text name="datasetUrl" type="url" defaultValue={project?.datasetUrl} placeholder="https://…" />
        </Field>
      </div>
      <FormError error={state?.error} />
      <SubmitBar isEdit={!!project} cancelHref="/admin/research" />
    </form>
  );
}
