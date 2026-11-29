import type { ReactNode } from "react";

/* ---------- Layout ---------- */

/** tone="night" = abyss background, tone="day" = paper background. */
export function Section({
  id,
  tone,
  children,
  className = "",
}: {
  id: string;
  tone: "night" | "day";
  children: ReactNode;
  className?: string;
}) {
  const toneClass = tone === "day" ? "tone-day bg-paper text-ink" : "bg-abyss text-[#eaf0ff]";
  return (
    <section id={id} className={`${toneClass} py-24 sm:py-32 ${className}`}>
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-10">{children}</div>
    </section>
  );
}

export function Heading({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={`font-display text-balance text-4xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl ${className}`}
    >
      {children}
    </h2>
  );
}

/* ---------- Icons (inline, no dependency) ---------- */

type IconProps = { className?: string };

function Svg({ children, className = "h-4 w-4" }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

export const ArrowUpRight = ({ className }: IconProps) => (
  <Svg className={className ?? "h-3.5 w-3.5"}>
    <path d="M7 17 17 7M8 7h9v9" />
  </Svg>
);

export const Plus = ({ className }: IconProps) => (
  <Svg className={className}>
    <path d="M12 5v14M5 12h14" />
  </Svg>
);

export const Close = ({ className }: IconProps) => (
  <Svg className={className}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Svg>
);

export const Menu = ({ className }: IconProps) => (
  <Svg className={className ?? "h-5 w-5"}>
    <path d="M4 8h16M4 16h16" />
  </Svg>
);

export const Copy = ({ className }: IconProps) => (
  <Svg className={className}>
    <rect x="9" y="9" width="11" height="11" rx="2" />
    <path d="M5 15V6a2 2 0 0 1 2-2h9" />
  </Svg>
);

export const Check = ({ className }: IconProps) => (
  <Svg className={className}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </Svg>
);

/** Brand mark: a 2×2 block of bits with one switched on. */
export function Logo({ className = "h-7 w-7" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <rect x="2" y="2" width="12" height="12" rx="3.5" fill="#eaf0ff" />
      <rect x="18" y="2" width="12" height="12" rx="3.5" fill="#3dffc5" />
      <rect x="2" y="18" width="12" height="12" rx="3.5" fill="#2f4bff" />
      <rect x="18" y="18" width="12" height="12" rx="3.5" fill="#eaf0ff" fillOpacity="0.28" />
    </svg>
  );
}
