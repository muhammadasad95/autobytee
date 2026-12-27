/**
 * One small original picture per kind of business, for the "Made for" strip.
 * To use a photograph instead, add its path to `audiencePhotos`
 * (put the file in /public/photos).
 */
export const audiencePhotos: Partial<Record<AudienceKind, { name: string; alt: string; pos?: string }>> = {
  shops: { name: "shop", alt: "A boutique owner holding a tablet beside her clothing rails" },
  salons: { name: "salon", alt: "A hair stylist cutting a client's hair" },
  clinics: { name: "clinic", alt: "A doctor listening to a patient at her desk" },
  restaurants: { name: "restaurant", alt: "A chef cooking vegetables in a pan in a restaurant kitchen", pos: "50% 30%" },
  clothing: { name: "clothing", alt: "A model in a blue embroidered outfit and shawl", pos: "50% 25%" },
  agencies: { name: "agency", alt: "Three colleagues reviewing a printout beside their laptops", pos: "50% 25%" },
};

/** Full-tile photograph for the "Made for" strip (null if the kind has no photo). */
export function AudiencePhoto({ kind, eager = false }: { kind: AudienceKind; eager?: boolean }) {
  const p = audiencePhotos[kind];
  if (!p) return null;
  const b = `/photos/${p.name}`;
  const sizes = "(min-width: 1024px) 16vw, (min-width: 768px) 30vw, 46vw";
  return (
    <picture>
      <source type="image/avif" srcSet={`${b}-400.avif 400w, ${b}-640.avif 640w`} sizes={sizes} />
      <source type="image/webp" srcSet={`${b}-400.webp 400w, ${b}-640.webp 640w`} sizes={sizes} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${b}-640.webp`} alt={p.alt} width={640} height={800} loading={eager ? "eager" : "lazy"} decoding="async" data-early
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" style={{ objectPosition: p.pos }} />
    </picture>
  );
}

export type AudienceKind = "shops" | "salons" | "clinics" | "restaurants" | "clothing" | "agencies";

const ink = "#17120e";
const cream = "#fff7ea";

export function AudienceArt({ kind, className = "" }: { kind: AudienceKind; className?: string }) {
  return (
    <svg viewBox="0 0 200 170" className={className} role="presentation" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      {kind === "shops" && (
        <>
          <rect x="28" y="62" width="144" height="96" rx="6" fill={cream} />
          <path d="M22 62l10-34h136l10 34z" fill="#fff" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <rect key={i} x={24 + i * 22} y="28" width="11" height="34" fill={i % 2 ? "#ff6a3d" : "#fff"} opacity="0.95" />
          ))}
          <rect x="40" y="82" width="52" height="46" rx="4" fill="#cfe3ea" />
          <path d="M44 126l22-34 14 18 8-10 4 26z" fill="#fff" opacity="0.4" />
          <rect x="108" y="82" width="40" height="76" rx="4" fill={ink} />
          <circle cx="140" cy="122" r="2.5" fill="#ffb27a" />
          <rect x="56" y="136" width="30" height="12" rx="3" fill="#ff6a3d" />
          <rect x="112" y="68" width="32" height="10" rx="5" fill="#ff6a3d" />
          <rect x="22" y="158" width="156" height="6" rx="3" fill={ink} opacity="0.15" />
        </>
      )}
      {kind === "salons" && (
        <>
          <ellipse cx="100" cy="76" rx="44" ry="54" fill={ink} />
          <ellipse cx="100" cy="76" rx="38" ry="48" fill="#e9f3f6" />
          <path d="M72 60q10-18 30-20" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.8" />
          <rect x="92" y="128" width="16" height="22" fill={ink} />
          <rect x="72" y="146" width="56" height="8" rx="4" fill={ink} />
          <path d="M150 28l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#ffb27a" />
          <g transform="translate(26 112) rotate(-28)">
            <circle cx="6" cy="6" r="7" fill="none" stroke={ink} strokeWidth="3" />
            <circle cx="6" cy="26" r="7" fill="none" stroke={ink} strokeWidth="3" />
            <path d="M10 10l46-12M10 22l46 12" stroke={ink} strokeWidth="3.4" strokeLinecap="round" />
          </g>
          <rect x="140" y="112" width="40" height="10" rx="3" fill="#ff6a3d" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <rect key={i} x={142 + i * 4.8} y="122" width="2.2" height="9" rx="1" fill="#ff6a3d" />
          ))}
        </>
      )}
      {kind === "clinics" && (
        <>
          <rect x="52" y="22" width="96" height="132" rx="10" fill={cream} />
          <rect x="82" y="12" width="36" height="20" rx="6" fill={ink} />
          <rect x="68" y="50" width="48" height="8" rx="4" fill={ink} opacity="0.2" />
          <rect x="68" y="66" width="64" height="8" rx="4" fill={ink} opacity="0.12" />
          <path d="M66 110h14l8-22 10 40 10-30 6 12h20" fill="none" stroke="#ff6a3d" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="146" cy="128" r="22" fill="#ff6a3d" />
          <path d="M146 116v24M134 128h24" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
          <path d="M44 62q-16 10-12 34" fill="none" stroke={ink} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="32" cy="100" r="6" fill="none" stroke={ink} strokeWidth="3.5" />
        </>
      )}
      {kind === "restaurants" && (
        <>
          <ellipse cx="100" cy="138" rx="66" ry="14" fill={ink} opacity="0.14" />
          <ellipse cx="100" cy="128" rx="64" ry="12" fill="#fff" />
          <path d="M40 124a60 56 0 0 1 120 0z" fill={cream} />
          <path d="M52 114a50 44 0 0 1 36-34" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
          <circle cx="100" cy="64" r="6" fill={ink} />
          <path d="M82 40q-8-12 0-20M104 38q-8-14 0-24M126 40q-8-12 0-20" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.9" />
          <path d="M24 70v54M18 70v20q0 6 6 6t6-6V70" fill="none" stroke={ink} strokeWidth="3.4" strokeLinecap="round" />
          <path d="M176 70q-10 18-4 34v22M176 70v56" fill="none" stroke={ink} strokeWidth="3.4" strokeLinecap="round" />
        </>
      )}
      {kind === "clothing" && (
        <>
          <rect x="14" y="30" width="172" height="5" rx="2.5" fill={ink} />
          <path d="M44 30v-8M156 30v-8" stroke={ink} strokeWidth="4" strokeLinecap="round" />
          <path d="M64 35l-5 6h22l-5-6" fill="none" stroke={ink} strokeWidth="3" strokeLinejoin="round" />
          <path d="M64 35v-6a4 4 0 1 1 4-4" fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" />
          <path d="M70 46c3 6 8 8 12 8s9-2 12-8l12 8-6 18 8 6c-6 10-8 20-8 34l12 40H40l12-40c0-14-2-24-8-34l8-6-6-18z" fill="#ff6a3d" transform="translate(-24 0) scale(0.9)" />
          <path d="M134 35l-5 6h22l-5-6" fill="none" stroke={ink} strokeWidth="3" strokeLinejoin="round" />
          <path d="M122 48l12-5 12 5 22 12-8 18-12-6v60h-28V68l-12 6-8-18z" fill="#fff" />
          <path d="M122 48l12-5 12 5" fill="none" stroke={ink} strokeOpacity="0.3" strokeWidth="2" />
          <path d="M134 56v68" stroke={ink} strokeOpacity="0.12" strokeWidth="2" />
          <rect x="130" y="76" width="9" height="9" rx="2" fill="#ff6a3d" />
        </>
      )}
      {kind === "agencies" && (
        <>
          <rect x="32" y="26" width="136" height="92" rx="9" fill={ink} />
          <rect x="38" y="32" width="124" height="80" rx="5" fill="#fff" />
          <rect x="44" y="38" width="112" height="8" rx="4" fill={ink} opacity="0.12" />
          <rect x="44" y="52" width="54" height="52" rx="5" fill="#ff9b7a" />
          <circle cx="71" cy="78" r="14" fill="#fff" opacity="0.7" />
          <rect x="104" y="52" width="52" height="22" rx="5" fill="#ffd9a8" />
          <rect x="104" y="80" width="30" height="24" rx="5" fill="#ff6a3d" />
          <rect x="138" y="80" width="18" height="24" rx="5" fill="#cfe3ea" />
          <path d="M16 126h168l-10 16H26z" fill={ink} />
          <rect x="82" y="128" width="36" height="5" rx="2.5" fill="#fff" opacity="0.4" />
          <g transform="translate(150 140) rotate(-40)"><rect width="34" height="7" rx="3" fill="#ffb27a" /><path d="M34 0l8 3.5-8 3.5z" fill={ink} /></g>
        </>
      )}
    </svg>
  );
}
