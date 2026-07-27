import Link from "next/link";
import { footerNav, site } from "@/content/site";
import { NewsletterForm } from "@/components/newsletter-form";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-navy-deep text-slate-300">
      {/* Newsletter band */}
      <div className="relative border-b border-white/10">
        <div className="pointer-events-none absolute inset-0 bg-glow-radial opacity-60" />
        <div className="container-x relative grid gap-10 py-20 md:grid-cols-2 md:items-center">
          <div>
            <p className="eyebrow mb-4">Stay in the loop</p>
            <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
              Research, missions & training —
              <br />
              <span className="text-gradient">delivered to your inbox.</span>
            </h2>
            <p className="mt-4 max-w-md text-sm text-slate-400">
              Join researchers, students and partners across Africa. No noise —
              just breakthroughs from the Hub.
            </p>
          </div>
          <NewsletterForm />
        </div>
      </div>

      {/* Links */}
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-deepblue-500 to-deepblue-800 text-white shadow-glow">
              <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                <rect x="9.5" y="9.5" width="5" height="5" rx="1.4" fill="currentColor" />
                <circle cx="5" cy="5" r="2.2" stroke="currentColor" strokeWidth="1.6" />
                <circle cx="19" cy="5" r="2.2" stroke="currentColor" strokeWidth="1.6" />
                <circle cx="5" cy="19" r="2.2" stroke="currentColor" strokeWidth="1.6" />
                <circle cx="19" cy="19" r="2.2" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </span>
            <div className="leading-tight">
              <p className="font-display font-bold text-white">{site.shortName}</p>
              <p className="text-xs text-slate-500">ACEIoT · University of Rwanda</p>
            </div>
          </div>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-slate-400">
            {site.tagline}
          </p>
          <div className="mt-6 space-y-1 text-sm text-slate-400">
            <p>{site.location.line1}</p>
            <p>{site.location.line2}</p>
            <p>{site.location.city}</p>
            <p className="pt-2 text-deepblue-300">{site.email}</p>
          </div>
        </div>

        {footerNav.map((col) => (
          <div key={col.title}>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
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
        <div className="container-x flex flex-col items-center justify-between gap-4 py-6 text-xs text-slate-500 md:flex-row">
          <p>
            © {new Date().getFullYear()} {site.org}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {site.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-white"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
