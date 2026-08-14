"use server";

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { siteSettings } from "@/db/schema";
import { requireAdmin } from "@/lib/session";
import { orNull } from "@/lib/form";

export type FormState = { ok?: boolean; error?: string } | undefined;

const FIELDS = [
  "logoUrl",
  "siteName",
  "shortName",
  "org",
  "parent",
  "tagline",
  "aboutIntro",
  "mission",
  "vision",
  "email",
  "phone",
  "addressLine1",
  "addressLine2",
  "addressCity",
  "mapLabel",
  "heroEyebrow",
  "heroLine1",
  "heroLine2",
  "heroLine3",
  "heroSubtitle",
  "heroCtaPrimary",
  "heroCtaPrimaryHref",
  "heroCtaSecondary",
  "heroCtaSecondaryHref",
  "newsletterTitle",
  "newsletterSubtitle",
  "footerTagline",
  "twitterUrl",
  "linkedinUrl",
  "youtubeUrl",
  "githubUrl",
] as const;

export async function updateSettings(_p: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();

  const values: Record<string, string | null> = {};
  for (const f of FIELDS) values[f] = orNull(fd.get(f));

  try {
    const [existing] = await db.select({ id: siteSettings.id }).from(siteSettings).limit(1);
    if (existing) {
      await db
        .update(siteSettings)
        .set({ ...values, updatedAt: new Date() })
        .where(eq(siteSettings.id, existing.id));
    } else {
      await db.insert(siteSettings).values(values);
    }
  } catch {
    return { error: "Could not save settings. Please try again." };
  }

  // These read settings, so refresh them.
  revalidatePath("/", "layout");
  return { ok: true };
}
