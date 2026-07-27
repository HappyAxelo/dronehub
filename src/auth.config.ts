import type { NextAuthConfig } from "next-auth";

/**
 * Edge-safe base config. Contains NO database or bcrypt imports so it can be
 * used inside middleware. The Credentials provider (Node-only) is added in
 * `src/auth.ts`.
 */
export const authConfig = {
  pages: {
    signIn: "/login",
  },
  session: { strategy: "jwt" },
  trustHost: true,
  callbacks: {
    /** Route protection for the admin area, evaluated in middleware. */
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isOnAdmin = nextUrl.pathname.startsWith("/admin");
      if (isOnAdmin) return isLoggedIn;
      return true;
    },
    /** Persist id + role onto the JWT at sign-in. */
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }
      return token;
    },
    /** Expose id + role on the session object. */
    session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
      }
      return session;
    },
  },
  providers: [], // filled in src/auth.ts
} satisfies NextAuthConfig;
