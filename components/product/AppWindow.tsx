"use client";

import type { ReactNode } from "react";
import { ProductIcon } from "./icons";

/**
 * Small drawn views of the Autobytee app, built from HTML so they stay sharp on
 * every screen. They are illustrations with example words, not real customers.
 */

export type ViewId = "today" | "inbox" | "posts" | "bookings" | "deals" | "ads" | "studio";

export const viewList: { id: ViewId; label: string; icon: Parameters<typeof ProductIcon>[0]["name"]}[] = [
  { id: "today", label: "Today", icon: "calendar" },
  { id: "inbox", label: "Inbox", icon: "inbox" },
  { id: "posts", label: "Posts", icon: "posts" },
  { id: "bookings", label: "Bookings", icon: "calendar" },
  { id: "deals", label: "Deals", icon: "deals" },
  { id: "ads", label: "Ads", icon: "ads" },
  { id: "studio", label: "Create", icon: "wand" },
];

const Pill = ({ children, tone = "plain" }: { children: ReactNode; tone?: "plain" | "ember" | "mint" | "soon" }) => (
  <span
    className={`inline-flex flex-none items-center rounded-full border px-2.5 py-1 text-[0.875rem] font-medium leading-none ${
      tone === "ember"
        ? "border-accent/40 bg-accent/15 text-coral"
        : tone === "mint"
          ? "border-mint/30 bg-mint/10 text-mint"
          : tone === "soon"
            ? "border-line-mid bg-fg/5 text-soft"
            : "border-line-mid text-fg"
    }`}
  >
    {children}
  </span>
);


