"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { researchProjects } from "@/db/schema";
import { requireAdmin } from "@/lib/session";
import { orNull, parseList } from "@/lib/form";
import { slugify } from "@/lib/utils";

export type FormState = { error?: string } | undefined;

function values(fd: FormData) {
  const title = String(fd.get("title") ?? "").trim();
  if (title.length < 3) return null;
  return {
    title,
    summary: orNull(fd.get("summary")),
    heroImage: orNull(fd.get("heroImage")),
    impact: orNull(fd.get("impact")),
    githubUrl: orNull(fd.get("githubUrl")),
    datasetUrl: orNull(fd.get("datasetUrl")),
    status: (String(fd.get("status") ?? "active") as "planned" | "active" | "completed"),
    objectives: parseList(fd.get("objectives")),
    fundingPartners: parseList(fd.get("fundingPartners")),
    team: parseList(fd.get("team")),
    featured: fd.get("featured") === "on",
  };
}

export async function createProject(_p: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const v = values(fd);
  if (!v) return { error: "Title is required." };
  await db.insert(researchProjects).values({
    ...v,
    slug: `${slugify(v.title)}-${Date.now().toString(36)}`,
  });
  revalidatePath("/admin/research");
  revalidatePath("/research");
  redirect("/admin/research");
}

export async function updateProject(
  id: string,
  _p: FormState,
  fd: FormData
): Promise<FormState> {
  await requireAdmin();
  const v = values(fd);
  if (!v) return { error: "Title is required." };
  await db
    .update(researchProjects)
    .set({ ...v, updatedAt: new Date() })
    .where(eq(researchProjects.id, id));
  revalidatePath("/admin/research");
  revalidatePath("/research");
  redirect("/admin/research");
}

export async function deleteProject(id: string) {
  await requireAdmin();
  await db.delete(researchProjects).where(eq(researchProjects.id, id));
  revalidatePath("/admin/research");
  revalidatePath("/research");
}
