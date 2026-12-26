"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { DressPicture } from "./HeroScene";

/**
 * The little animated scenes inside the feature tiles. Plain HTML and CSS
 * (keyframes in app/product.css), moving only transform and opacity. They are
 * drawn pictures with made-up words and are hidden from screen readers; the
 * tile title says what each one is.
 */

/** Tells the scenes inside whether they are on screen, so they stop when they are not. */
export function PlayWhenVisible({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [play, setPlay] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setPlay(e.isIntersecting), { rootMargin: "120px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} data-play={play} className={className}>
      {children}
    </div>
  );
}

const loop = (delay: number, name: string, extra = "") => ({ animation: `${name} 8s var(--ease) ${delay}s infinite ${extra}` }) as React.CSSProperties;

export function PostsScene() {
  return (
    <div className="pl-scene pl-anim space-y-3" aria-hidden="true">
      <div className="rounded-xl border border-line-mid bg-white p-3">
        <p className="text-[0.65rem] font-semibold uppercase tracking-wide text-faint">What is it about?</p>
        <div className="mt-1 overflow-hidden whitespace-nowrap">
          <p className="inline-block overflow-hidden whitespace-nowrap text-[0.92rem] font-medium text-fg" style={{ ...loop(0, "pl-type"), animationTimingFunction: "steps(27,end)", width: "0" }}>
            New summer dresses are here
          </p>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2.5">
        {[0, 0.5, 1].map((d, i) => (
          <div key={i} className="overflow-hidden rounded-xl border border-line-mid" style={loop(d + 1.5, "pl-pop")}>
            <DressPicture className="aspect-square w-full" />
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2" style={loop(3.6, "pl-pop")}>
        <span className="rounded-full border border-accent/40 bg-accent/10 px-2.5 py-1 text-[0.68rem] font-medium text-coral">Facebook</span>
        <span className="rounded-full border border-accent/40 bg-accent/10 px-2.5 py-1 text-[0.68rem] font-medium text-coral">Instagram</span>
        <span className="rounded-full border border-line-mid px-2.5 py-1 text-[0.68rem] text-soft">Friday, 6 pm</span>
      </div>
    </div>
  );
}

export function InboxScene() {
  return (
    <div className="pl-scene pl-anim flex flex-col gap-2" aria-hidden="true">
      <p className="max-w-[85%] self-start rounded-2xl rounded-bl-md bg-white px-3 py-2 text-[0.8rem] text-fg shadow-sm" style={loop(0.2, "pl-pop")}>
        Are you open on Friday?
      </p>
      <p className="max-w-[85%] self-end rounded-2xl rounded-br-md bg-accent px-3 py-2 text-[0.8rem] text-on-accent" style={loop(1.6, "pl-pop")}>
        Yes, from 10 to 6.
      </p>
      <p className="max-w-[85%] self-start rounded-2xl rounded-bl-md bg-white px-3 py-2 text-[0.8rem] text-fg shadow-sm" style={loop(3, "pl-pop")}>
        Can I book a fitting?
      </p>
      <p className="max-w-[85%] self-end rounded-2xl rounded-br-md bg-accent px-3 py-2 text-[0.8rem] text-on-accent" style={loop(4.4, "pl-pop")}>
        Of course. Pick a time here.
      </p>
      <p className="max-w-[85%] self-start rounded-2xl rounded-bl-md bg-white px-3 py-2 text-[0.8rem] text-fg shadow-sm" style={loop(5.6, "pl-pop")}>
        Thank you!
      </p>
    </div>
  );
}

export function BookingsScene() {
  const slots = ["10:00", "11:00", "11:30", "12:00", "2:00", "3:00", "4:30", "5:00", "5:30"];
  return (
    <div className="pl-scene pl-anim grid grid-cols-3 gap-2" aria-hidden="true">
      {slots.map((s, i) => {
        const taken = i === 2 || i === 6;
        return (
          <div key={s} className="relative rounded-lg border border-line-mid bg-white px-2 py-3.5 text-center">
            <span className="font-mono text-[0.7rem] text-soft">{s}</span>
            {(taken || i === 5) && (
              <span
                className="absolute inset-0 grid place-items-center rounded-lg bg-accent text-[0.68rem] font-semibold text-on-accent"
                style={taken ? { opacity: 1 } : { ...loop(1.2, "pl-pop-keep"), opacity: 0 }}
              >
                Booked
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function AdsScene() {
  return (
    <div className="pl-scene pl-anim space-y-4" aria-hidden="true">
      <div>
        <div className="flex items-baseline justify-between text-[0.78rem]">
          <span className="font-semibold text-fg">Daily amount</span>
          <span className="text-soft">The most it can cost: <strong className="text-fg">$35</strong></span>
        </div>
        <div className="relative mt-3 h-2 rounded-full bg-fg/10">
          <span className="absolute left-0 top-0 h-2 rounded-full bg-accent" style={{ ...loop(0, "pl-fill"), width: "62%" }} />
          <span className="absolute -top-1.5 h-5 w-5 -translate-x-1/2 rounded-full border-2 border-accent bg-white shadow" style={{ ...loop(0, "pl-slide"), left: "62%" }} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2.5 text-[0.76rem]">
        <p className="rounded-lg bg-white/70 px-3 py-2.5 text-soft">Who sees it <strong className="block text-fg">People near you</strong></p>
        <p className="rounded-lg bg-white/70 px-3 py-2.5 text-soft">For how long <strong className="block text-fg">7 days</strong></p>
      </div>
      <div className="flex items-center justify-between gap-3">
        <span className="text-[0.74rem] text-faint">Made paused. You press go.</span>
        <span className="rounded-lg bg-fg px-4 py-2 text-[0.8rem] font-semibold text-[#fffcf8]">Start</span>
      </div>
    </div>
  );
}

export function StudioScene() {
  return (
    <div className="pl-scene pl-anim space-y-3" aria-hidden="true">
      <div className="rounded-xl bg-white/10 p-3 text-[0.82rem] text-[#fffcf8]">
        <span className="block overflow-hidden whitespace-nowrap" style={{ ...loop(0, "pl-type"), animationTimingFunction: "steps(30,end)", width: "0" }}>
          A bright summer dress on a table
        </span>
      </div>
      <div className="flex items-center gap-3">
        <span className="rounded-lg bg-accent px-3 py-1.5 text-[0.74rem] font-semibold text-on-accent">Make it</span>
        <span className="text-[0.72rem] text-[#fffcf8]/70">4 credits</span>
      </div>
      <div className="overflow-hidden rounded-xl" style={loop(2.4, "pl-pop")}>
        <DressPicture className="aspect-[2/1] w-full object-cover" />
      </div>
    </div>
  );
}

export function WebsiteScene() {
  const items = ["Contact details found", "Pages read", "Chat button ready", "Booking page linked", "Search title missing"];
  return (
    <div className="pl-scene pl-anim space-y-2" aria-hidden="true">
      {items.map((item, i) => {
        const bad = i === 4;
        return (
          <div key={item} className="flex items-center gap-2.5 rounded-lg border border-line-mid bg-white px-3 py-2 text-[0.78rem] text-fg">
            <span
              className={`grid h-5 w-5 flex-none place-items-center rounded-full text-[0.65rem] font-bold ${bad ? "bg-accent/20 text-coral" : "bg-mint/15 text-mint"}`}
              style={loop(0.6 + i * 0.7, "pl-tick", "both")}
            >
              {bad ? "!" : "✓"}
            </span>
            {item}
          </div>
        );
      })}
    </div>
  );
}

export function DealsScene() {
  const col = (name: string, cards: string[], extra?: ReactNode) => (
    <div className="rounded-xl border border-line-mid bg-white/70 p-2.5">
      <p className="mb-2 text-[0.72rem] font-semibold text-fg">{name}</p>
      <div className="space-y-2">
        {cards.map((c) => (
          <p key={c} className="rounded-lg border border-line-mid bg-white px-2.5 py-2 text-[0.74rem] text-soft">
            {c}
          </p>
        ))}
        {extra}
      </div>
    </div>
  );
  return (
    <div className="pl-scene pl-anim grid grid-cols-3 gap-3" aria-hidden="true">
      {col(
        "New",
        ["Asked about prices", "Chat: opening hours"],
        <p
          className="relative z-10 rounded-lg border border-accent bg-white px-2.5 py-2 text-[0.74rem] font-medium text-fg shadow-md"
          style={{ ...loop(0, "pl-move"), animationDuration: "6s" }}
        >
          Wants a quote
        </p>,
      )}
      {col("Talking", ["Sent a price list"])}
      {col("Won", ["First order"])}
    </div>
  );
}
