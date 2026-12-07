import type { ReactNode } from "react";
import type { IconName } from "@/data/site";
import { Reveal } from "./Reveal";

/* ---------- Layout ---------- */

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[82rem] px-5 md:px-8 lg:px-10 ${className}`}>{children}</div>;
}

/**
 * Page band. tone="surface" is the slightly lighter graphite, so neighbouring
 * sections read as separate bands. tabIndex lets in-page links move keyboard
 * focus here.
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
      className={`${tone === "surface" ? "bg-surface" : "bg-ground"} border-t border-line py-14 md:py-20 ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}

/** Section heading. Wrap the accent words in <em>. */
export function Heading({
  as: Tag = "h2",
  children,
  className = "",
}: {
  as?: "h1" | "h2" | "h3";
  children: ReactNode;
  className?: string;
}) {
  return <Tag className={`display text-[clamp(2.1rem,4.4vw,3.6rem)] ${className}`}>{children}</Tag>;
}

/** Label + heading + optional side text, the standard opening of a section. */
export function SectionHead({
  kicker,
  title,
  children,
  className = "",
}: {
  kicker: string;
  title: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`grid items-end gap-6 lg:grid-cols-[1.25fr_1fr] lg:gap-16 ${className}`}>
      <Reveal>
        <p className="kicker">{kicker}</p>
        <Heading className="mt-5">{title}</Heading>
      </Reveal>
      {children && (
        <Reveal index={1} className="max-w-xl text-lg leading-relaxed text-soft lg:justify-self-end">
          {children}
        </Reveal>
      )}
    </div>
  );
}

/** A commercial term with its tick, e.g. "Fixed scope, billed by milestone". */
export function Assurances({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-7 gap-y-3 text-[0.95rem] font-medium ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-center gap-2.5">
          <span className="tick">
            <Check className="h-3 w-3" />
          </span>
          {item}
        </li>
      ))}
    </ul>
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
  <Svg className={className ?? "h-5 w-5"}>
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

export const Lock = ({ className }: IconProps) => (
  <Svg className={className}>
    <rect x="4" y="11" width="16" height="9" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </Svg>
);

export const Alert = ({ className }: IconProps) => (
  <Svg className={className}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.5v5M12 16.2v.1" />
  </Svg>
);

/** A calendar, used for the booking buttons. */
export const Calendar = ({ className }: IconProps) => (
  <Svg className={className ?? "h-[1.05rem] w-[1.05rem]"}>
    <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
    <path d="M3.5 10h17M8 3v4M16 3v4" />
  </Svg>
);

/** A plain speech bubble. */
export const Chat = ({ className }: IconProps) => (
  <Svg className={className ?? "h-[1.1rem] w-[1.1rem]"}>
    <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.7-5.2A8.5 8.5 0 1 1 21 11.5Z" />
  </Svg>
);

const glyphs: Record<IconName, ReactNode> = {
  automation: (
    <>
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.2 2.2M16.2 16.2l2.2 2.2M5.6 18.4l2.2-2.2M16.2 7.8l2.2-2.2" />
    </>
  ),
  app: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
      <path d="M11 18.5h2" />
    </>
  ),
  platform: (
    <>
      <path d="m12 3 9 5-9 5-9-5Z" />
      <path d="m3 12.5 9 5 9-5M3 17l9 5 9-5" />
    </>
  ),
  web: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <path d="M3 9h18M6.5 6.5h.01M9.5 6.5h.01" />
    </>
  ),
  chat: (
    <>
      <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H12l-4.5 4v-4h-1A2.5 2.5 0 0 1 4 13.5Z" />
      <path d="M8.5 10h.01M12 10h.01M15.5 10h.01" />
    </>
  ),
  enterprise: (
    <>
      <path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M15 10h3a2 2 0 0 1 2 2v9M2.5 21h19" />
      <path d="M8 7.5h3M8 11.5h3M8 15.5h3" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 4.5 6v5.5c0 4.6 3.1 8 7.5 9.5 4.4-1.5 7.5-4.9 7.5-9.5V6Z" />
      <path d="m9 12 2.2 2.2L15.2 10" />
    </>
  ),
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
  price: (
    <>
      <path d="M3 11.5V4h7.5L21 14.5 14.5 21Z" />
      <path d="M7.5 7.5h.01" />
    </>
  ),
  milestone: <path d="M5 21V4M5 4h12l-2.5 4L17 12H5" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.8 3 2.8 15 0 18M12 3c-2.8 3-2.8 15 0 18" />
    </>
  ),
};

export function Glyph({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  return <Svg className={className}>{glyphs[name]}</Svg>;
}

/** Brand mark: a 2×2 block of bits with one switched on. (app/icon.svg has its own copy of the colours.) */
export function Logo({ className = "h-7 w-7" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <rect x="2" y="2" width="12" height="12" rx="3.5" fill="var(--paper)" />
      <rect x="18" y="2" width="12" height="12" rx="3.5" fill="var(--ember)" />
      <rect x="2" y="18" width="12" height="12" rx="3.5" fill="var(--paper)" fillOpacity="0.3" />
      <rect x="18" y="18" width="12" height="12" rx="3.5" fill="var(--coral)" />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 font-display text-[1.3rem] font-bold tracking-[-0.03em] ${className}`}>
      <Logo />
      autobytee
    </span>
  );
}
