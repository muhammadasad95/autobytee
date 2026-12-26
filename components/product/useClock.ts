"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A looping clock for the animated scenes. It only runs while the scene is on
 * screen and the tab is visible, and never when the visitor asked for reduced
 * motion: then it stays on `still`, a frame that already shows the finished
 * result. Server and first paint also use `still`, so the picture is never empty.
 */
export function useClock(period: number, still: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [t, setT] = useState(still);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = false;
    let raf = 0;
    let start = 0;
    let last = 0;
    const tick = (now: number) => {
      if (!start) start = now;
      if (now - last > 33) {
        last = now;
        setT((now - start) % period);
      }
      raf = requestAnimationFrame(tick);
    };
    const sync = () => {
      const run = visible && !document.hidden;
      setPlaying(run);
      cancelAnimationFrame(raf);
      if (run) {
        start = 0;
        raf = requestAnimationFrame(tick);
      }
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      cancelAnimationFrame(raf);
    };
  }, [period]);

  return { ref, t, playing };
}

/** The part of `text` typed between `from` and `to` milliseconds. */
export const typed = (text: string, t: number, from: number, to: number) =>
  text.slice(0, Math.max(0, Math.min(text.length, Math.round(((t - from) / (to - from)) * text.length))));

/** Plays between two moments: 0 before, 1 after. */
export const between = (t: number, from: number, to: number) => Math.max(0, Math.min(1, (t - from) / (to - from)));
