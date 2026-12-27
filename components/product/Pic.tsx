import { useId } from "react";

/**
 * Product pictures for the drawn scenes. Three AI-made pictures (a woman in a
 * linen shirt, a green linen dress, a straw hat), so no post repeats a picture.
 *
 * To use real photographs, put the files in /public/photos and list them in
 * `photos` below. Every tile that shows a Pic then shows the photograph.
 */
export const photos: Record<0 | 1 | 2, { name: string; alt: string; pos: string }> = {
  0: { name: "dress", alt: "A woman in a cream linen shirt standing by a sunlit window", pos: "50% 14%" },
  1: { name: "linen", alt: "A sage green linen dress hanging on a wall", pos: "50% 40%" },
  2: { name: "hat", alt: "A straw hat resting on a folded linen shirt on a wooden stool", pos: "50% 55%" },
};

export type PicKind = 0 | 1 | 2;

/** `drawn` forces the drawing, for places that must not show a photograph (the "made by AI" tile). */
export function Pic({ kind, className = "", drawn = false, priority = false, sizes = "(min-width: 768px) 320px, 50vw" }: { kind: PicKind; className?: string; drawn?: boolean; priority?: boolean; sizes?: string }) {
  const photo = drawn ? undefined : photos[kind];
  const u = useId().replace(/:/g, "");
  if (photo) {
    const b = `/photos/${photo.name}`;
    return (
      <picture>
        <source type="image/avif" srcSet={`${b}-320.avif 320w, ${b}-640.avif 640w`} sizes={sizes} />
        <source type="image/webp" srcSet={`${b}-320.webp 320w, ${b}-640.webp 640w`} sizes={sizes} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${b}-640.webp`} alt={photo.alt} width={640} height={640} className={`object-cover ${className}`} style={{ objectPosition: photo.pos }} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} decoding="async" />
      </picture>
    );
  }
  const g = (n: string) => `${n}-${u}`;
  return (
    <svg viewBox="0 0 160 160" preserveAspectRatio="xMidYMid slice" className={className} role="presentation" aria-hidden="true">
      <defs>
        <linearGradient id={g("a")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={["#ffe9cf", "#dfeadb", "#dbe8f5"][kind]} />
          <stop offset="1" stopColor={["#ffbf9d", "#b5cfb0", "#a9c6e6"][kind]} />
        </linearGradient>
        <linearGradient id={g("b")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={["#ff8057", "#2f6f68", "#e9c98f"][kind]} />
          <stop offset="1" stopColor={["#d9421a", "#1f4f4a", "#c9a15f"][kind]} />
        </linearGradient>
        <linearGradient id={g("c")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6efe4" />
          <stop offset="1" stopColor="#e2d6c3" />
        </linearGradient>
      </defs>
      <rect width="160" height="160" fill={`url(#${g("a")})`} />
      {kind === 0 && (
        <>
          <circle cx="124" cy="36" r="19" fill="#fff6e0" opacity="0.9" />
          <path d="M80 14v8" stroke="#8a5a3a" strokeWidth="2" strokeLinecap="round" />
          <path d="M66 20l14-6 14 6" fill="none" stroke="#8a5a3a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M64 26c4 8 10 10 16 10s12-2 16-10l9 7-5 19 8 6c-6 11-10 24-10 42l16 40H26l16-40c0-18-4-31-10-42l8-6-5-19 9-7Z" fill={`url(#${g("b")})`} />
          <path d="M64 26c4 8 10 10 16 10s12-2 16-10" fill="none" stroke="#fff" strokeOpacity="0.6" strokeWidth="2" />
          <path d="M56 100q24 8 48 0M50 120q30 9 60 0" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="80" cy="152" rx="50" ry="4.5" fill="#7a2a10" opacity="0.18" />
        </>
      )}
      {kind === 1 && (
        <>
          <rect y="112" width="160" height="48" fill="#e9dfcf" />
          <rect y="112" width="160" height="3" fill="#cdbfa8" />
          <rect x="34" y="92" width="92" height="22" rx="5" fill="#e8b45a" />
          <rect x="30" y="72" width="100" height="22" rx="5" fill="#f6efe4" />
          <rect x="38" y="50" width="86" height="23" rx="5" fill={`url(#${g("b")})`} />
          <path d="M44 61h74M44 82h86M40 103h78" stroke="#000" strokeOpacity="0.08" strokeWidth="2" strokeLinecap="round" />
          <path d="M104 50c0-8 6-14 14-14" fill="none" stroke="#1f4f4a" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="42" cy="34" r="12" fill="#fff6e0" opacity="0.85" />
          <ellipse cx="80" cy="119" rx="54" ry="4" fill="#5a4a30" opacity="0.2" />
        </>
      )}
      {kind === 2 && (
        <>
          <path d="M0 118h160v42H0z" fill="#f1e6d3" />
          <path d="M0 118h160" stroke="#d9c7a6" strokeWidth="2" />
          <path d="M0 0h20v118H0zM46 0h20v118H46zM92 0h20v118H92zM138 0h22v118h-22z" fill="#fff" opacity="0.28" />
          <ellipse cx="80" cy="100" rx="64" ry="15" fill={`url(#${g("b")})`} />
          <path d="M46 98c0-30 14-52 34-52s34 22 34 52c-10 6-22 9-34 9s-24-3-34-9Z" fill={`url(#${g("b")})`} />
          <path d="M47 92c10 6 22 9 33 9s23-3 33-9v-9c-10 6-22 9-33 9s-23-3-33-9Z" fill="#c8431f" />
          <path d="M20 102q60 24 120 0" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="80" cy="124" rx="56" ry="4" fill="#5a4a30" opacity="0.18" />
        </>
      )}
    </svg>
  );
}
