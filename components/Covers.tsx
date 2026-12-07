import type { ReactNode } from "react";

/**
 * Illustrated covers for the work cards, one per project slug.
 * They are drawings of what each product does, not screenshots, and carry
 * no figures. Replace any of them with a real screenshot when you have one:
 * drop the image in /public and render it from <Cover> for that slug.
 *
 * Colours point at the theme variables in app/globals.css, so the covers
 * follow a palette change.
 */

const BYTE = "var(--accent-secondary)";
const VOLT = "var(--accent-primary)";
const FROST = "var(--text-primary)";
const INK = "var(--on-accent)";
const PANEL = "var(--bg-surface)";
/** "Down" and stop-loss marks. A meaning, not a brand colour, so it stays fixed. */
const ROSE = "#ff6b8b";

function Frame({ children, glow = "70% 20%" }: { children: ReactNode; glow?: string }) {
  return (
    <div
      className="relative h-full w-full overflow-hidden rounded-[1.25rem] border border-line"
      style={{
        background: `radial-gradient(60% 70% at ${glow}, var(--glow-secondary), transparent 70%), ${PANEL}`,
      }}
    >
      <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" className="lift h-full w-full" aria-hidden="true">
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

  /* One key, several doors */
  "cyrren-identity": (
    <Frame glow="20% 30%">
      <circle cx="96" cy="125" r="34" fill="none" stroke={VOLT} strokeWidth="6" />
      <circle cx="96" cy="125" r="10" fill={VOLT} />
      <path d="M130 125h70M172 125v18M188 125v12" stroke={VOLT} strokeWidth="6" strokeLinecap="round" />
      {[52, 108, 164].map((y, i) => (
        <g key={y}>
          <path d={`M206 125 C 240 125, 240 ${y + 17}, 270 ${y + 17}`} fill="none" stroke={FROST} strokeOpacity="0.3" strokeWidth="1.5" strokeDasharray="4 5" />
          <rect x="270" y={y} width="100" height="34" rx="10" fill={FROST} fillOpacity={i === 0 ? 0.16 : 0.07} stroke={FROST} strokeOpacity="0.2" />
          <circle cx="288" cy={y + 17} r="5" fill={i === 0 ? VOLT : FROST} fillOpacity={i === 0 ? 1 : 0.4} />
          <rect x="302" y={y + 13} width={i === 0 ? 52 : 40} height="8" rx="4" fill={FROST} fillOpacity="0.45" />
        </g>
      ))}
    </Frame>
  ),

  /* A file converted inside a device boundary */
  filehush: (
    <Frame glow="50% 0%">
      <rect x="40" y="30" width="320" height="190" rx="22" fill="none" stroke={FROST} strokeOpacity="0.25" strokeDasharray="3 7" strokeWidth="1.5" />
      <g>
        <path d="M92 78h44l20 20v74a8 8 0 0 1-8 8H92a8 8 0 0 1-8-8V86a8 8 0 0 1 8-8Z" fill={FROST} fillOpacity="0.12" stroke={FROST} strokeOpacity="0.5" />
        <rect x="98" y="118" width="44" height="7" rx="3.5" fill={FROST} fillOpacity="0.5" />
        <rect x="98" y="134" width="32" height="7" rx="3.5" fill={FROST} fillOpacity="0.3" />
        <rect x="98" y="150" width="38" height="7" rx="3.5" fill={FROST} fillOpacity="0.3" />
      </g>
      <path d="M176 129h44m-12-12 12 12-12 12" stroke={VOLT} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <g>
        <rect x="244" y="78" width="74" height="102" rx="10" fill={BYTE} />
        <circle cx="266" cy="104" r="9" fill={VOLT} />
        <path d="m250 168 22-30 14 16 12-10 20 24Z" fill={FROST} fillOpacity="0.9" />
      </g>
    </Frame>
  ),

  /* A phone call: voice waveform between two parties */
  "sara-ai-insurance-agent": (
    <Frame glow="50% 50%">
      <circle cx="200" cy="125" r="92" fill="none" stroke={FROST} strokeOpacity="0.08" />
      <circle cx="200" cy="125" r="62" fill="none" stroke={FROST} strokeOpacity="0.12" />
      {[12, 26, 44, 70, 38, 86, 54, 96, 60, 82, 40, 68, 30, 48, 20, 12].map((h, i) => (
        <rect key={i} x={84 + i * 15} y={125 - h / 2} width="7" height={h} rx="3.5" fill={i > 4 && i < 11 ? VOLT : FROST} fillOpacity={i > 4 && i < 11 ? 1 : 0.4} />
      ))}
      <circle cx="46" cy="125" r="18" fill={FROST} fillOpacity="0.14" stroke={FROST} strokeOpacity="0.3" />
      <circle cx="354" cy="125" r="18" fill={BYTE} />
      <path d="M348 121c0-4 3-6 6-6s6 2 6 6v6c0 4-3 6-6 6s-6-2-6-6Z" fill={FROST} />
    </Frame>
  ),

  /* Chat thread */
  "whatsapp-chatbot": (
    <Frame glow="85% 80%">
      <rect x="40" y="32" width="170" height="40" rx="16" fill={FROST} fillOpacity="0.14" />
      <rect x="56" y="48" width="110" height="8" rx="4" fill={FROST} fillOpacity="0.55" />
      <rect x="180" y="86" width="180" height="58" rx="18" fill={VOLT} />
      <rect x="198" y="102" width="130" height="8" rx="4" fill={INK} fillOpacity="0.7" />
      <rect x="198" y="120" width="88" height="8" rx="4" fill={INK} fillOpacity="0.45" />
      <rect x="40" y="158" width="120" height="40" rx="16" fill={FROST} fillOpacity="0.14" />
      <rect x="56" y="174" width="70" height="8" rx="4" fill={FROST} fillOpacity="0.55" />
      <rect x="236" y="208" width="124" height="30" rx="15" fill={VOLT} fillOpacity="0.25" />
      {[262, 284, 306].map((x) => (
        <circle key={x} cx={x} cy="223" r="4.5" fill={VOLT} />
      ))}
    </Frame>
  ),

  /* Timetable grid with attendance marks */
  "school-management-system": (
    <Frame glow="15% 85%">
      <rect x="36" y="30" width="328" height="190" rx="16" fill={FROST} fillOpacity="0.05" stroke={FROST} strokeOpacity="0.16" />
      {[0, 1, 2, 3, 4].map((c) => (
        <rect key={c} x={104 + c * 52} y="44" width="40" height="8" rx="4" fill={FROST} fillOpacity="0.4" />
      ))}
      {[0, 1, 2, 3].map((r) => (
        <g key={r}>
          <rect x="50" y={72 + r * 36} width="38" height="8" rx="4" fill={FROST} fillOpacity="0.4" />
          {[0, 1, 2, 3, 4].map((c) => {
            const on = (r * 5 + c) % 3 !== 1;
            const hot = (r + c) % 4 === 0;
            return <rect key={c} x={104 + c * 52} y={64 + r * 36} width="40" height="24" rx="7" fill={hot ? VOLT : on ? BYTE : FROST} fillOpacity={hot ? 1 : on ? 0.9 : 0.1} />;
          })}
        </g>
      ))}
    </Frame>
  ),

  /* Three stacked browser windows */
  "business-websites": (
    <Frame glow="60% 10%">
      {[
        { x: 28, y: 78, w: 180, tone: FROST, op: 0.1 },
        { x: 196, y: 54, w: 180, tone: FROST, op: 0.1 },
        { x: 104, y: 28, w: 200, tone: BYTE, op: 1 },
      ].map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={b.y} width={b.w} height="150" rx="12" fill={PANEL} stroke={FROST} strokeOpacity="0.25" />
          <rect x={b.x} y={b.y} width={b.w} height="22" rx="12" fill={FROST} fillOpacity="0.1" />
          {[10, 22, 34].map((dx) => (
            <circle key={dx} cx={b.x + dx} cy={b.y + 11} r="3.5" fill={FROST} fillOpacity="0.45" />
          ))}
          <rect x={b.x + 12} y={b.y + 34} width={b.w - 24} height="52" rx="8" fill={b.tone} fillOpacity={b.op} />
          <rect x={b.x + 12} y={b.y + 98} width={b.w * 0.5} height="8" rx="4" fill={FROST} fillOpacity="0.55" />
          <rect x={b.x + 12} y={b.y + 114} width={b.w * 0.32} height="8" rx="4" fill={FROST} fillOpacity="0.3" />
          {i === 2 && <rect x={b.x + 12} y={b.y + 130} width="46" height="12" rx="6" fill={VOLT} />}
        </g>
      ))}
    </Frame>
  ),

  /* Room inventory by night, with a booked run */
  "b2b-hotel-portal": (
    <Frame glow="85% 20%">
      {[0, 1, 2, 3].map((r) => (
        <g key={r}>
          <rect x="30" y={44 + r * 44} width="62" height="28" rx="8" fill={FROST} fillOpacity="0.1" />
          <rect x="40" y={54 + r * 44} width="38" height="8" rx="4" fill={FROST} fillOpacity="0.5" />
          {[0, 1, 2, 3, 4, 5, 6].map((c) => (
            <rect key={c} x={104 + c * 39} y={44 + r * 44} width="33" height="28" rx="7" fill={FROST} fillOpacity="0.07" />
          ))}
        </g>
      ))}
      <rect x="104" y="44" width="150" height="28" rx="9" fill={VOLT} />
      <rect x="182" y="88" width="189" height="28" rx="9" fill={BYTE} />
      <rect x="143" y="132" width="72" height="28" rx="9" fill={VOLT} fillOpacity="0.4" />
      <rect x="260" y="176" width="111" height="28" rx="9" fill={BYTE} fillOpacity="0.7" />
    </Frame>
  ),

  /* A code diff with a review comment */
  "ai-pr-reviewer": (
    <Frame glow="20% 15%">
      {[
        [0, 150, FROST, 0.3],
        [1, 210, ROSE, 0.75],
        [2, 240, VOLT, 0.95],
        [3, 180, VOLT, 0.95],
        [4, 120, FROST, 0.3],
        [5, 200, FROST, 0.3],
        [6, 90, FROST, 0.3],
      ].map(([i, w, c, o]) => (
        <g key={i as number}>
          <rect x="30" y={34 + (i as number) * 27} width="14" height="9" rx="4.5" fill={FROST} fillOpacity="0.2" />
          <rect x="56" y={34 + (i as number) * 27} width={w as number} height="9" rx="4.5" fill={c as string} fillOpacity={o as number} />
        </g>
      ))}
      <path d="M228 120h130a12 12 0 0 1 12 12v58a12 12 0 0 1-12 12H258l-18 16v-16h-12a12 12 0 0 1-12-12v-58a12 12 0 0 1 12-12Z" fill={BYTE} />
      <rect x="234" y="140" width="112" height="8" rx="4" fill={FROST} />
      <rect x="234" y="158" width="86" height="8" rx="4" fill={FROST} fillOpacity="0.6" />
      <rect x="234" y="176" width="52" height="8" rx="4" fill={FROST} fillOpacity="0.6" />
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
