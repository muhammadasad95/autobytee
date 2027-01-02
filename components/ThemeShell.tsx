"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** The addresses that use the light product look. Everything else keeps the dark studio look. */
const productPaths = new Set(["/", "/pricing", "/contact", "/refund", "/clothing", "/real-estate", "/restaurants", "/clinics", "/retail-shops", "/salons-and-services", "/schools", "/start"]);

export function ThemeShell({ children }: { children: ReactNode }) {
  const path = (usePathname() || "/").replace(/\/$/, "") || "/";
  const light = productPaths.has(path) || path.startsWith("/features/") || path.startsWith("/for/");
  return <div className={light ? "theme-light" : undefined}>{children}</div>;
}
