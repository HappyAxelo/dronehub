import NextAuth from "next-auth";
import { authConfig } from "@/auth.config";

// Edge-safe: uses only the base config (no db/bcrypt). The `authorized`
// callback gates /admin routes.
export const { auth: middleware } = NextAuth(authConfig);

export const config = {
  // Run on everything except static assets and the auth API.
  matcher: ["/((?!api/auth|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
