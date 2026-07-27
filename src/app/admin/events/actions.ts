"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { events } from "@/db/schema";
import { requireAdmin } from "@/lib/session";
import { orNull } from "@/lib/form";
import { slugify } from "@/lib/utils";

export type FormState = { error?: string } | undefined;

function dateOrNull(v: FormDataEntryValue | null): Date | null {
  const s = v ? String(v).trim() : "";
  if (!s) return null;
  const d = new Date(s);
  return isNaN(d.getTime()) ? null : d;
}

function values(fd: FormData) {
  const title = String(fd.get("title") ?? "").trim();
  if (title.length < 3) return null;
  return {
    title,
    description: orNull(fd.get("description")),
    coverImage: orNull(fd.get("coverImage")),
    location: orNull(fd.get("location")),
    startsAt: dateOrNull(fd.get("startsAt")),
    endsAt: dateOrNull(fd.get("endsAt")),
    registrationUrl: orNull(fd.get("registrationUrl")),
    status: (String(fd.get("status") ?? "published") as
      | "draft"
      | "published"
      | "archived"),
  };
}

export async function createEvent(_p: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const v = values(fd);
  if (!v) return { error: "Title is required." };
  await db.insert(events).values({
    ...v,
    slug: `${slugify(v.title)}-${Date.now().toString(36)}`,
  });
  revalidatePath("/admin/events");
  revalidatePath("/events");
  redirect("/admin/events");
}

export async function updateEvent(
  id: string,
  _p: FormState,
  fd: FormData
): Promise<FormState> {
  await requireAdmin();
  const v = values(fd);
  if (!v) return { error: "Title is required." };
  await db.update(events).set(v).where(eq(events.id, id));
  revalidatePath("/admin/events");
  revalidatePath("/events");
  redirect("/admin/events");
}

export async function deleteEvent(id: string) {
  await requireAdmin();
  await db.delete(events).where(eq(events.id, id));
  revalidatePath("/admin/events");
  revalidatePath("/events");
}
