"use client";

import { useActionState } from "react";
import { Field, Text, Select, FormError, SubmitBar } from "@/components/admin/form-kit";
import { MediaInput } from "@/components/admin/media-input";
import type { FormState } from "@/app/admin/gallery/actions";
import type { InferSelectModel } from "drizzle-orm";
import type { galleryItems } from "@/db/schema";

type Item = InferSelectModel<typeof galleryItems>;

export function GalleryForm({
  action,
  item,
}: {
  action: (p: FormState, fd: FormData) => Promise<FormState>;
  item?: Item;
}) {
  const [state, formAction] = useActionState<FormState, FormData>(action, undefined);
  return (
    <form action={formAction} className="max-w-2xl space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Title">
          <Text name="title" defaultValue={item?.title} placeholder="Field mission, Musanze" />
        </Field>
        <Field label="Type">
          <Select name="type" options={["image", "video"]} defaultValue={item?.type ?? "image"} />
        </Field>
      </div>
      <Field label="Media file / URL">
        <MediaInput
          name="url"
          defaultValue={item?.url}
          endpoint="mediaUploader"
          preview={false}
        />
      </Field>
      <Field label="Thumbnail (for videos)">
        <MediaInput name="thumbnail" defaultValue={item?.thumbnail} endpoint="imageUploader" />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Category">
          <Text name="category" defaultValue={item?.category} placeholder="Training" />
        </Field>
        <Field label="Sort order">
          <Text name="sortOrder" type="number" defaultValue={item?.sortOrder ?? 0} />
        </Field>
      </div>
      <FormError error={state?.error} />
      <SubmitBar isEdit={!!item} cancelHref="/admin/gallery" />
    </form>
  );
}
