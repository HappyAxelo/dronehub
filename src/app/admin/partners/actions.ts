"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { partners } from "@/db/schema";
import { requireAdmin } from "@/lib/session";
import { orNull, intOrNull } from "@/lib/form";

export type FormState = { error?: string } | undefined;

function values(fd: FormData) {
  const name = String(fd.get("name") ?? "").trim();
  if (name.length < 2) return null;
  return {
    name,
    url: orNull(fd.get("url")),
    logo: orNull(fd.get("logo")),
    description: orNull(fd.get("description")),
    sortOrder: intOrNull(fd.get("sortOrder")) ?? 0,
  };
}

export async function createPartner(_p: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const v = values(fd);
  if (!v) return { error: "Name is required." };
  await db.insert(partners).values(v);
  revalidatePath("/admin/partners");
  revalidatePath("/");
  redirect("/admin/partners");
}

export async function updatePartner(
  id: string,
  _p: FormState,
  fd: FormData
): Promise<FormState> {
  await requireAdmin();
  const v = values(fd);
  if (!v) return { error: "Name is required." };
  await db.update(partners).set(v).where(eq(partners.id, id));
  revalidatePath("/admin/partners");
  revalidatePath("/");
  redirect("/admin/partners");
}

export async function deletePartner(id: string) {
  await requireAdmin();
  await db.delete(partners).where(eq(partners.id, id));
  revalidatePath("/admin/partners");
  revalidatePath("/");
}
