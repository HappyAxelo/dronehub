import { Reveal } from "./reveal";
import { cn } from "@/lib/utils";

interface Props {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  dark = false,
  className,
}: Props) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <Reveal>
          <p className="eyebrow mb-4">
            <span className="h-px w-6 bg-deepblue-500" />
            {eyebrow}
          </p>
        </Reveal>
      )}
      <Reveal index={1}>
        <h2
          className={cn(
            "font-display text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl md:text-5xl text-balance",
            dark ? "text-white" : "text-navy dark:text-white"
          )}
        >
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal index={2}>
          <p
            className={cn(
              "mt-5 text-base leading-relaxed sm:text-lg",
              dark ? "text-slate-300" : "text-slate-600 dark:text-slate-400"
            )}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
