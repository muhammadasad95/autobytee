"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** The addresses that use the light product look. Everything else keeps the dark studio look. */
const productPaths = new Set(["/", "/pricing", "/contact", "/refund"]);

export function ThemeShell({ children }: { children: ReactNode }) {
  const path = (usePathname() || "/").replace(/\/$/, "") || "/";
  return <div className={productPaths.has(path) ? "theme-light" : undefined}>{children}</div>;
}