function Today() {
  const rows = [
    { t: "New message", d: "From your website form: “Do you have this in blue?”", tag: "Reply", tone: "ember" as const },
    { t: "Booking", d: "Tomorrow, 4:30 pm. A reminder goes out an hour before.", tag: "Confirmed", tone: "mint" as const },
    { t: "Post ready", d: "New arrivals, with the caption and pictures ready to copy.", tag: "Post it", tone: "plain" as const },
    { t: "Enquiry", d: "Asked about prices two days ago. No reply yet.", tag: "Follow up", tone: "plain" as const },
  ];
  return (
    <div>
      <div className="flex items-end justify-between">
        <div>
          <p className="font-display text-[1.45rem] font-bold tracking-[-0.03em]">Good morning</p>
          <p className="text-sm text-soft">4 things need you today</p>
        </div>
        <span className="hidden rounded-lg bg-accent px-3.5 py-2 text-[0.875rem] font-semibold text-on-accent sm:block">Do the next thing</span>
      </div>
      <ul className="mt-4 divide-y divide-line rounded-xl border border-line bg-fg/[0.03]">
        {rows.map((r) => (
          <li key={r.t} className="flex items-center gap-3 px-3.5 py-3">
            <span className="grid h-9 w-9 flex-none place-items-center rounded-lg bg-accent/15 font-display text-sm font-bold text-coral">{r.t[0]}</span>
            <span className="min-w-0 flex-1">
              <span className="block text-[0.9rem] font-semibold">{r.t}</span>
              <span className="block truncate text-[0.875rem] text-soft">{r.d}</span>
            </span>
            <Pill tone={r.tone}>{r.tag}</Pill>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Inbox() {
  const people = [
    { n: "Website form", m: "Do you have this in blue?", unread: true, icon: "globe" as const },
    { n: "Email reply", m: "Thanks, see you Thursday", unread: false, icon: "mail" as const },
    { n: "Website chat", m: "What time do you open?", unread: true, icon: "whatsapp" as const },
  ];
  return (
    <div className="grid gap-3 sm:grid-cols-[0.8fr_1.2fr]">
      <ul className="divide-y divide-line rounded-xl border border-line bg-fg/[0.03]">
        {people.map((p, i) => (
          <li key={p.n} className={`flex items-center gap-3 px-3 py-3 ${i === 0 ? "bg-accent/10" : ""}`}>
            <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-accent/15 text-coral"><ProductIcon name={p.icon} className="h-[1.1rem] w-[1.1rem]" /></span>
            <span className="min-w-0 flex-1">
              <span className="block text-[0.875rem] font-semibold">{p.n}</span>
              <span className="block truncate text-[0.875rem] text-soft">{p.m}</span>
            </span>
            {p.unread && <span className="h-2 w-2 flex-none rounded-full bg-accent" />}
          </li>
        ))}
      </ul>
      <div className="flex flex-col gap-2 rounded-xl border border-line bg-fg/[0.03] p-3">
        <p className="max-w-[82%] self-start rounded-2xl rounded-bl-md border border-line bg-raised px-3 py-2 text-[0.875rem] text-soft">Do you have this in blue?</p>
        <p className="max-w-[82%] self-end rounded-2xl rounded-br-md border border-accent/30 bg-accent/20 px-3 py-2 text-[0.875rem]">Yes! We have it in blue and green. Want me to hold one?</p>
        <div className="mt-auto flex items-center gap-2 pt-2 text-[0.875rem] text-soft">
          Reply by <Pill tone="ember">Email</Pill>
          <Pill>WhatsApp</Pill>
        </div>
      </div>
    </div>
  );
}

function Posts() {
  return (
    <div className="grid gap-3 sm:grid-cols-[0.85fr_1.15fr]">
      <div className="grid grid-cols-2 gap-2">
        {[
          ["/photos/restaurant-320.webp", "A chef placing a plate of food"],
          ["/videos/walk-poster.webp", "A woman in an orange linen dress"],
          ["/photos/salon-card-320.webp", "A salon offer card"],
          ["/photos/shop-320.webp", "A shop owner handing over a paper bag"],
        ].map(([src, alt]) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={src} src={src} alt={alt} width={320} height={320} loading="lazy" decoding="async" className="aspect-square w-full rounded-xl border border-line object-cover" />
        ))}
      </div>
      <div className="flex flex-col gap-2.5 rounded-xl border border-line bg-fg/[0.03] p-3.5">
        <p className="text-[0.875rem] font-semibold">Caption</p>
        <p className="rounded-lg border border-line bg-raised p-2.5 text-[0.875rem] leading-snug text-soft">
          New arrivals are here. Come and see them this week, or message us to hold your favourite.
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <Pill tone="ember">Facebook</Pill>
          <Pill tone="ember">Instagram</Pill>
          <Pill>Friday, 6:00 pm</Pill>
        </div>
        <div className="mt-auto flex items-center justify-between gap-2 pt-1">
          <span className="rounded-lg bg-accent px-3 py-2 text-[0.875rem] font-semibold text-on-accent">Schedule</span>
        </div>
      </div>
    </div>
  );
}

function Bookings() {
  const slots = [
    { t: "10:00", w: "Free" },
    { t: "11:30", w: "Booked" },
    { t: "2:00", w: "Free" },
    { t: "4:30", w: "Booked" },
    { t: "5:30", w: "Free" },
  ];
  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="font-display text-[1.6rem] font-bold tracking-[-0.03em]">Tomorrow</p>
        <Pill tone="mint">2 booked</Pill>
      </div>
      <ul className="mt-5 grid gap-3 sm:grid-cols-5">
        {slots.map((s) => (
          <li
            key={s.t}
            className={`rounded-xl border px-2 py-5 text-center ${s.w === "Booked" ? "border-accent/40 bg-accent/15" : "border-line bg-fg/[0.03]"}`}
          >
            <p className="font-display text-[1.35rem] font-bold">{s.t}</p>
            <p className={`mt-1 text-[1rem] ${s.w === "Booked" ? "text-coral" : "text-faint"}`}>{s.w}</p>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-[1rem] leading-snug text-soft">Customers choose a free time on your page. They get a reminder, so fewer people forget.</p>
    </div>
  );
}

function Deals() {
  const cols = [
    { n: "New", c: ["Asked about prices", "Chat: opening hours"] },
    { n: "Talking", c: ["Wants a quote"] },
    { n: "Won", c: ["First order"] },
  ];
  return (
    <div className="grid grid-cols-3 gap-2.5">
      {cols.map((col) => (
        <div key={col.n} className="rounded-xl border border-line bg-fg/[0.03] p-2.5">
          <p className="mb-2 flex items-center justify-between text-[0.875rem] font-semibold">
            {col.n} <span className="text-faint">{col.c.length}</span>
          </p>
          <div className="space-y-2">
            {col.c.map((card) => (
              <p key={card} className="rounded-lg border border-line bg-raised px-2.5 py-2 text-[0.875rem] leading-snug text-soft">
                {card}
              </p>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function Ads() {
  return (
    <div className="grid gap-3 sm:grid-cols-[1fr_1fr]">
      <div className="space-y-2">
        <p className="text-[0.875rem] font-semibold">What do you want?</p>
        {["More WhatsApp messages", "More enquiries on my website", "More visitors"].map((g, i) => (
          <p key={g} className={`rounded-lg border px-3 py-2.5 text-[0.875rem] ${i === 1 ? "border-accent/50 bg-accent/10" : "border-line bg-fg/[0.03] text-soft"}`}>
            {g}
          </p>
        ))}
      </div>
      <div className="flex flex-col gap-2.5 rounded-xl border border-line bg-fg/[0.03] p-3.5">
        <p className="text-[0.875rem] font-semibold">Check the money</p>
        <p className="rounded-lg border border-line bg-raised p-2.5 text-[0.875rem] text-soft">
          $5 a day for 7 days. <span className="font-semibold text-fg">You will never spend more than $35.</span>
        </p>
        <p className="text-[0.875rem] text-faint">Made paused. Nothing is shown until you press go.</p>
        <span className="mt-auto self-start rounded-lg bg-accent px-3 py-2 text-[0.875rem] font-semibold text-on-accent">Make my campaign</span>
      </div>
    </div>
  );
}

function Studio() {
  return (
    <div>
      <p className="text-[0.875rem] font-semibold">What do you want to make?</p>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {["Picture", "Short reel", "Voice-over"].map((c, i) => (
          <p key={c} className={`rounded-lg border px-3 py-3 text-center text-[0.875rem] ${i === 0 ? "border-accent/50 bg-accent/10" : "border-line bg-fg/[0.03] text-soft"}`}>
            {c}
          </p>
        ))}
      </div>
      <p className="mt-3 rounded-lg border border-line bg-raised p-3 text-[0.875rem] leading-snug text-soft">A bright photo of our new summer collection on a table, with space for text.</p>
      <div className="mt-3 flex items-center justify-between gap-2">
        <span className="rounded-lg bg-accent px-3 py-2 text-[0.875rem] font-semibold text-on-accent">Make it</span>
        <span className="text-[0.875rem] text-soft">This will use 4 credits. You have 100.</span>
      </div>
    </div>
  );
}

const panels: Record<ViewId, () => ReactNode> = { today: Today, inbox: Inbox, posts: Posts, bookings: Bookings, deals: Deals, ads: Ads, studio: Studio };

/** The panel on its own, for the feature section. */
export function Panel({ view }: { view: ViewId }) {
  const Body = panels[view];
  return (
    <div key={view} className="panel-in">
      <Body />
    </div>
  );
}
