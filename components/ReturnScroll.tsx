"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const KEY = "ab:return";
let cameBack = false;

/**
 * Brings a visitor back to the exact spot on the studio page after reading a
 * case study, whether they use the browser's Back button or the "All work"
 * link. The scroll position is saved when a /work/ link is clicked on home.
 */
export function ReturnScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const onPop = () => (cameBack = true);
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href^='/work/']");
      if (!a) return;
      try {
        // Only a jump from home is worth returning to; case-to-case links forget it.
        if (location.pathname === "/studio") sessionStorage.setItem(KEY, String(Math.round(window.scrollY)));
        else sessionStorage.removeItem(KEY);
      } catch {}
    };
    window.addEventListener("popstate", onPop);
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("popstate", onPop);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  useEffect(() => {
    if (pathname !== "/studio") return;
    let saved: string | null = null;
    try {
      saved = sessionStorage.getItem(KEY);
    } catch {}
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const reloadedBack = nav?.type === "back_forward";
    if (!saved || !(cameBack || reloadedBack)) return;
    cameBack = false;
    try {
      sessionStorage.removeItem(KEY);
    } catch {}
    const y = Number(saved);
    const go = () => {
      window.__abMotion?.lenis?.scrollTo(y, { immediate: true, force: true });
      window.scrollTo({ top: y, behavior: "instant" as ScrollBehavior });
    };
    go();
    const t = [50, 200, 600].map((ms) => window.setTimeout(go, ms));
    return () => t.forEach(clearTimeout);
  }, [pathname]);

  return null;
}

/** "All work": goes Back when the visitor came from the home page, so they land where they were. */
export function BackToWork({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <a
      href="/studio#work"
      className={className}
      onClick={(e) => {
        let saved = null;
        try {
          saved = sessionStorage.getItem(KEY);
        } catch {}
        if (saved && window.history.length > 1) {
          e.preventDefault();
          window.history.back();
        }
      }}
    >
      {children}
    </a>
  );
}
