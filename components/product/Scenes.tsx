"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Pic } from "./Pic";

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

export const loop = (delay: number, name: string, extra = "") => ({ animation: `${name} 8s var(--ease) ${delay}s infinite both ${extra}` }) as React.CSSProperties;

const Av = ({ n, i, size = 28 }: { n: string; i: number; size?: number }) => (
  <span className="grid flex-none place-items-center rounded-full font-semibold text-[#17120e]" style={{ width: size, height: size, fontSize: size * 0.4, background: ["#ff9b7a", "#7bb7a6", "#e9b866", "#9db4e8", "#d99ad0"][i % 5] }}>
    {n[0]}
  </span>
);

export function PostsScene() {
  return (
    <div className="pl-scene pl-anim grid h-full gap-4 sm:grid-cols-[1fr_1fr]" aria-hidden="true">
      <div className="flex flex-col gap-3">
        <div className="rounded-xl border border-line-mid bg-white p-3">
          <p className="text-[0.65rem] font-semibold uppercase tracking-wide text-faint">What is it about?</p>
          <div className="mt-1 overflow-hidden whitespace-nowrap">
            <p className="inline-block overflow-hidden whitespace-nowrap text-[0.95rem] font-medium text-fg" style={{ ...loop(0, "pl-type"), animationTimingFunction: "steps(29,end)" }}>
              New summer collection is here
            </p>
          </div>
        </div>
        <div className="rounded-xl border border-line-mid bg-white p-3" style={loop(1.6, "pl-pop-keep")}>
          <p className="text-[0.65rem] font-semibold uppercase tracking-wide text-faint">Caption</p>
          <p className="mt-1 text-[0.82rem] leading-snug text-soft">Light linen, fresh colours. Message us to hold your size.</p>
        </div>
        <div className="mt-auto flex flex-wrap items-center gap-2" style={loop(3.2, "pl-pop-keep")}>
          <span className="rounded-full border border-accent/40 bg-accent/10 px-2.5 py-1 text-[0.68rem] font-medium text-coral">Facebook</span>
          <span className="rounded-full border border-accent/40 bg-accent/10 px-2.5 py-1 text-[0.68rem] font-medium text-coral">Instagram</span>
          <span className="rounded-full border border-line-mid bg-white px-2.5 py-1 text-[0.68rem] text-soft">Friday, 6 pm</span>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-2 sm:grid-rows-2">
        {([0, 1, 2] as const).map((k, i) => (
          <div key={k} className={`overflow-hidden rounded-xl border border-dashed border-line-mid bg-gradient-to-br from-[#fbf3e8] to-[#f1e4d3] ${i === 0 ? "sm:col-span-2" : ""}`}>
            <div style={loop(1.4 + i * 0.5, "pl-pop-keep")}>
              <Pic kind={k} className={`w-full ${i === 0 ? "aspect-[2/1]" : "aspect-square"}`} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const inboxRows: [string, string, string][] = [
  ["Amna K.", "Is the blue set in size M?", "9:41"],
  ["Bilal R.", "I will collect today", "9:20"],
  ["Sana M.", "Booked for Thursday", "8:55"],
  ["Hira A.", "Can you send the prices?", "Mon"],
  ["Omar F.", "Order 1042 arrived", "Mon"],
];

export function InboxScene() {
  return (
    <div className="pl-scene pl-anim grid h-full gap-3 sm:grid-cols-[0.9fr_1.1fr]" aria-hidden="true">
      <ul className="hidden divide-y divide-line overflow-hidden rounded-xl border border-line-mid bg-white sm:block">
        {inboxRows.map(([n, m, tm], i) => (
          <li key={n} className={`flex items-center gap-2.5 px-3 py-2.5 ${i === 0 ? "bg-accent/10" : ""}`}>
            <Av n={n} i={i} />
            <span className="min-w-0 flex-1">
              <span className="flex justify-between gap-1">
                <span className="truncate text-[0.76rem] font-semibold text-fg">{n}</span>
                <span className="text-[0.62rem] text-faint">{tm}</span>
              </span>
              <span className="block truncate text-[0.7rem] text-soft">{m}</span>
            </span>
            {i < 2 && <span className="h-2 w-2 flex-none rounded-full bg-accent" />}
          </li>
        ))}
      </ul>
      <div className="flex flex-col gap-2 rounded-xl border border-line-mid bg-white p-3">
        <div className="flex items-center gap-2 border-b border-line pb-2">
          <Av n="Amna" i={0} size={26} />
          <span className="text-[0.78rem] font-semibold text-fg">Amna K.</span>
          <span className="ml-auto rounded-full bg-mint/10 px-2 py-0.5 text-[0.62rem] text-mint">Repeat customer</span>
        </div>
        <p className="max-w-[88%] self-start rounded-2xl rounded-bl-md bg-raised px-3 py-2 text-[0.78rem] text-fg" style={loop(0.2, "pl-pop-keep")}>Is the blue linen set in size M?</p>
        <p className="max-w-[88%] self-end rounded-2xl rounded-br-md bg-accent px-3 py-2 text-[0.78rem] text-on-accent" style={loop(1.6, "pl-pop-keep")}>Yes, ready by Thursday.</p>
        <p className="max-w-[88%] self-start rounded-2xl rounded-bl-md bg-raised px-3 py-2 text-[0.78rem] text-fg" style={loop(3, "pl-pop-keep")}>Perfect, thank you!</p>
        <p className="mt-auto rounded-lg border border-line-mid px-3 py-2 text-[0.72rem] text-soft">Write a reply</p>
      </div>
    </div>
  );
}

export function BookingsScene() {
  const hours = ["9", "10", "11", "12", "1", "2"];
  const cols = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const blocks: [number, number, string][] = [[0, 1, "Fitting"], [1, 0, "Consult"], [1, 3, "Lunch"], [2, 2, "Fitting"], [3, 1, "Pickup"], [4, 4, "Consult"]];
  return (
    <div className="pl-scene pl-anim relative grid h-full min-h-[13rem] grid-cols-[1.4rem_repeat(5,1fr)] grid-rows-[1.5rem_repeat(6,1fr)] overflow-hidden rounded-xl border border-line-mid bg-white" aria-hidden="true">
      <span />
      {cols.map((c) => (
        <span key={c} className="border-b border-l border-line px-1 py-1 text-[0.6rem] font-semibold text-soft">{c}</span>
      ))}
      {hours.flatMap((h, r) => [
        <span key={h} className="border-t border-line pr-0.5 pt-0.5 text-right text-[0.55rem] text-faint" style={{ gridRow: r + 2, gridColumn: 1 }}>{h}</span>,
        ...cols.map((c, ci) => <span key={h + c} className="border-l border-t border-line" style={{ gridRow: r + 2, gridColumn: ci + 2 }} />),
      ])}
      {blocks.map(([c, r, l]) => (
        <span key={l + c} className="z-10 m-[2px] truncate rounded border-l-2 border-coral/70 bg-fg/[0.06] px-1 text-[0.58rem] font-medium leading-5 text-fg" style={{ gridColumn: c + 2, gridRow: r + 2 }}>{l}</span>
      ))}
      <span className="z-20 m-[2px] truncate rounded bg-accent px-1 text-[0.6rem] font-semibold leading-5 text-on-accent" style={{ gridColumn: 4, gridRow: 7, ...loop(1.2, "pl-pop-keep")}}>New</span>
    </div>
  );
}

export function AdsScene() {
  return (
    <div className="pl-scene pl-anim grid h-full gap-4 sm:grid-cols-[1.15fr_0.85fr]" aria-hidden="true">
      <div className="flex flex-col gap-4">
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
          <p className="rounded-lg bg-white/75 px-3 py-2.5 text-soft">Who sees it <strong className="block text-fg">People near you</strong></p>
          <p className="rounded-lg bg-white/75 px-3 py-2.5 text-soft">For how long <strong className="block text-fg">7 days</strong></p>
          <p className="rounded-lg bg-white/75 px-3 py-2.5 text-soft">Where <strong className="block text-fg">Facebook, Instagram</strong></p>
          <p className="rounded-lg bg-white/75 px-3 py-2.5 text-soft">Stop any time <strong className="block text-fg">Yes, one press</strong></p>
        </div>
        <div className="mt-auto flex items-center justify-between gap-3">
          <span className="text-[0.74rem] text-faint">Made paused. You press go.</span>
          <span className="rounded-lg bg-fg px-4 py-2 text-[0.8rem] font-semibold text-[#fffcf8]">Start</span>
        </div>
      </div>
      <div className="hidden overflow-hidden rounded-xl border border-line-mid bg-white shadow-sm sm:block">
        <div className="flex items-center gap-2 px-3 py-2">
          <Av n="Sunrise" i={0} size={22} />
          <span className="text-[0.7rem] font-semibold text-fg">Sunrise Boutique</span>
          <span className="ml-auto text-[0.6rem] text-faint">Ad</span>
        </div>
        <Pic kind={1} className="aspect-[5/4] w-full" />
        <p className="px-3 py-2 text-[0.72rem] text-soft"><strong className="text-fg">Linen sets, from $24.</strong> Message us to order.</p>
      </div>
    </div>
  );
}

export function StudioScene() {
  return (
    <div className="pl-scene pl-anim flex h-full flex-col gap-3" aria-hidden="true">
      <div className="rounded-xl bg-white/10 p-3 text-[0.82rem] text-[#fffcf8]">
        <span className="block overflow-hidden whitespace-nowrap" style={{ ...loop(0, "pl-type"), animationTimingFunction: "steps(30,end)" }}>
          A straw hat on a sunny table
        </span>
      </div>
      <div className="flex items-center gap-3">
        <span className="rounded-lg bg-accent px-3 py-1.5 text-[0.74rem] font-semibold text-on-accent">Make it</span>
        <span className="text-[0.72rem] text-[#fffcf8]/70">4 credits</span>
      </div>
      <div className="mt-auto overflow-hidden rounded-xl bg-white/10">
        <div style={loop(2.4, "pl-pop-keep")}>
          <Pic kind={2} className="aspect-[5/3] w-full" />
        </div>
      </div>
    </div>
  );
}

export function WebsiteScene() {
  const items: [string, boolean][] = [["Contact details found", true], ["Pages read", true], ["Chat button ready", true], ["Booking page linked", true], ["Search title missing", false]];
  return (
    <div className="pl-scene pl-anim relative flex h-full flex-col justify-between gap-2" aria-hidden="true">
      {items.map(([item, ok]) => (
        <div key={item} className="flex items-center gap-2.5 rounded-lg border border-line-mid bg-white px-3 py-2.5 text-[0.78rem] text-fg">
          <span className={`grid h-5 w-5 flex-none place-items-center rounded-full text-[0.65rem] font-bold ${ok ? "bg-mint/15 text-mint" : "bg-accent/20 text-coral"}`}>{ok ? "✓" : "!"}</span>
          {item}
          {!ok && <span className="ml-auto text-[0.62rem] font-medium text-coral">Fix it</span>}
        </div>
      ))}
    </div>
  );
}

export function DealsScene() {
  const columns: [string, [string, string][]][] = [
    ["New", [["Asked about prices", "Website form"], ["Opening hours?", "Chat"], ["Delivery to Karachi?", "Email"]]],
    ["Talking", [["Sent a price list", "Hira A."], ["Wants 20 shirts", "Bilal R."], ["Sample requested", "Zara Q."]]],
    ["Quote sent", [["Wedding order", "Sana M."], ["Monthly supply", "Omar F."]]],
    ["Won", [["First order", "Amna K."], ["Repeat order", "Daniyal S."], ["Gift boxes", "Noor A."]]],
  ];
  let k = 0;
  return (
    <div className="pl-scene pl-anim grid h-full grid-cols-2 gap-3 md:grid-cols-4" aria-hidden="true">
      {columns.map(([name, cards], ci) => (
        <div key={name} className="rounded-xl border border-line-mid bg-raised/60 p-2.5">
          <p className="mb-2 flex items-center justify-between text-[0.72rem] font-semibold text-fg">{name}<span className="text-[0.62rem] font-normal text-faint">{cards.length + (ci === 0 ? 1 : 0)}</span></p>
          <div className="space-y-2">
            {cards.map(([c, who]) => (
              <div key={c} className="flex items-center gap-2 rounded-lg border border-line-mid bg-white px-2.5 py-2">
                <Av n={who} i={k++} size={22} />
                <span className="min-w-0">
                  <span className="block truncate text-[0.74rem] font-medium text-fg">{c}</span>
                  <span className="block truncate text-[0.62rem] text-faint">{who}</span>
                </span>
              </div>
            ))}
            {ci === 0 && (
              <p className="relative z-10 rounded-lg border border-accent bg-white px-2.5 py-2 text-[0.74rem] font-medium text-fg shadow-md" style={{ ...loop(0, "pl-move"), animationDuration: "6s" }}>
                Wants a quote
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
