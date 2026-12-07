"use client";

import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";

/**
 * Fades and slides its content in the first time any part of it enters the
 * viewport, then leaves it alone ("once"). Styles live in globals.css under
 * "Scroll reveals"; `index` staggers siblings.
 *
 * Nothing can get stuck hidden:
 *  - the hidden state needs html[data-js], set by the script in app/layout.tsx
 *    and withdrawn if this module never reports in (window.__abReady);
 *  - anything already above the viewport when it is first measured is shown too
 *    (page opened half-way down, or reached through an in-page link);
 *  - reduced-motion users never get the hidden state at all.
 */

type Callback = () => void;

let shared: IntersectionObserver | null = null;
const waiting = new WeakMap<Element, Callback>();

function observer() {
  shared ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting && entry.boundingClientRect.top >= 0) continue;
        waiting.get(entry.target)?.();
        waiting.delete(entry.target);
        shared?.unobserve(entry.target);
      }
    },
    // Any visible sliver counts, measured a little above the bottom edge.
    { rootMargin: "0px 0px -8% 0px", threshold: 0 },
  );
  return shared;
}

export function Reveal({
  as: Tag = "div",
  from = "up",
  index = 0,
  className,
  style,
  children,
}: {
  as?: ElementType;
  from?: "up" | "left" | "right" | "scale";
  index?: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    (window as unknown as { __abReady?: boolean }).__abReady = true;
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setShown(true);
      return;
    }
    waiting.set(el, () => setShown(true));
    observer().observe(el);
    return () => {
      waiting.delete(el);
      shared?.unobserve(el);
    };
  }, []);

  return (
    <Tag
      ref={ref}
      data-reveal={from}
      data-in={shown ? "" : undefined}
      className={className}
      style={{ "--i": index, ...style } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
