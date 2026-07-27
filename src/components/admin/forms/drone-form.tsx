"use client";

import { useActionState } from "react";
import {
  Field,
  Text,
  Area,
  TagsArea,
  FormError,
  SubmitBar,
  inputCls,
} from "@/components/admin/form-kit";
import { MediaInput } from "@/components/admin/media-input";
import type { FormState } from "@/app/admin/fleet/actions";
import type { InferSelectModel } from "drizzle-orm";
import type { droneFleet } from "@/db/schema";

type Drone = InferSelectModel<typeof droneFleet>;

export function DroneForm({
  action,
  drone,
}: {
  action: (p: FormState, fd: FormData) => Promise<FormState>;
  drone?: Drone;
}) {
  const [state, formAction] = useActionState<FormState, FormData>(action, undefined);
  const specsText = Object.entries(drone?.specs ?? {})
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");

  return (
    <form action={formAction} className="max-w-2xl space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name">
          <Text name="name" required defaultValue={drone?.name} placeholder="DJI Mavic 3 Enterprise" />
        </Field>
        <Field label="Category">
          <Text name="category" defaultValue={drone?.category} placeholder="Survey & Mapping" />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Payload">
          <Text name="payload" defaultValue={drone?.payload} placeholder="Integrated RTK" />
        </Field>
        <Field label="Endurance">
          <Text name="endurance" defaultValue={drone?.endurance} placeholder="45 min" />
        </Field>
        <Field label="Range">
          <Text name="range" defaultValue={drone?.range} placeholder="15 km" />
        </Field>
        <Field label="Software">
          <Text name="software" defaultValue={drone?.software} placeholder="PX4 · QGroundControl" />
        </Field>
      </div>
      <Field label="Applications">
        <TagsArea name="applications" defaultValue={drone?.applications} />
      </Field>
      <Field label="Sensors">
        <TagsArea name="sensors" defaultValue={drone?.sensors} />
      </Field>
      <Field label="Specifications" hint="One per line as “key: value”.">
        <textarea
          name="specs"
          rows={4}
          defaultValue={specsText}
          placeholder={"Weight: 920 g\nMax speed: 21 m/s"}
          className={inputCls}
        />
      </Field>
      <Field label="Image">
        <MediaInput name="image" defaultValue={drone?.image} endpoint="imageUploader" />
      </Field>
      <Field label="Video">
        <MediaInput
          name="video"
          defaultValue={drone?.video}
          endpoint="mediaUploader"
          preview={false}
        />
      </Field>
      <Field label="Sort order">
        <Text name="sortOrder" type="number" defaultValue={drone?.sortOrder ?? 0} />
      </Field>
      <FormError error={state?.error} />
      <SubmitBar isEdit={!!drone} cancelHref="/admin/fleet" />
    </form>
  );
}
