"use client";

import { useEffect, useRef } from "react";
import { onMotion } from "./motion";

/**
 * A figure that counts up from zero the first time it scrolls into view.
 * The real value is in the HTML from the start (and is what screen readers
 * get), so it is correct without scripts and with reduced motion.
 */
export function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(
    () =>
      onMotion(({ gsap, ScrollTrigger }) => {
        const el = ref.current;
        // Already on screen when the libraries arrive: leave the number alone.
        if (!el || el.getBoundingClientRect().top < window.innerHeight) return;
        const state = { n: 0 };
        const show = () => (el.textContent = `${Math.round(state.n)}${suffix}`);
        show();
        const tween = gsap.to(state, { n: value, duration: 1.5, ease: "power2.out", paused: true, onUpdate: show });
        const trigger = ScrollTrigger.create({ trigger: el, start: "top 90%", once: true, onEnter: () => tween.play() });
        return () => {
          trigger.kill();
          tween.kill();
          el.textContent = `${value}${suffix}`;
        };
      }),
    [value, suffix],
  );

  return (
    <>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        {value}
        {suffix}
      </span>
      <span className="sr-only">
        {value}
        {suffix}
      </span>
    </>
  );
}
