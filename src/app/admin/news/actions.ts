"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { newsPosts } from "@/db/schema";
import { requireAdmin } from "@/lib/session";
import { slugify } from "@/lib/utils";

const schema = z.object({
  title: z.string().min(3, "Title is too short").max(260),
  category: z.enum([
    "research",
    "training",
    "events",
    "partnerships",
    "innovation",
    "awards",
    "announcements",
  ]),
  excerpt: z.string().max(400).optional(),
  body: z.string().optional(),
  coverImage: z.string().url().or(z.literal("")).optional(),
  status: z.enum(["draft", "published", "archived"]),
  featured: z.boolean(),
});

export type NewsFormState = { error?: string } | undefined;

function parse(formData: FormData) {
  return schema.safeParse({
    title: formData.get("title"),
    category: formData.get("category"),
    excerpt: formData.get("excerpt") || undefined,
    body: formData.get("body") || undefined,
    coverImage: formData.get("coverImage") || "",
    status: formData.get("status"),
    featured: formData.get("featured") === "on",
  });
}

export async function createNews(
  _prev: NewsFormState,
  formData: FormData
): Promise<NewsFormState> {
  const user = await requireAdmin();
  const parsed = parse(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }
  const data = parsed.data;

  await db.insert(newsPosts).values({
    title: data.title,
    slug: `${slugify(data.title)}-${Date.now().toString(36)}`,
    category: data.category,
    excerpt: data.excerpt,
    body: data.body,
    coverImage: data.coverImage || null,
    status: data.status,
    featured: data.featured,
    authorId: user.id,
    publishedAt: data.status === "published" ? new Date() : null,
  });

  revalidatePath("/admin/news");
  revalidatePath("/news");
  redirect("/admin/news");
}

export async function updateNews(
  id: string,
  _prev: NewsFormState,
  formData: FormData
): Promise<NewsFormState> {
  await requireAdmin();
  const parsed = parse(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input." };
  }
  const data = parsed.data;

  await db
    .update(newsPosts)
    .set({
      title: data.title,
      category: data.category,
      excerpt: data.excerpt,
      body: data.body,
      coverImage: data.coverImage || null,
      status: data.status,
      featured: data.featured,
      updatedAt: new Date(),
      publishedAt: data.status === "published" ? new Date() : null,
    })
    .where(eq(newsPosts.id, id));

  revalidatePath("/admin/news");
  revalidatePath("/news");
  redirect("/admin/news");
}

export async function deleteNews(id: string) {
  await requireAdmin();
  await db.delete(newsPosts).where(eq(newsPosts.id, id));
  revalidatePath("/admin/news");
  revalidatePath("/news");
}
