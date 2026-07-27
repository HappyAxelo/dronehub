"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { ArrowRight, Lock, ShieldCheck } from "lucide-react";
import { loginAction, type LoginState } from "./actions";

export default function LoginPage() {
  const [state, formAction] = useActionState<LoginState, FormData>(
    loginAction,
    undefined
  );

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-navy-deep px-6 py-24">
      {/* ambient glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-10%,#0a5cc4_0%,#02040c_70%)]" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[50vh] w-[50vw] -translate-x-1/2 rounded-full bg-deepblue-500/20 blur-[120px]" />

      <div className="relative w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-deepblue-500 to-deepblue-800 shadow-glow">
            <ShieldCheck className="h-7 w-7 text-white" />
          </div>
          <h1 className="font-display text-2xl font-bold text-white">
            Admin Console
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Drone Knowledge &amp; Skills Hub · ACEIoT
          </p>
        </div>

        <form
          action={formAction}
          className="glass-dark space-y-4 rounded-3xl p-8"
        >
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.15em] text-slate-400">
              Email
            </label>
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="admin@dronehub.ur.ac.rw"
              className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-deepblue-400 focus:outline-none focus:ring-1 focus:ring-deepblue-400"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.15em] text-slate-400">
              Password
            </label>
            <input
              name="password"
              type="password"
              required
              autoComplete="current-password"
              placeholder="••••••••"
              className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-deepblue-400 focus:outline-none focus:ring-1 focus:ring-deepblue-400"
            />
          </div>

          {state?.error && (
            <p className="rounded-lg bg-red-500/10 px-4 py-2.5 text-sm text-red-300">
              {state.error}
            </p>
          )}

          <SubmitButton />

          <p className="flex items-center justify-center gap-1.5 pt-2 text-xs text-slate-500">
            <Lock className="h-3 w-3" />
            Authorized personnel only
          </p>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          <Link href="/" className="transition-colors hover:text-white">
            ← Back to website
          </Link>
        </p>
      </div>
    </div>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="group flex w-full items-center justify-center gap-2 rounded-xl bg-deepblue-600 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-deepblue-500 hover:shadow-glow disabled:opacity-70"
    >
      {pending ? "Signing in…" : "Sign In"}
      {!pending && (
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      )}
    </button>
  );
}
