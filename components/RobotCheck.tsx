"use client";

import { useEffect, useRef } from "react";

/**
 * Cloudflare Turnstile ("I am a person") for the forms. Shows nothing unless
 * NEXT_PUBLIC_TURNSTILE_SITE_KEY was set when the site was built, so the forms
 * work the same with or without it. The box adds a hidden field named
 * cf-turnstile-response to the form; functions/_shared/guard.js checks it when
 * TURNSTILE_SECRET_KEY is set. The script loads only on pages with a form.
 */
export const ROBOT_FIELD = "cf-turnstile-response";
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";
const SCRIPT = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

type Turnstile = { render: (el: HTMLElement, opts: Record<string, unknown>) => string; remove: (id: string) => void };

export function RobotCheck() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!SITE_KEY || !box.current) return;
    const el = box.current;
    let id: string | undefined;
    let gone = false;
    const show = () => {
      const t = (window as unknown as { turnstile?: Turnstile }).turnstile;
      if (gone || !t || id) return;
      id = t.render(el, { sitekey: SITE_KEY, theme: "auto" });
    };
    let script = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT}"]`);
    if (!script) {
      script = document.createElement("script");
      script.src = SCRIPT;
      script.async = true;
      document.head.appendChild(script);
    }
    script.addEventListener("load", show);
    show();
    return () => {
      gone = true;
      script?.removeEventListener("load", show);
      const t = (window as unknown as { turnstile?: Turnstile }).turnstile;
      if (id && t) t.remove(id);
    };
  }, []);

  if (!SITE_KEY) return null;
  return <div ref={box} className="min-h-[65px]" />;
}
