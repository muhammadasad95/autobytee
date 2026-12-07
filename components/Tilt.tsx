"use client";

import { useRef, type CSSProperties, type ElementType, type PointerEvent, type ReactNode } from "react";

/**
 * A card that tilts toward the pointer in 3D, with a highlight that follows it
 * (styles: ".tilt" in globals.css). Only reacts to a mouse or pen, never to
 * touch, and never when the visitor has asked for reduced motion.
 */
export function Tilt({
  as: Tag = "div",
  max = 6,
  className = "",
  style,
  children,
}: {
  as?: ElementType;
  /** Largest rotation in degrees. */
  max?: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const frame = useRef(0);

  const still = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const move = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch") return;
    const el = ref.current;
    if (!el) return;
    const { clientX, clientY } = e;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      const x = (clientX - r.left) / r.width;
      const y = (clientY - r.top) / r.height;
      el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
      el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
      el.style.setProperty("--hl", "1");
      if (still()) return;
      el.style.setProperty("--ry", `${((x - 0.5) * 2 * max).toFixed(2)}deg`);
      el.style.setProperty("--rx", `${((0.5 - y) * 2 * max).toFixed(2)}deg`);
      el.dataset.tilting = "";
    });
  };

  const leave = () => {
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(frame.current);
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--hl", "0");
    delete el.dataset.tilting;
  };

  return (
    <Tag ref={ref} onPointerMove={move} onPointerLeave={leave} className={`tilt ${className}`} style={style}>
      {children}
    </Tag>
  );
}
