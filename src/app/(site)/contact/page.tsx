import type { Metadata } from "next";
import { MapPin, Mail, Phone, Navigation } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { ContactForm } from "@/components/contact-form";
import { getSiteSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with the Drone Knowledge & Skills Hub — ACEIoT, University of Rwanda.",
};

export default async function ContactPage() {
  const settings = await getSiteSettings();
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let&apos;s build the <span className="text-gradient">future</span> of
            autonomous flight together.
          </>
        }
        description="Research collaboration, training, media or partnerships — we'd love to hear from you."
      />

      <section className="bg-white py-16 dark:bg-navy-deep md:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          {/* Info + map */}
          <Reveal>
            <div className="space-y-6">
              <div className="space-y-5 rounded-3xl border border-slate-200/70 bg-white p-8 dark:border-white/10 dark:bg-white/[0.03]">
                <InfoRow icon={MapPin} title="Location">
                  {settings.addressLine1}
                  <br />
                  {settings.addressLine2}
                  <br />
                  {settings.addressCity}
                </InfoRow>
                <InfoRow icon={Mail} title="Email">
                  <a href={`mailto:${settings.email}`} className="hover:text-deepblue-500">
                    {settings.email}
                  </a>
                </InfoRow>
                <InfoRow icon={Phone} title="Phone">
                  {settings.phone}
                </InfoRow>
              </div>

              {/* Stylized map panel (offline-safe) */}
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-slate-200/70 dark:border-white/10">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,#0a5cc4_0%,#002c6b_45%,#02040c_85%)]" />
                <div
                  className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(30,136,229,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(30,136,229,0.4) 1px, transparent 1px)",
                    backgroundSize: "40px 40px",
                  }}
                />
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                  <span className="relative flex h-16 w-16 items-center justify-center">
                    <span className="absolute inset-0 animate-ping rounded-full bg-deepblue-400/40" />
                    <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-deepblue-500 text-white shadow-glow">
                      <Navigation className="h-6 w-6" />
                    </span>
                  </span>
                  <p className="mt-4 font-display font-semibold text-white">
                    {settings.mapLabel}
                  </p>
                  <p className="text-xs text-slate-300">{settings.parent}</p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal index={1}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}

function InfoRow({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof MapPin;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-deepblue-50 text-deepblue-600 dark:bg-deepblue-500/10 dark:text-deepblue-300">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-500 dark:text-slate-400">
          {title}
        </p>
        <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {children}
        </p>
      </div>
    </div>
  );
}
