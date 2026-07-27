import { sql } from "drizzle-orm";
import { db } from "@/db";
import type { PgTable } from "drizzle-orm/pg-core";

/**
 * Count rows in a table, returning 0 if the database isn't reachable yet
 * (e.g. before DATABASE_URL is configured). Keeps the admin UI from crashing
 * during setup.
 */
export async function safeCount(table: PgTable): Promise<number> {
  try {
    const [row] = await db
      .select({ n: sql<number>`count(*)::int` })
      .from(table);
    return row?.n ?? 0;
  } catch {
    return 0;
  }
}
