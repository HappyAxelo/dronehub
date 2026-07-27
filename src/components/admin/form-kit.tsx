"use client";

import { useFormStatus } from "react-dom";
import Link from "next/link";

export const inputCls =
  "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-deepblue-400 focus:outline-none focus:ring-1 focus:ring-deepblue-400";
const labelCls =
  "mb-2 block text-xs font-semibold uppercase tracking-[0.15em] text-slate-400";

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className={labelCls}>{label}</label>
      {children}
      {hint && <p className="mt-1.5 text-xs text-slate-500">{hint}</p>}
    </div>
  );
}

export function Text({
  name,
  defaultValue,
  placeholder,
  type = "text",
  required,
}: {
  name: string;
  defaultValue?: string | number | null;
  placeholder?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <input
      name={name}
      type={type}
      required={required}
      defaultValue={defaultValue ?? undefined}
      placeholder={placeholder}
      className={inputCls}
    />
  );
}

export function Area({
  name,
  defaultValue,
  placeholder,
  rows = 4,
}: {
  name: string;
  defaultValue?: string | null;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <textarea
      name={name}
      rows={rows}
      defaultValue={defaultValue ?? undefined}
      placeholder={placeholder}
      className={inputCls}
    />
  );
}

export function Select({
  name,
  options,
  defaultValue,
}: {
  name: string;
  options: readonly string[];
  defaultValue?: string;
}) {
  return (
    <select name={name} defaultValue={defaultValue} className={inputCls}>
      {options.map((o) => (
        <option key={o} value={o} className="bg-navy-deep capitalize">
          {o}
        </option>
      ))}
    </select>
  );
}

export function Checkbox({
  name,
  label,
  defaultChecked,
}: {
  name: string;
  label: string;
  defaultChecked?: boolean;
}) {
  return (
    <label className="flex items-center gap-3 text-sm text-slate-300">
      <input
        type="checkbox"
        name={name}
        defaultChecked={defaultChecked}
        className="h-4 w-4 rounded border-white/20 bg-white/5 accent-deepblue-500"
      />
      {label}
    </label>
  );
}

/** Textarea whose lines/commas become an array on submit. */
export function TagsArea({
  name,
  defaultValue,
  hint = "One per line, or comma-separated.",
}: {
  name: string;
  defaultValue?: string[] | null;
  hint?: string;
}) {
  return (
    <>
      <textarea
        name={name}
        rows={3}
        defaultValue={(defaultValue ?? []).join("\n")}
        className={inputCls}
      />
      <p className="mt-1.5 text-xs text-slate-500">{hint}</p>
    </>
  );
}

export function FormError({ error }: { error?: string }) {
  if (!error) return null;
  return (
    <p className="rounded-lg bg-red-500/10 px-4 py-2.5 text-sm text-red-300">{error}</p>
  );
}

export function SubmitBar({
  isEdit,
  cancelHref,
}: {
  isEdit: boolean;
  cancelHref: string;
}) {
  const { pending } = useFormStatus();
  return (
    <div className="flex items-center gap-3 pt-2">
      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-deepblue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-deepblue-500 disabled:opacity-60"
      >
        {pending ? "Saving…" : isEdit ? "Save changes" : "Create"}
      </button>
      <Link
        href={cancelHref}
        className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/5"
      >
        Cancel
      </Link>
    </div>
  );
}
