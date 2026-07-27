import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  // Surfaces a clear message instead of a cryptic driver error during setup.
  console.warn(
    "[db] DATABASE_URL is not set — add your Neon connection string to .env.local"
  );
}

// Reuse a single client across hot reloads in dev.
const globalForDb = globalThis as unknown as {
  __pg?: ReturnType<typeof postgres>;
};

const client =
  globalForDb.__pg ??
  postgres(connectionString ?? "postgres://invalid", {
    prepare: false,
    max: 1,
  });

if (process.env.NODE_ENV !== "production") globalForDb.__pg = client;

export const db = drizzle(client, { schema });
export { schema };
