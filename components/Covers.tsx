import type { ReactNode } from "react";

/**
 * Illustrated covers for the work cards, one per project slug.
 * They are drawings of what each product does, not screenshots, and carry
 * no figures. Replace any of them with a real screenshot when you have one:
 * drop the image in /public and render it from <Cover> for that slug.
 *
 * Each cover is a small dark "screen": the frame carries .tone-dark, so the
 * theme variables below resolve to the dark set in app/globals.css and the
 * covers follow a palette change.
 */

const BYTE = "var(--accent-secondary)";
const VOLT = "var(--accent-primary)";
const FROST = "var(--text-primary)";
const PANEL = "var(--bg-surface)";
/** "Down" and stop-loss marks. A meaning, not a brand colour, so it stays fixed. */
const ROSE = "#ff6b8b";

function Frame({ children, glow = "70% 20%" }: { children: ReactNode; glow?: string }) {
  return (
    <div
      className="tone-dark relative h-full w-full overflow-hidden rounded-xl"
      style={{
        background: `radial-gradient(60% 70% at ${glow}, color-mix(in oklab, var(--accent-secondary) 24%, transparent), transparent 70%), ${PANEL}`,
      }}
    >
      <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
        {children}
      </svg>
    </div>
  );
}

const covers: Record<string, ReactNode> = {
  /* Candles with entry, stop and target levels */
  "cyrren-psx": (
    <Frame glow="80% 10%">
      {[
        [40, 150, 46, false],
        [68, 132, 52, true],
        [96, 140, 34, false],
        [124, 112, 58, true],
        [152, 120, 30, false],
        [180, 92, 56, true],
        [208, 100, 36, false],
        [236, 74, 54, true],
        [264, 84, 28, true],
        [292, 58, 50, true],
        [320, 66, 30, false],
        [348, 44, 44, true],
      ].map(([x, y, h, up]) => (
        <g key={x as number}>
          <line x1={(x as number) + 7} x2={(x as number) + 7} y1={(y as number) - 14} y2={(y as number) + (h as number) + 14} stroke={up ? VOLT : FROST} strokeOpacity={up ? 0.9 : 0.4} strokeWidth="1.5" />
          <rect x={x as number} y={y as number} width="14" height={h as number} rx="3" fill={up ? VOLT : FROST} fillOpacity={up ? 1 : 0.35} />
        </g>
      ))}
      <line x1="20" x2="380" y1="52" y2="52" stroke={VOLT} strokeDasharray="5 6" strokeOpacity="0.7" />
      <line x1="20" x2="380" y1="118" y2="118" stroke={FROST} strokeDasharray="5 6" strokeOpacity="0.5" />
      <line x1="20" x2="380" y1="196" y2="196" stroke={ROSE} strokeDasharray="5 6" strokeOpacity="0.7" />
      <rect x="20" y="212" width="360" height="22" rx="8" fill={FROST} fillOpacity="0.07" />
      <rect x="28" y="219" width="60" height="8" rx="4" fill={FROST} fillOpacity="0.35" />
      <rect x="120" y="219" width="40" height="8" rx="4" fill={VOLT} />
      <rect x="190" y="219" width="40" height="8" rx="4" fill={FROST} fillOpacity="0.35" />
      <rect x="260" y="219" width="40" height="8" rx="4" fill={ROSE} fillOpacity="0.8" />
    </Frame>
  ),

};

export function Cover({ slug }: { slug: string }) {
  return (
    covers[slug] ?? (
      <Frame>
        <rect x="150" y="75" width="100" height="100" rx="24" fill={BYTE} />
      </Frame>
    )
  );
}
