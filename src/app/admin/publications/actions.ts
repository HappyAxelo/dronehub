"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { publications } from "@/db/schema";
import { requireAdmin } from "@/lib/session";
import { orNull, intOrNull } from "@/lib/form";

export type FormState = { error?: string } | undefined;

function values(fd: FormData) {
  const title = String(fd.get("title") ?? "").trim();
  if (title.length < 3) return null;
  return {
    title,
    authors: orNull(fd.get("authors")),
    category: orNull(fd.get("category")),
    year: intOrNull(fd.get("year")),
    venue: orNull(fd.get("venue")),
    doi: orNull(fd.get("doi")),
    pdfUrl: orNull(fd.get("pdfUrl")),
    citation: orNull(fd.get("citation")),
  };
}

export async function createPublication(_p: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const v = values(fd);
  if (!v) return { error: "Title is required." };
  await db.insert(publications).values(v);
  revalidatePath("/admin/publications");
  revalidatePath("/publications");
  redirect("/admin/publications");
}

export async function updatePublication(
  id: string,
  _p: FormState,
  fd: FormData
): Promise<FormState> {
  await requireAdmin();
  const v = values(fd);
  if (!v) return { error: "Title is required." };
  await db.update(publications).set(v).where(eq(publications.id, id));
  revalidatePath("/admin/publications");
  revalidatePath("/publications");
  redirect("/admin/publications");
}

export async function deletePublication(id: string) {
  await requireAdmin();
  await db.delete(publications).where(eq(publications.id, id));
  revalidatePath("/admin/publications");
  revalidatePath("/publications");
}
