import { redirect } from "next/navigation";
import { auth } from "@/auth";

/** Roles allowed into the admin console at all. */
const ADMIN_ROLES = ["admin", "editor", "researcher"];

export async function getCurrentUser() {
  const session = await auth();
  return session?.user ?? null;
}

/** Guard for admin pages/actions. Redirects to /login when unauthorized. */
export async function requireAdmin() {
  const user = await getCurrentUser();
  if (!user || !ADMIN_ROLES.includes(user.role)) {
    redirect("/login");
  }
  return user;
}

/** Stricter guard for owner-only actions (user management, etc.). */
export async function requireRole(role: string) {
  const user = await getCurrentUser();
  if (!user || user.role !== role) {
    redirect("/login");
  }
  return user;
}
