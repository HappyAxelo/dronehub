"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Check } from "lucide-react";
import { Field, Text, Area } from "@/components/admin/form-kit";
import { MediaInput } from "@/components/admin/media-input";
import { updateSettings, type FormState } from "@/app/admin/settings/actions";
import type { SiteSettings } from "@/db/schema";
import { DEFAULT_SETTINGS } from "@/lib/settings-defaults";

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
      <h2 className="mb-5 font-display text-lg font-semibold text-white">{title}</h2>
      <div className="space-y-5">{children}</div>
    </section>
  );
}

export function SettingsForm({ row }: { row: SiteSettings | null }) {
  const [state, formAction] = useActionState<FormState, FormData>(updateSettings, undefined);
  const v = (k: keyof typeof DEFAULT_SETTINGS) =>
    (row?.[k as keyof SiteSettings] as string | null | undefined) ?? undefined;
  const ph = DEFAULT_SETTINGS;

  return (
    <form action={formAction} className="max-w-3xl space-y-6">
      <Group title="Brand & identity">
        <Field label="Logo" hint="Upload your logo (PNG/SVG). Shown in the header, footer and login.">
          <MediaInput name="logoUrl" defaultValue={v("logoUrl")} endpoint="imageUploader" />
        </Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Site name">
            <Text name="siteName" defaultValue={v("siteName")} placeholder={ph.siteName} />
          </Field>
          <Field label="Short name" hint="Shown next to the logo.">
            <Text name="shortName" defaultValue={v("shortName")} placeholder={ph.shortName} />
          </Field>
        </div>
        <Field label="Organization">
          <Text name="org" defaultValue={v("org")} placeholder={ph.org} />
        </Field>
        <Field label="Parent institution">
          <Text name="parent" defaultValue={v("parent")} placeholder={ph.parent} />
        </Field>
        <Field label="Tagline">
          <Area name="tagline" defaultValue={v("tagline")} rows={2} />
        </Field>
      </Group>

      <Group title="About · Mission & Vision">
        <Field label="About intro" hint="Lead paragraph on the About page.">
          <Area name="aboutIntro" defaultValue={v("aboutIntro")} rows={3} />
        </Field>
        <Field label="Mission">
          <Area name="mission" defaultValue={v("mission")} rows={3} />
        </Field>
        <Field label="Vision">
          <Area name="vision" defaultValue={v("vision")} rows={3} />
        </Field>
      </Group>

      <Group title="Contact">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Email">
            <Text name="email" type="email" defaultValue={v("email")} placeholder={ph.email} />
          </Field>
          <Field label="Phone">
            <Text name="phone" defaultValue={v("phone")} placeholder={ph.phone} />
          </Field>
        </div>
        <Field label="Address line 1">
          <Text name="addressLine1" defaultValue={v("addressLine1")} placeholder={ph.addressLine1} />
        </Field>
        <Field label="Address line 2">
          <Text name="addressLine2" defaultValue={v("addressLine2")} placeholder={ph.addressLine2} />
        </Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="City / street">
            <Text name="addressCity" defaultValue={v("addressCity")} placeholder={ph.addressCity} />
          </Field>
          <Field label="Map label">
            <Text name="mapLabel" defaultValue={v("mapLabel")} placeholder={ph.mapLabel} />
          </Field>
        </div>
      </Group>

      <Group title="Homepage hero">
        <Field label="Eyebrow (small label above the headline)">
          <Text name="heroEyebrow" defaultValue={v("heroEyebrow")} placeholder={ph.heroEyebrow} />
        </Field>
        <div className="grid gap-5 sm:grid-cols-3">
          <Field label="Headline line 1">
            <Text name="heroLine1" defaultValue={v("heroLine1")} placeholder={ph.heroLine1} />
          </Field>
          <Field label="Headline line 2">
            <Text name="heroLine2" defaultValue={v("heroLine2")} placeholder={ph.heroLine2} />
          </Field>
          <Field label="Headline line 3 (accent)">
            <Text name="heroLine3" defaultValue={v("heroLine3")} placeholder={ph.heroLine3} />
          </Field>
        </div>
        <Field label="Sub-headline">
          <Area name="heroSubtitle" defaultValue={v("heroSubtitle")} rows={2} />
        </Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Primary button text">
            <Text name="heroCtaPrimary" defaultValue={v("heroCtaPrimary")} placeholder={ph.heroCtaPrimary} />
          </Field>
          <Field label="Primary button link">
            <Text name="heroCtaPrimaryHref" defaultValue={v("heroCtaPrimaryHref")} placeholder={ph.heroCtaPrimaryHref} />
          </Field>
          <Field label="Secondary button text">
            <Text name="heroCtaSecondary" defaultValue={v("heroCtaSecondary")} placeholder={ph.heroCtaSecondary} />
          </Field>
          <Field label="Secondary button link">
            <Text name="heroCtaSecondaryHref" defaultValue={v("heroCtaSecondaryHref")} placeholder={ph.heroCtaSecondaryHref} />
          </Field>
        </div>
      </Group>

      <Group title="Newsletter">
        <Field label="Newsletter title">
          <Area name="newsletterTitle" defaultValue={v("newsletterTitle")} rows={2} />
        </Field>
        <Field label="Newsletter subtitle">
          <Area name="newsletterSubtitle" defaultValue={v("newsletterSubtitle")} rows={2} />
        </Field>
      </Group>

      <Group title="Footer & social links">
        <Field label="Footer tagline">
          <Area name="footerTagline" defaultValue={v("footerTagline")} rows={2} />
        </Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="X / Twitter URL">
            <Text name="twitterUrl" type="url" defaultValue={v("twitterUrl")} placeholder="https://twitter.com/…" />
          </Field>
          <Field label="LinkedIn URL">
            <Text name="linkedinUrl" type="url" defaultValue={v("linkedinUrl")} placeholder="https://linkedin.com/…" />
          </Field>
          <Field label="YouTube URL">
            <Text name="youtubeUrl" type="url" defaultValue={v("youtubeUrl")} placeholder="https://youtube.com/…" />
          </Field>
          <Field label="GitHub URL">
            <Text name="githubUrl" type="url" defaultValue={v("githubUrl")} placeholder="https://github.com/…" />
          </Field>
        </div>
      </Group>

      {state?.error && (
        <p className="rounded-lg bg-red-500/10 px-4 py-2.5 text-sm text-red-300">{state.error}</p>
      )}

      <div className="sticky bottom-0 flex items-center gap-4 border-t border-white/10 bg-navy/80 py-4 backdrop-blur">
        <SaveButton />
        {state?.ok && (
          <span className="inline-flex items-center gap-1.5 text-sm text-emerald-300">
            <Check className="h-4 w-4" /> Saved
          </span>
        )}
      </div>
    </form>
  );
}

function SaveButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center justify-center gap-2 rounded-xl bg-deepblue-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-deepblue-500 disabled:opacity-60"
    >
      {pending ? "Saving…" : "Save settings"}
    </button>
  );
}
