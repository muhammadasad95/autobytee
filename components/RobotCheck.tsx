"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Cloudflare Turnstile ("I am a person") for the forms. Shown on autobytee.com
 * only (preview addresses are not on the widget's list), or wherever
 * NEXT_PUBLIC_TURNSTILE_SITE_KEY was set when the site was built. The box adds a hidden field named
 * cf-turnstile-response to the form; functions/_shared/guard.js checks it when
 * TURNSTILE_SECRET_KEY is set. The script loads only on pages with a form.
 */
export const ROBOT_FIELD = "cf-turnstile-response";
/** The public key of the "Autobytee website" widget in Cloudflare. It only works on autobytee.com, so the box is shown only there. */
const LIVE_HOST = "autobytee.com";
const LIVE_SITE_KEY = "0x4AAAAAAHOH8WNiguOgMLQT";
const BUILD_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";
const SCRIPT = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

type Turnstile = { render: (el: HTMLElement, opts: Record<string, unknown>) => string; remove: (id: string) => void; reset: (id: string) => void };

/** A token works once. After a send that did not go through, the form calls this so the box makes a new one. */
export const resetRobotCheck = () => window.dispatchEvent(new Event("robot-check-reset"));

export function RobotCheck() {
  const box = useRef<HTMLDivElement>(null);
  const [siteKey, setSiteKey] = useState(BUILD_SITE_KEY);

  useEffect(() => {
    if (!BUILD_SITE_KEY && window.location.hostname === LIVE_HOST) setSiteKey(LIVE_SITE_KEY);
  }, []);

  useEffect(() => {
    if (!siteKey || !box.current) return;
    const el = box.current;
    let id: string | undefined;
    let gone = false;
    const show = () => {
      const t = (window as unknown as { turnstile?: Turnstile }).turnstile;
      if (gone || !t || id) return;
      id = t.render(el, { sitekey: siteKey, theme: "auto" });
    };
    let script = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT}"]`);
    if (!script) {
      script = document.createElement("script");
      script.src = SCRIPT;
      script.async = true;
      document.head.appendChild(script);
    }
    const reset = () => {
      const t = (window as unknown as { turnstile?: Turnstile }).turnstile;
      if (id && t) t.reset(id);
    };
    window.addEventListener("robot-check-reset", reset);
    script.addEventListener("load", show);
    show();
    return () => {
      gone = true;
      window.removeEventListener("robot-check-reset", reset);
      script?.removeEventListener("load", show);
      const t = (window as unknown as { turnstile?: Turnstile }).turnstile;
      if (id && t) t.remove(id);
    };
  }, [siteKey]);

  if (!siteKey) return null;
  return <div ref={box} className="min-h-[65px]" />;
}
