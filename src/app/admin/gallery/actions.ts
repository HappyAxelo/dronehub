"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { galleryItems } from "@/db/schema";
import { requireAdmin } from "@/lib/session";
import { orNull, intOrNull } from "@/lib/form";

export type FormState = { error?: string } | undefined;

function values(fd: FormData) {
  const url = String(fd.get("url") ?? "").trim();
  if (!url) return null;
  return {
    title: orNull(fd.get("title")),
    type: (String(fd.get("type") ?? "image") as string),
    url,
    thumbnail: orNull(fd.get("thumbnail")),
    category: orNull(fd.get("category")),
    sortOrder: intOrNull(fd.get("sortOrder")) ?? 0,
  };
}

export async function createGalleryItem(_p: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const v = values(fd);
  if (!v) return { error: "A file or URL is required." };
  await db.insert(galleryItems).values(v);
  revalidatePath("/admin/gallery");
  revalidatePath("/gallery");
  redirect("/admin/gallery");
}

export async function updateGalleryItem(
  id: string,
  _p: FormState,
  fd: FormData
): Promise<FormState> {
  await requireAdmin();
  const v = values(fd);
  if (!v) return { error: "A file or URL is required." };
  await db.update(galleryItems).set(v).where(eq(galleryItems.id, id));
  revalidatePath("/admin/gallery");
  revalidatePath("/gallery");
  redirect("/admin/gallery");
}

export async function deleteGalleryItem(id: string) {
  await requireAdmin();
  await db.delete(galleryItems).where(eq(galleryItems.id, id));
  revalidatePath("/admin/gallery");
  revalidatePath("/gallery");
}
