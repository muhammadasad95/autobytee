"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** The addresses that use the light product look. Everything else keeps the dark studio look. */
const productPaths = new Set(["/", "/pricing", "/contact", "/refund", "/clothing", "/real-estate", "/restaurants", "/clinics", "/retail-shops", "/salons-and-services", "/schools", "/start"]);

/** True on the light product pages, false on the dark studio pages. */
export function isProductPath(pathname: string | null) {
  const path = (pathname || "/").replace(/\/$/, "") || "/";
  return productPaths.has(path) || path.startsWith("/features/") || path.startsWith("/for/");
}

export function ThemeShell({ children }: { children: ReactNode }) {
  const light = isProductPath(usePathname());
  return <div className={light ? "theme-light" : undefined}>{children}</div>;
}
