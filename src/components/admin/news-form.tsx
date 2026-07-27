"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Button } from "@/components/admin/ui";
import { MediaInput } from "@/components/admin/media-input";
import type { NewsFormState } from "@/app/admin/news/actions";
import type { NewsPost } from "@/db/schema";

const CATEGORIES = [
  "research",
  "training",
  "events",
  "partnerships",
  "innovation",
  "awards",
  "announcements",
] as const;

const inputCls =
  "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-deepblue-400 focus:outline-none focus:ring-1 focus:ring-deepblue-400";
const labelCls =
  "mb-2 block text-xs font-semibold uppercase tracking-[0.15em] text-slate-400";

export function NewsForm({
  action,
  post,
}: {
  action: (prev: NewsFormState, formData: FormData) => Promise<NewsFormState>;
  post?: NewsPost;
}) {
  const [state, formAction] = useActionState<NewsFormState, FormData>(
    action,
    undefined
  );

  return (
    <form action={formAction} className="max-w-3xl space-y-5">
      <div>
        <label className={labelCls}>Title</label>
        <input
          name="title"
          required
          defaultValue={post?.title ?? ""}
          placeholder="Hub delivers Training of Trainers with Auterion"
          className={inputCls}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelCls}>Category</label>
          <select
            name="category"
            defaultValue={post?.category ?? "announcements"}
            className={inputCls}
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c} className="bg-navy-deep capitalize">
                {c}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelCls}>Status</label>
          <select
            name="status"
            defaultValue={post?.status ?? "draft"}
            className={inputCls}
          >
            <option value="draft" className="bg-navy-deep">Draft</option>
            <option value="published" className="bg-navy-deep">Published</option>
            <option value="archived" className="bg-navy-deep">Archived</option>
          </select>
        </div>
      </div>

      <div>
        <label className={labelCls}>Cover image</label>
        <MediaInput name="coverImage" defaultValue={post?.coverImage} endpoint="imageUploader" />
      </div>

      <div>
        <label className={labelCls}>Excerpt</label>
        <textarea
          name="excerpt"
          rows={2}
          defaultValue={post?.excerpt ?? ""}
          placeholder="One-line summary shown on cards."
          className={inputCls}
        />
      </div>

      <div>
        <label className={labelCls}>Body</label>
        <textarea
          name="body"
          rows={10}
          defaultValue={post?.body ?? ""}
          placeholder="Full article content…"
          className={inputCls}
        />
      </div>

      <label className="flex items-center gap-3 text-sm text-slate-300">
        <input
          type="checkbox"
          name="featured"
          defaultChecked={post?.featured ?? false}
          className="h-4 w-4 rounded border-white/20 bg-white/5 accent-deepblue-500"
        />
        Feature this article
      </label>

      {state?.error && (
        <p className="rounded-lg bg-red-500/10 px-4 py-2.5 text-sm text-red-300">
          {state.error}
        </p>
      )}

      <div className="flex items-center gap-3 pt-2">
        <SaveButton isEdit={!!post} />
        <Button href="/admin/news" variant="ghost">
          Cancel
        </Button>
      </div>
    </form>
  );
}

function SaveButton({ isEdit }: { isEdit: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center justify-center gap-2 rounded-xl bg-deepblue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-deepblue-500 disabled:opacity-60"
    >
      {pending ? "Saving…" : isEdit ? "Save changes" : "Create article"}
    </button>
  );
}
