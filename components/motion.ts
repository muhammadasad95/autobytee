/**
 * GSAP and Lenis are loaded once, after the page is idle, by
 * components/SmoothScroll.tsx. Components that animate on scroll wait for them
 * here, so none of that code sits in the first download.
 */
import type { gsap as Gsap } from "gsap";
import type { ScrollTrigger as ST } from "gsap/ScrollTrigger";
import type Lenis from "lenis";

export type Motion = { gsap: typeof Gsap; ScrollTrigger: typeof ST; lenis: Lenis | null };

declare global {
  interface Window {
    __abMotion?: Motion;
    __abReady?: boolean;
  }
}

/**
 * Runs `setup` when the motion libraries are ready (never, for visitors who
 * prefer reduced motion). Returns a cleanup for useEffect.
 */
export function onMotion(setup: (motion: Motion) => void | (() => void)) {
  let off: void | (() => void);
  const go = () => {
    if (window.__abMotion) off = setup(window.__abMotion);
  };
  if (window.__abMotion) go();
  else window.addEventListener("ab:motion", go, { once: true });
  return () => {
    window.removeEventListener("ab:motion", go);
    off?.();
  };
}
