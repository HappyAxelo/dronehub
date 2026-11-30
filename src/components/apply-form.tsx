"use client";

import { useState } from "react";
import { Check, Send } from "lucide-react";
import { submitApplication } from "@/app/actions/public";

const labelCls = "mb-1.5 block text-sm font-medium text-slate-200";

const inputCls =
  "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-deepblue-400 focus:outline-none focus:ring-1 focus:ring-deepblue-400";

type Status = "idle" | "loading" | "done" | "error";

export function ApplyForm({
  programs,
}: {
  programs: { slug: string; title: string }[];
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setStatus("loading");
    const res = await submitApplication({
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      organization: String(fd.get("organization") ?? "") || undefined,
      programSlug: String(fd.get("programSlug") ?? "") || undefined,
      message: String(fd.get("message") ?? "") || undefined,
    });
    if (res.ok) {
      setStatus("done");
      e.currentTarget.reset();
    } else {
      setError(res.error ?? "Something went wrong.");
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="glass-dark flex flex-col items-center rounded-3xl p-10 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
          <Check className="h-7 w-7" />
        </span>
        <h3 className="mt-5 font-display text-xl font-bold text-white">
          Application received
        </h3>
        <p className="mt-2 text-sm text-slate-400">
          Our training team will be in touch. Thank you for your interest.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="glass-dark space-y-4 rounded-3xl p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="apply-name" className={labelCls}>
            Full name <span aria-hidden="true">*</span>
          </label>
          <input
            id="apply-name"
            name="name"
            autoComplete="name"
            required
            placeholder="Full name"
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="apply-email" className={labelCls}>
            Email <span aria-hidden="true">*</span>
          </label>
          <input
            id="apply-email"
            name="email"
            autoComplete="email"
            type="email"
            required
            placeholder="Email"
            className={inputCls}
          />
        </div>
      </div>
      <div>
        <label htmlFor="apply-organization" className={labelCls}>
          Organization (optional)
        </label>
        <input
          id="apply-organization"
          name="organization"
          autoComplete="organization"
          placeholder="Organization (optional)"
          className={inputCls}
        />
      </div>
      <div>
        <label htmlFor="apply-programSlug" className={labelCls}>
          Program (optional)
        </label>
        <select
          id="apply-programSlug"
          name="programSlug"
          defaultValue=""
          className={inputCls}
        >
          <option value="" className="bg-navy-deep">
            Select a program (optional)
          </option>
          {programs.map((p) => (
            <option key={p.slug} value={p.slug} className="bg-navy-deep">
              {p.title}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="apply-message" className={labelCls}>
          Your goals (optional)
        </label>
        <textarea
          id="apply-message"
          name="message"
          rows={4}
          placeholder="Tell us about your goals (optional)"
          className={inputCls}
        />
      </div>
      {status === "error" && (
        <p
          role="alert"
          className="rounded-lg bg-red-500/10 px-4 py-2.5 text-sm text-red-300"
        >
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-deepblue-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-deepblue-500 disabled:opacity-70"
      >
        {status === "loading" ? "Submitting…" : "Submit application"}
        {status !== "loading" && <Send className="h-4 w-4" />}
      </button>
    </form>
  );
}
