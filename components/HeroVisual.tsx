"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { HeroScene } from "./HeroScene";
import { Glyph } from "./ui";
import type { IconName } from "@/data/site";

/** What the mesh stands for. Labels only: no figures, nothing to verify. */
const chips: { label: string; detail: string; icon: IconName; at: string; z: number; d: string }[] = [
  { label: "AI agents", detail: "WhatsApp · web · voice", icon: "chat", at: "left-[2%] top-[14%]", z: 70, d: "0s" },
  { label: "Automation", detail: "your tools, connected", icon: "automation", at: "right-[0%] top-[30%]", z: 110, d: "-2s" },
  { label: "Portals & SaaS", detail: "auth · payments · dashboards", icon: "platform", at: "left-[8%] bottom-[16%]", z: 90, d: "-4s" },
  { label: "Apps & websites", detail: "iOS · Android · web", icon: "web", at: "right-[6%] bottom-[4%]", z: 50, d: "-1s" },
];

/**
 * The hero's focal element: the node mesh (canvas) with four glass labels
 * floating at different depths in front of it. The whole plane leans toward
 * the cursor, which makes the labels shift against the mesh (real parallax).
 */
export function HeroVisual() {
  const plane = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const x = e.clientX / window.innerWidth - 0.5;
        const y = e.clientY / window.innerHeight - 0.5;
        plane.current?.style.setProperty("--sy", `${(x * 10).toFixed(2)}deg`);
        plane.current?.style.setProperty("--sx", `${(-y * 8).toFixed(2)}deg`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div className="scene parallax relative mx-auto aspect-square w-full max-w-[38rem]">
      <div ref={plane} className="scene-plane scene-in absolute inset-0">
        <HeroScene />
        {chips.map((chip) => (
          <div
            key={chip.label}
            className={`chip ${chip.at} hidden sm:flex`}
            style={{ transform: `translateZ(${chip.z}px)`, "--d": chip.d } as CSSProperties}
          >
            <span className="tile h-8 w-8 rounded-lg">
              <Glyph name={chip.icon} className="h-4 w-4" />
            </span>
            <span className="flex flex-col">
              <span className="text-sm font-semibold">{chip.label}</span>
              <span className="font-mono text-[0.68rem] text-soft">{chip.detail}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
