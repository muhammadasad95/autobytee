"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { isProductPath } from "./ThemeShell";

/**
 * Loads GSAP, ScrollTrigger and Lenis after the page is idle and shares them
 * through window.__abMotion (see components/motion.ts).
 *
 *  - Product pages (the light ones): nothing is loaded. They have no
 *    scroll-linked animation, so the 50 KB of script would only cost time.
 *  - Reduced motion: nothing is loaded; the page scrolls natively and stays still.
 *  - Touch screens: native scrolling is kept (it is already smooth); only the
 *    scroll-linked animations run.
 *  - Mouse and trackpad: Lenis smooths the wheel and handles in-page links.
 */
export function SmoothScroll() {
  const studio = !isProductPath(usePathname());
  useEffect(() => {
    window.__abReady = true;
    if (!studio) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let stop = () => {};

    const start = async () => {
      const [{ default: Lenis }, { gsap }, { ScrollTrigger }] = await Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      let lenis: InstanceType<typeof Lenis> | null = null;
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        lenis = new Lenis({ lerp: 0.11, anchors: true, stopInertiaOnNavigate: true });
        lenis.on("scroll", ScrollTrigger.update);
        const tick = (time: number) => lenis?.raf(time * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
        stop = () => {
          gsap.ticker.remove(tick);
          lenis?.destroy();
        };
      }

      window.__abMotion = { gsap, ScrollTrigger, lenis };
      document.documentElement.setAttribute("data-gsap", "");
      window.dispatchEvent(new Event("ab:motion"));
    };

    const idle =
      typeof window.requestIdleCallback === "function"
        ? window.requestIdleCallback(() => void start(), { timeout: 1500 })
        : window.setTimeout(() => void start(), 400);

    return () => {
      cancelled = true;
      if (typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      stop();
      document.documentElement.removeAttribute("data-gsap");
      delete window.__abMotion;
    };
  }, [studio]);

  return null;
}
