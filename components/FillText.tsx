"use client";

import { useEffect, useRef } from "react";
import { onMotion } from "./motion";

/**
 * A statement whose words brighten one by one as it scrolls through the
 * middle of the screen. Without the motion libraries (or with reduced motion)
 * the whole sentence is simply bright.
 */
export function FillText({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useEffect(
    () =>
      onMotion(({ ScrollTrigger }) => {
        const el = ref.current;
        if (!el) return;
        const spans = Array.from(el.querySelectorAll<HTMLElement>(".fill-word"));
        const trigger = ScrollTrigger.create({
          trigger: el,
          start: "top 80%",
          end: "bottom 45%",
          onUpdate: (self) => {
            const lit = Math.round(self.progress * spans.length);
            spans.forEach((span, i) => span.toggleAttribute("data-on", i < lit));
          },
        });
        return () => trigger.kill();
      }),
    [],
  );

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <span key={i} className="fill-word">
          {word}{" "}
        </span>
      ))}
    </p>
  );
}
