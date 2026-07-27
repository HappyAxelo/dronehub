"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { droneFleet } from "@/db/schema";
import { requireAdmin } from "@/lib/session";
import { orNull, intOrNull, parseList, parseKeyValues } from "@/lib/form";
import { slugify } from "@/lib/utils";

export type FormState = { error?: string } | undefined;

function values(fd: FormData) {
  const name = String(fd.get("name") ?? "").trim();
  if (name.length < 2) return null;
  return {
    name,
    category: orNull(fd.get("category")),
    image: orNull(fd.get("image")),
    video: orNull(fd.get("video")),
    payload: orNull(fd.get("payload")),
    endurance: orNull(fd.get("endurance")),
    range: orNull(fd.get("range")),
    software: orNull(fd.get("software")),
    applications: parseList(fd.get("applications")),
    sensors: parseList(fd.get("sensors")),
    specs: parseKeyValues(fd.get("specs")),
    sortOrder: intOrNull(fd.get("sortOrder")) ?? 0,
  };
}

export async function createDrone(_p: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const v = values(fd);
  if (!v) return { error: "Name is required." };
  await db.insert(droneFleet).values({
    ...v,
    slug: `${slugify(v.name)}-${Date.now().toString(36)}`,
  });
  revalidatePath("/admin/fleet");
  revalidatePath("/fleet");
  redirect("/admin/fleet");
}

export async function updateDrone(
  id: string,
  _p: FormState,
  fd: FormData
): Promise<FormState> {
  await requireAdmin();
  const v = values(fd);
  if (!v) return { error: "Name is required." };
  await db.update(droneFleet).set(v).where(eq(droneFleet.id, id));
  revalidatePath("/admin/fleet");
  revalidatePath("/fleet");
  redirect("/admin/fleet");
}

export async function deleteDrone(id: string) {
  await requireAdmin();
  await db.delete(droneFleet).where(eq(droneFleet.id, id));
  revalidatePath("/admin/fleet");
  revalidatePath("/fleet");
}
