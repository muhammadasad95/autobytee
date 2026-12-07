import type { ReactNode } from "react";
import type { ServiceIcon } from "@/data/site";

/* ---------- Layout ---------- */

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[80rem] px-5 md:px-8 lg:px-10 ${className}`}>{children}</div>;
}

/**
 * Page band. tone="ground" is the page background, tone="surface" the slightly
 * lighter one, so neighbouring sections read as separate bands.
 * tabIndex lets in-page links move keyboard focus here.
 */
export function Section({
  id,
  tone = "ground",
  children,
  className = "",
}: {
  id: string;
  tone?: "ground" | "surface";
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      tabIndex={-1}
      className={`${tone === "surface" ? "bg-surface" : "bg-ground"} py-24 md:py-32 ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

export function Heading({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <h2
      id={id}
      className={`font-display text-balance text-[clamp(2.1rem,4.6vw,3.75rem)] font-semibold leading-[1.04] ${className}`}
    >
      {children}
    </h2>
  );
}

/** The closing phrase of a heading, in the accent typeface and colour. */
export function Accent({ children }: { children: ReactNode }) {
  return <em className="accent">{children}</em>;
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

export const ArrowRight = ({ className }: IconProps) => (
  <Svg className={className}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Svg>
);

export const ArrowLeft = ({ className }: IconProps) => (
  <Svg className={className}>
    <path d="M19 12H5M11 6l-6 6 6 6" />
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

export const Pause = ({ className }: IconProps) => (
  <Svg className={className}>
    <path d="M9 6v12M15 6v12" />
  </Svg>
);

export const Play = ({ className }: IconProps) => (
  <Svg className={className}>
    <path d="M8 5.5v13l10-6.5Z" />
  </Svg>
);

const serviceIcons: Record<ServiceIcon, ReactNode> = {
  automation: (
    <>
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.2 2.2M16.2 16.2l2.2 2.2M5.6 18.4l2.2-2.2M16.2 7.8l2.2-2.2" />
    </>
  ),
  chat: (
    <>
      <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H12l-4.5 4v-4h-1A2.5 2.5 0 0 1 4 13.5Z" />
      <path d="M8.5 10h.01M12 10h.01M15.5 10h.01" />
    </>
  ),
  voice: <path d="M4 10v4M8 7v10M12 3.5v17M16 8v8M20 10v4" />,
  video: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m10 9 5 3-5 3Z" />
    </>
  ),
  web: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <path d="M3 9h18M6.5 6.5h.01M9.5 6.5h.01" />
    </>
  ),
  mobile: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
      <path d="M11 18.5h2" />
    </>
  ),
  saas: (
    <>
      <path d="m12 3 9 5-9 5-9-5Z" />
      <path d="m3 12.5 9 5 9-5M3 17l9 5 9-5" />
    </>
  ),
  platform: (
    <>
      <rect x="3" y="3" width="8" height="8" rx="2" />
      <rect x="13" y="3" width="8" height="8" rx="2" />
      <rect x="3" y="13" width="8" height="8" rx="2" />
      <rect x="13" y="13" width="8" height="8" rx="2" />
    </>
  ),
};

export function ServiceGlyph({ name, className = "h-5 w-5" }: { name: ServiceIcon; className?: string }) {
  return <Svg className={className}>{serviceIcons[name]}</Svg>;
}

export type PrincipleIcon = "ship" | "spark" | "chart" | "key";

const principleIcons: Record<PrincipleIcon, ReactNode> = {
  ship: <path d="M21 3 10 14M21 3l-7 18-4-7-7-4Z" />,
  spark: (
    <>
      <path d="m11 4 1.8 5.2L18 11l-5.2 1.8L11 18l-1.8-5.2L4 11l5.2-1.8Z" />
      <path d="M19 3v4M17 5h4" />
    </>
  ),
  chart: <path d="M3 20h18M7 20v-8M12 20V5M17 20v-5" />,
  key: (
    <>
      <circle cx="8" cy="15" r="4" />
      <path d="m11 12 9-9M17 6l3 3M14 9l2 2" />
    </>
  ),
};

export function PrincipleGlyph({ name, className = "h-5 w-5" }: { name: PrincipleIcon; className?: string }) {
  return <Svg className={className}>{principleIcons[name]}</Svg>;
}

/**
 * Brand mark: a 2×2 block of bits with one switched on.
 * Colours come from the theme variables, so the mark follows a palette change.
 * (app/icon.svg is a separate file with its own colours.)
 */
export function Logo({ className = "h-7 w-7" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <rect x="2" y="2" width="12" height="12" rx="3.5" fill="var(--text-primary)" />
      <rect x="18" y="2" width="12" height="12" rx="3.5" fill="var(--accent-primary)" />
      <rect x="2" y="18" width="12" height="12" rx="3.5" fill="var(--accent-secondary)" />
      <rect x="18" y="18" width="12" height="12" rx="3.5" fill="var(--text-primary)" fillOpacity="0.28" />
    </svg>
  );
}
