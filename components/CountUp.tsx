"use client";

import { useEffect, useRef } from "react";

/**
 * Counts from 0 to `value` once, when the number scrolls into view.
 * The real value is in the HTML from the start (and stays there for screen
 * readers), the width is reserved so nothing shifts, and reduced-motion users
 * simply see the final number.
 */
export function CountUp({ value, duration = 1600 }: { value: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const final = String(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || value < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 4);
          el.textContent = String(Math.round(value * eased));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.textContent = final;
    };
  }, [value, duration, final]);

  return (
    <>
      <span
        ref={ref}
        aria-hidden="true"
        className="inline-block tabular-nums"
        style={{ minWidth: `${final.length}ch` }}
      >
        {final}
      </span>
      <span className="sr-only">{final}</span>
    </>
  );
}
