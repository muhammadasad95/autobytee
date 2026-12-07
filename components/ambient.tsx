"use client";

import { useSyncExternalStore } from "react";
import { Pause, Play } from "./ui";

/**
 * One switch for everything that moves on its own: the hero terrain, the
 * marquee, the floating covers and the mark in the closing band. CSS reads
 * html[data-ambient="paused"]; the WebGL hero subscribes through the hook.
 */

let paused = false;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function toggle() {
  paused = !paused;
  document.documentElement.dataset.ambient = paused ? "paused" : "running";
  listeners.forEach((listener) => listener());
}

export function useAmbientPaused() {
  return useSyncExternalStore(
    subscribe,
    () => paused,
    () => false,
  );
}

/** Pause / play for background motion. Hidden by CSS when motion is already reduced. */
export function AmbientToggle({ className = "" }: { className?: string }) {
  const isPaused = useAmbientPaused();
  const label = isPaused ? "Play background animation" : "Pause background animation";
  return (
    <button type="button" onClick={toggle} aria-label={label} title={label} className={`ambient-toggle ${className}`}>
      {isPaused ? <Play /> : <Pause />}
    </button>
  );
}
