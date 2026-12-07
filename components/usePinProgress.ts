"use client";

import { useCallback, useEffect, useRef, type RefObject } from "react";

/**
 * Drives a "pinned" section: a tall <section> whose inner stage is
 * position: sticky, so scrolling through the section's extra height plays the
 * stage like a timeline.
 *
 *   --pos   0 → steps, the scroll position inside the section (a CSS variable
 *           the stage's children build their transforms from)
 *   onStep  called with the nearest whole step, for captions and controls
 *
 * Where the browser has scroll-driven animations, CSS writes --pos itself
 * (see ".pin" in globals.css) and this hook only reports the step. Elsewhere
 * the hook writes --pos from a scroll listener, throttled to one write a frame.
 *
 * `query` is the media condition under which the CSS actually pins the
 * section. Outside it the section is an ordinary list and the hook stays idle.
 */
export function usePinProgress(
  ref: RefObject<HTMLElement | null>,
  steps: number,
  query: string,
  onStep: (step: number) => void,
) {
  const current = useRef(0);

  const pinned = useCallback(
    () => document.documentElement.hasAttribute("data-js") && window.matchMedia(query).matches,
    [query],
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    (window as unknown as { __abReady?: boolean }).__abReady = true;

    const native = CSS.supports("(animation-timeline: view()) and (animation-range: contain)");
    let raf = 0;

    const measure = () => {
      raf = 0;
      let pos = 0;
      if (pinned()) {
        const rect = el.getBoundingClientRect();
        const travel = rect.height - window.innerHeight;
        pos = travel > 0 ? Math.min(Math.max(-rect.top / travel, 0), 1) * steps : 0;
      }
      if (!native) el.style.setProperty("--pos", pos.toFixed(4));
      const step = Math.round(pos);
      if (step !== current.current) {
        current.current = step;
        onStep(step);
      }
    };
    const queue = () => {
      raf ||= requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [ref, steps, pinned, onStep]);

  /** Scroll the page so that `step` is the one on stage. Does nothing unless pinned. */
  const goTo = useCallback(
    (step: number) => {
      const el = ref.current;
      if (!el || !pinned()) return;
      const travel = el.offsetHeight - window.innerHeight;
      if (travel <= 0) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      // behavior "auto" defers to the page's scroll-behavior, which is smooth unless motion is reduced.
      window.scrollTo({ top: top + (travel * step) / steps, behavior: "auto" });
    },
    [ref, steps, pinned],
  );

  return { goTo, pinned };
}
