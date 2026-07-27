"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { trainingPrograms } from "@/db/schema";
import { requireAdmin } from "@/lib/session";
import { orNull, intOrNull, parseList } from "@/lib/form";
import { slugify } from "@/lib/utils";

export type FormState = { error?: string } | undefined;

function values(fd: FormData) {
  const title = String(fd.get("title") ?? "").trim();
  if (title.length < 3) return null;
  const cohort = String(fd.get("nextCohort") ?? "").trim();
  return {
    title,
    summary: orNull(fd.get("summary")),
    duration: orNull(fd.get("duration")),
    level: orNull(fd.get("level")),
    topics: parseList(fd.get("topics")),
    nextCohort: cohort || null,
    certification: fd.get("certification") === "on",
    sortOrder: intOrNull(fd.get("sortOrder")) ?? 0,
  };
}

export async function createProgram(_p: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const v = values(fd);
  if (!v) return { error: "Title is required." };
  await db.insert(trainingPrograms).values({
    ...v,
    slug: `${slugify(v.title)}-${Date.now().toString(36)}`,
  });
  revalidatePath("/admin/training");
  revalidatePath("/training");
  redirect("/admin/training");
}

export async function updateProgram(
  id: string,
  _p: FormState,
  fd: FormData
): Promise<FormState> {
  await requireAdmin();
  const v = values(fd);
  if (!v) return { error: "Title is required." };
  await db.update(trainingPrograms).set(v).where(eq(trainingPrograms.id, id));
  revalidatePath("/admin/training");
  revalidatePath("/training");
  redirect("/admin/training");
}

export async function deleteProgram(id: string) {
  await requireAdmin();
  await db.delete(trainingPrograms).where(eq(trainingPrograms.id, id));
  revalidatePath("/admin/training");
  revalidatePath("/training");
}
