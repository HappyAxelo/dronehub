import { cn } from "@/lib/utils";

/**
 * Brand logo. Renders the admin-uploaded image when `src` is provided,
 * otherwise the bundled icon at /brand/logo-icon.png (Rwanda outline,
 * drone, green/yellow/blue field arcs). `LogoMark` is the old SVG mark.
 *
 * Presentational only (no hooks) so it works in server or client components.
 */
export function Logo({
  src,
  className,
  alt = "Drone Knowledge & Skills Hub",
}: {
  src?: string | null;
  className?: string;
  alt?: string;
}) {
  // Admin-uploaded logo wins; otherwise use the bundled brand icon.
  // eslint-disable-next-line @next/next/no-img-element
  return (
    <img
      src={src || "/brand/logo-icon.png"}
      alt={alt}
      className={cn("object-contain", className)}
    />
  );
}

export function LogoMark({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 120 104"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      {...props}
    >
      <defs>
        <linearGradient id="droneLogoGrad" x1="60" y1="8" x2="60" y2="96" gradientUnits="userSpaceOnUse">
          <stop stopColor="#003B8E" />
          <stop offset="0.55" stopColor="#0a5cc4" />
          <stop offset="1" stopColor="#1E88E5" />
        </linearGradient>
      </defs>

      <g fill="url(#droneLogoGrad)" stroke="url(#droneLogoGrad)">
        {/* arms (X) */}
        <g strokeWidth="5" strokeLinecap="round">
          <line x1="42" y1="30" x2="30" y2="20" />
          <line x1="78" y1="30" x2="90" y2="20" />
          <line x1="44" y1="40" x2="33" y2="49" />
          <line x1="76" y1="40" x2="87" y2="49" />
        </g>

        {/* rotor pods / propellers */}
        <g stroke="none">
          <ellipse cx="27" cy="19" rx="14" ry="4.5" />
          <ellipse cx="93" cy="19" rx="14" ry="4.5" />
          <ellipse cx="30" cy="50" rx="13" ry="4.5" />
          <ellipse cx="90" cy="50" rx="13" ry="4.5" />
        </g>

        {/* body */}
        <rect x="47" y="26" width="26" height="18" rx="7" stroke="none" />
        {/* camera / sensor */}
        <circle cx="60" cy="46" r="3.4" stroke="none" fill="#e6effb" opacity="0.9" />
      </g>

      {/* field / signal arcs below */}
      <g fill="none" stroke="url(#droneLogoGrad)" strokeLinecap="round">
        <path d="M42 66 Q60 58 78 66" strokeWidth="4.5" />
        <path d="M31 76 Q60 60 89 76" strokeWidth="5" />
        <path d="M21 87 Q60 63 99 87" strokeWidth="5.5" />
      </g>
    </svg>
  );
}
