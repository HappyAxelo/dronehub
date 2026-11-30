"use client";

import { useState } from "react";
import { Check, Send } from "lucide-react";
import { submitMessage } from "@/app/actions/public";

const labelCls =
  "mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200";

const inputCls =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-navy placeholder:text-slate-500 focus:border-deepblue-400 focus:outline-none focus:ring-1 focus:ring-deepblue-400 dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-slate-500";

type Status = "idle" | "loading" | "done" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setStatus("loading");
    const res = await submitMessage({
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      subject: String(fd.get("subject") ?? "") || undefined,
      body: String(fd.get("body") ?? ""),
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
      <div className="flex flex-col items-center rounded-3xl border border-slate-200/70 bg-white p-10 text-center dark:border-white/10 dark:bg-white/[0.03]">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
          <Check className="h-7 w-7" />
        </span>
        <h3 className="mt-5 font-display text-xl font-bold text-navy dark:text-white">
          Message sent
        </h3>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Thank you for reaching out — we&apos;ll respond shortly.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-4 rounded-3xl border border-slate-200/70 bg-white p-8 dark:border-white/10 dark:bg-white/[0.03]"
    >
      <p className="text-xs text-slate-600 dark:text-slate-400">
        Fields marked <span aria-hidden="true">*</span>
        <span className="sr-only">with an asterisk</span> are required.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={labelCls}>
            Full name <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            required
            placeholder="Full name"
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="contact-email" className={labelCls}>
            Email <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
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
        <label htmlFor="contact-subject" className={labelCls}>
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          placeholder="Subject"
          className={inputCls}
        />
      </div>
      <div>
        <label htmlFor="contact-body" className={labelCls}>
          Message <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-body"
          name="body"
          required
          rows={5}
          placeholder="How can we help?"
          className={inputCls}
        />
      </div>
      {status === "error" && (
        <p
          role="alert"
          className="rounded-lg bg-red-500/10 px-4 py-2.5 text-sm text-red-700 dark:text-red-300"
        >
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-deepblue-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-deepblue-500 disabled:opacity-70"
      >
        {status === "loading" ? "Sending…" : "Send message"}
        {status !== "loading" && <Send className="h-4 w-4" />}
      </button>
    </form>
  );
}
