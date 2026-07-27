import { Reveal } from "@/components/ui/reveal";

/** Compact cinematic banner for inner pages — matches the homepage aesthetic. */
export function PageHero({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <section className="relative overflow-hidden bg-navy-deep pt-40 pb-20">
      {/* ambient background */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-20%,#0a5cc4_0%,#02040c_65%)]" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[40vh] w-[60vw] -translate-x-1/2 rounded-full bg-deepblue-500/20 blur-[120px]" />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(30,136,229,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(30,136,229,0.4) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "linear-gradient(to top, black, transparent)",
          WebkitMaskImage: "linear-gradient(to top, black, transparent)",
        }}
      />

      <div className="container-x relative">
        <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
          <Reveal>
            <p className="eyebrow mb-5 text-deepblue-300">
              <span className="h-px w-8 bg-deepblue-400" />
              {eyebrow}
            </p>
          </Reveal>
          <Reveal index={1}>
            <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl text-balance">
              {title}
            </h1>
          </Reveal>
          {description && (
            <Reveal index={2}>
              <p className="mt-6 max-w-2xl text-lg text-slate-300">{description}</p>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
