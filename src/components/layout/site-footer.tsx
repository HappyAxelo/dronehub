import Link from "next/link";
import { footerNav } from "@/content/site";
import { NewsletterForm } from "@/components/newsletter-form";
import { Logo } from "@/components/logo";
import type { Settings } from "@/lib/settings";

export function SiteFooter({ settings }: { settings: Settings }) {
  const socials = [
    { label: "X / Twitter", href: settings.twitterUrl },
    { label: "LinkedIn", href: settings.linkedinUrl },
    { label: "YouTube", href: settings.youtubeUrl },
    { label: "GitHub", href: settings.githubUrl },
  ].filter((s) => s.href);

  return (
    <footer className="relative overflow-hidden bg-navy-deep text-slate-300">
      {/* Newsletter band */}
      <div className="relative border-b border-white/10">
        <div className="pointer-events-none absolute inset-0 bg-glow-radial opacity-60" />
        <div className="container-x relative grid gap-10 py-20 md:grid-cols-2 md:items-center">
          <div>
            <p className="eyebrow mb-4">Stay in the loop</p>
            <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
              {settings.newsletterTitle}
            </h2>
            <p className="mt-4 max-w-md text-sm text-slate-400">
              {settings.newsletterSubtitle}
            </p>
          </div>
          <NewsletterForm />
        </div>
      </div>

      {/* Links */}
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white p-1.5 shadow-glow">
              <Logo src={settings.logoUrl} className="h-full w-full" />
            </span>
            <div className="leading-tight">
              <p className="font-display font-bold text-white">{settings.shortName}</p>
              <p className="text-xs text-slate-400">ACEIoT · University of Rwanda</p>
            </div>
          </div>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-slate-400">
            {settings.footerTagline}
          </p>
          <div className="mt-6 space-y-1 text-sm text-slate-400">
            <p>{settings.addressLine1}</p>
            <p>{settings.addressLine2}</p>
            <p>{settings.addressCity}</p>
            <a href={`mailto:${settings.email}`} className="block pt-2 text-deepblue-300 hover:underline">
              {settings.email}
            </a>
          </div>
        </div>

        {footerNav.map((col) => (
          <div key={col.title}>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              {col.title}
            </h3>
            <ul className="space-y-3">
              {col.items.map((item) => (
                <li key={`${col.title}-${item.label}`}>
                  <Link
                    href={item.href}
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-4 py-6 text-xs text-slate-400 md:flex-row">
          <p>
            © {new Date().getFullYear()} {settings.org}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-white"
              >
                {s.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
