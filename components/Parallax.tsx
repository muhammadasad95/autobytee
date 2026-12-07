"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { onMotion } from "./motion";

/**
 * Moves its content a few pixels against the scroll (GSAP ScrollTrigger,
 * scrubbed), which gives layered pieces a sense of depth.
 *   mode="pass"   drifts from +amount to -amount while crossing the screen
 *   mode="leave"  drifts up by amount as the page scrolls away from the top
 * Nothing moves without the motion libraries or with reduced motion.
 */
export function Parallax({
  children,
  amount = 30,
  mode = "pass",
  className = "",
}: {
  children: ReactNode;
  amount?: number;
  mode?: "pass" | "leave";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(
    () =>
      onMotion(({ gsap }) => {
        const el = ref.current;
        if (!el) return;
        const tween =
          mode === "leave"
            ? gsap.to(el, {
                y: -amount,
                ease: "none",
                scrollTrigger: { trigger: el, start: "top 15%", end: "bottom top", scrub: 0.6 },
              })
            : gsap.fromTo(
                el,
                { y: amount },
                { y: -amount, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 } },
              );
        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      }),
    [amount, mode],
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
