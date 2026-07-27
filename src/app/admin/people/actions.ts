"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { faculty } from "@/db/schema";
import { requireAdmin } from "@/lib/session";
import { orNull, intOrNull, parseList } from "@/lib/form";
import { slugify } from "@/lib/utils";

export type FormState = { error?: string } | undefined;

function values(fd: FormData) {
  const name = String(fd.get("name") ?? "").trim();
  if (name.length < 2) return null;
  return {
    name,
    role: orNull(fd.get("role")),
    category: orNull(fd.get("category")) ?? "staff",
    photo: orNull(fd.get("photo")),
    bio: orNull(fd.get("bio")),
    interests: parseList(fd.get("interests")),
    email: orNull(fd.get("email")),
    scholarUrl: orNull(fd.get("scholarUrl")),
    linkedinUrl: orNull(fd.get("linkedinUrl")),
    sortOrder: intOrNull(fd.get("sortOrder")) ?? 0,
  };
}

export async function createPerson(_p: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const v = values(fd);
  if (!v) return { error: "Name is required." };
  await db.insert(faculty).values({
    ...v,
    slug: `${slugify(v.name)}-${Date.now().toString(36)}`,
  });
  revalidatePath("/admin/people");
  revalidatePath("/people");
  redirect("/admin/people");
}

export async function updatePerson(
  id: string,
  _p: FormState,
  fd: FormData
): Promise<FormState> {
  await requireAdmin();
  const v = values(fd);
  if (!v) return { error: "Name is required." };
  await db.update(faculty).set(v).where(eq(faculty.id, id));
  revalidatePath("/admin/people");
  revalidatePath("/people");
  redirect("/admin/people");
}

export async function deletePerson(id: string) {
  await requireAdmin();
  await db.delete(faculty).where(eq(faculty.id, id));
  revalidatePath("/admin/people");
  revalidatePath("/people");
}
