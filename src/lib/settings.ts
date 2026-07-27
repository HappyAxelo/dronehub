import "server-only";
import { db } from "@/db";
import { siteSettings, type SiteSettings } from "@/db/schema";
import { DEFAULT_SETTINGS, type Settings } from "@/lib/settings-defaults";

export { DEFAULT_SETTINGS, type Settings };

/** Merge a DB row over defaults, treating null/empty as "use default". */
function merge(row: SiteSettings | undefined): Settings {
  if (!row) return DEFAULT_SETTINGS;
  const out = { ...DEFAULT_SETTINGS };
  for (const key of Object.keys(DEFAULT_SETTINGS) as (keyof Settings)[]) {
    const val = (row as Record<string, unknown>)[key];
    if (key === "logoUrl") {
      out.logoUrl = (val as string) || null;
    } else if (typeof val === "string" && val.trim() !== "") {
      (out as Record<string, unknown>)[key] = val;
    }
  }
  return out;
}

/** The single settings row (created on first save), merged with defaults. */
export async function getSiteSettings(): Promise<Settings> {
  try {
    const [row] = await db.select().from(siteSettings).limit(1);
    return merge(row);
  } catch {
    return DEFAULT_SETTINGS;
  }
}

/** Raw row (or null) — used by the admin form to show current stored values. */
export async function getSiteSettingsRow(): Promise<SiteSettings | null> {
  try {
    const [row] = await db.select().from(siteSettings).limit(1);
    return row ?? null;
  } catch {
    return null;
  }
}
