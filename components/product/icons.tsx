import type { ReactNode } from "react";
import type { Feature } from "@/data/product";

/** Small line icons for the product pages, drawn like the ones in ../ui.tsx. */
const paths: Record<Feature["icon"], ReactNode> = {
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.6 2.7 3.9 5.7 3.9 9s-1.3 6.3-3.9 9c-2.6-2.7-3.9-5.7-3.9-9S9.4 5.7 12 3Z" />
    </>
  ),
  posts: (
    <>
      <rect x="3.5" y="4" width="17" height="16" rx="3" />
      <circle cx="9" cy="10" r="1.6" />
      <path d="m4 17 5-4.5 3.5 3L16 12l4 4" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M4 20.2 5.3 16A8.2 8.2 0 1 1 8.2 18.8L4 20.2Z" />
      <path d="M9.2 9.2c.2 2.4 2.2 4.4 4.6 4.6l1.1-1.2-1.9-1-.8.7a3.2 3.2 0 0 1-1.6-1.6l.7-.8-1-1.9-1.1 1.2Z" />
    </>
  ),
  inbox: (
    <>
      <path d="M3.5 13.5 6 5.5h12l2.5 8" />
      <path d="M3.5 13.5V18a1.5 1.5 0 0 0 1.5 1.5h14a1.5 1.5 0 0 0 1.5-1.5v-4.5H15a3 3 0 0 1-6 0H3.5Z" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
      <path d="m4 8 8 5.5L20 8" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
      <path d="m9.3 15 2 2 3.6-3.8" />
    </>
  ),
  deals: (
    <>
      <rect x="3.5" y="4" width="5" height="16" rx="1.5" />
      <rect x="9.5" y="4" width="5" height="10" rx="1.5" />
      <rect x="15.5" y="4" width="5" height="13" rx="1.5" />
    </>
  ),
  ads: (
    <>
      <path d="M4 14.5v-5l12-5v15l-12-5Z" />
      <path d="M7 15.4 8.4 20h2.8l-1-3.8M19.5 9.5v5" />
    </>
  ),
  wand: (
    <>
      <path d="m5 19 9.5-9.5M13 6.5l4.5 4.5" />
      <path d="M17 3v3M15.5 4.5h3M20 9v2M19 10h2M6.5 4v2M5.5 5h2" />
    </>
  ),
};

export function ProductIcon({ name, className = "h-5 w-5" }: { name: Feature["icon"]; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      {paths[name]}
    </svg>
  );
}
