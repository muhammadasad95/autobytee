"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ProductIcon } from "./icons";
import { Pic } from "./Pic";
import { between, typed, useClock } from "./useClock";

/**
 * The hero picture: the Autobytee app in a large window, with a phone beside
 * it, playing a 12-second story on a loop:
 *   1. the owner types a post, pictures and a caption appear, it is scheduled;
 *   2. a customer message arrives, the owner replies;
 *   3. a booking lands on the calendar.
 * It is drawn in HTML and SVG, so it is sharp at any size. The shop, names and
 * words are made up, and the picture is hidden from screen readers.
 *
 * Scenes sit on top of each other and cross-fade, so the window is never
 * empty: while one fades out the next is already fading in.
 */

export const HERO_SIZES = "(min-width: 1024px) 400px, 260px";
const DESIGN_W = 1130; // size the window + phone are drawn at on a laptop screen
const DESIGN_H = 640;
const P = 12000;
const F = 350; // wipe, ms
const STILL = 3000; // frame shown when nothing moves: the answered message
const scenes = {
  inbox: { s: 0, d: 3600 },
  bookings: { s: 3600, d: 3600 },
  posts: { s: 7200, d: 4800 },
};
type SceneId = keyof typeof scenes;

/** Local time and opacity of a scene at global time t. */
function at(t: number, id: SceneId) {
  const { s, d } = scenes[id];
  const lt = ((((t - s + F) % P) + P) % P) - F;
  // The scene that arrives is opaque and wipes in over the old one, so two screens are never readable together.
  const wipe = lt < 0 ? Math.max(0, (lt + F) / F) : 1;
  const op = lt < 0 ? (wipe > 0 ? 1 : 0) : lt <= d + F ? 1 : 0;
  return { lt, op, wipe, z: lt < 0 ? 20 : 10 };
}

const hues = ["#ff9b7a", "#7bb7a6", "#e9b866", "#9db4e8", "#d99ad0", "#8fc7e0", "#c8a27c"];
const Avatar = ({ name, i = 0, size = 32 }: { name: string; i?: number; size?: number }) => (
  <span className="grid flex-none place-items-center rounded-full font-semibold text-[#17120e]" style={{ width: size, height: size, background: hues[i % hues.length], fontSize: size * 0.4 }}>
    {name[0]}
  </span>
);

const Layer = ({ sc, children, className = "" }: { sc: { op: number; z: number; wipe: number }; children: ReactNode; className?: string }) => (
  <div
    className={`absolute inset-0 bg-white ${className}`}
    style={{ zIndex: sc.z, visibility: sc.op > 0 ? "visible" : "hidden", clipPath: sc.wipe < 1 ? `inset(0 ${(1 - sc.wipe) * 100}% 0 0)` : undefined }}
  >
    {children}
  </div>
);

const Soon = () => <span className="rounded-full border border-line-mid bg-fg/5 px-2 py-0.5 text-[0.62rem] font-medium text-soft">Coming soon</span>;

const Bubble = ({ show, me, children }: { show: boolean; me?: boolean; children: ReactNode }) =>
  show ? (
    <div className={`pl-in max-w-[84%] rounded-2xl px-3 py-2 text-[0.8rem] leading-snug ${me ? "self-end rounded-br-md bg-accent text-on-accent" : "self-start rounded-bl-md bg-raised text-fg"}`}>{children}</div>
  ) : null;

/* ---------- The three scenes, large (laptop window) ---------- */

const POST = "New summer collection is here";
const CAPTION = "Light linen, fresh colours. Message us to hold your size.";

function PostsLarge({ lt }: { lt: number }) {
  const title = typed(POST, lt, -400, 600);
  const typing = lt >= -400 && lt < 700;
  const scheduled = lt >= 1700;
  const pressed = lt >= 1450 && lt < 1700;
  const pics = [-250, -100, 50];
  return (
    <div className="grid h-full grid-cols-[1.15fr_0.85fr] gap-5 p-6 pr-16 text-left">
      <div className="flex min-w-0 flex-col gap-3">
        <div className="flex items-center gap-2">
          <p className="font-display text-[1.25rem] font-bold tracking-[-0.03em] text-fg">New post</p>
          <Soon />
        </div>
        <div className="rounded-xl border border-line-mid bg-white p-3">
          <p className="text-[0.65rem] font-semibold uppercase tracking-wide text-faint">What is it about?</p>
          <p className="mt-1 min-h-[1.6rem] text-[1rem] font-medium text-fg">
            {title}
            {typing && <span className="pl-caret" />}
          </p>
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          {pics.map((at, i) => (
            <div key={i} className="aspect-[4/3] overflow-hidden rounded-xl border border-dashed border-line-mid bg-gradient-to-br from-[#fbf3e8] to-[#f1e4d3] transition-all duration-300" style={{ opacity: lt >= at ? 1 : 0.7, transform: lt >= at ? "none" : "scale(0.96)" }}>
              {lt >= at && <Pic kind={i as 0 | 1 | 2} priority={i === 0} sizes={HERO_SIZES} className="h-full w-full" />}
            </div>
          ))}
        </div>
        <div className={`rounded-xl border border-line-mid bg-white p-3 transition-opacity duration-300 ${lt >= -100 ? "opacity-100" : "opacity-40"}`}>
          <p className="text-[0.65rem] font-semibold uppercase tracking-wide text-faint">Caption</p>
          <p className="mt-1 text-[0.85rem] leading-snug text-soft">{lt >= -100 ? CAPTION : "Your caption appears here"}</p>
        </div>
        <div className="mt-auto flex flex-wrap items-center gap-2">
          {["Facebook", "Instagram"].map((c) => (
            <span key={c} className={`rounded-full border px-2.5 py-1 text-[0.7rem] font-medium transition-colors ${lt >= 1100 ? "border-accent/40 bg-accent/10 text-coral" : "border-line-mid text-soft"}`}>
              {c}
            </span>
          ))}
          <span className="rounded-full border border-line-mid px-2.5 py-1 text-[0.7rem] text-soft">Friday, 6:00 pm</span>
          <span className={`ml-auto inline-flex rounded-lg px-4 py-2 text-[0.8rem] font-semibold transition-all duration-200 ${scheduled ? "bg-mint/15 text-mint" : "bg-accent text-on-accent"} ${pressed ? "scale-95" : ""}`}>
            {scheduled ? "✓ Scheduled" : "Schedule"}
          </span>
        </div>
      </div>
      <div className="flex min-w-0 flex-col gap-3">
        <p className="text-[0.7rem] font-semibold uppercase tracking-wide text-faint">How it will look</p>
        <div className="overflow-hidden rounded-xl border border-line-mid bg-white shadow-sm">
          <div className="flex items-center gap-2 px-3 py-2.5">
            <Avatar name="Sunrise" i={0} size={26} />
            <span className="whitespace-nowrap text-[0.78rem] font-semibold text-fg">Sunrise Boutique</span>
            <span className="ml-auto whitespace-nowrap text-[0.65rem] text-faint">{scheduled ? "Friday 6 pm" : "Draft"}</span>
          </div>
          <div className="aspect-[5/4] bg-gradient-to-br from-[#fbf3e8] to-[#f1e4d3]">{lt >= -250 && <Pic kind={0} priority sizes={HERO_SIZES} className="h-full w-full" />}</div>
          <p className="px-3 py-2.5 text-[0.76rem] leading-snug text-soft">
            <strong className="text-fg">{title || "…"}</strong> {lt >= -100 ? CAPTION : ""}
          </p>
        </div>
        <p className="text-[0.7rem] font-semibold uppercase tracking-wide text-faint">Next up</p>
        <ul className="space-y-1.5">
          {[
            ["Eid offer", "Sat, 10 am", 1],
            ["Back in stock", "Mon, 6 pm", 2],
          ].map(([n, w, k]) => (
            <li key={n as string} className="flex items-center gap-2.5 rounded-lg border border-line bg-white px-2.5 py-1.5">
              <span className="h-8 w-8 flex-none overflow-hidden rounded-md">
                <Pic kind={k as 1 | 2} className="h-full w-full" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[0.76rem] font-semibold text-fg">{n}</span>
                <span className="block text-[0.68rem] text-faint">{w}</span>
              </span>
              <span className="text-[0.65rem] text-mint">Scheduled</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const threadList = [
  ["Amna K.", "Is the blue set in size M?", "9:41", true],
  ["Bilal R.", "Thanks, I will collect today", "9:20", false],
  ["Sana M.", "Booked for Thursday 2 pm", "8:55", false],
  ["Hira A.", "Can you send the price list?", "Yesterday", true],
  ["Omar F.", "Order 1042 has arrived", "Yesterday", false],
  ["Zara Q.", "Do you ship to Karachi?", "Mon", false],
  ["Daniyal S.", "Wedding collection, please", "Mon", false],
] as const;

function InboxLarge({ lt }: { lt: number }) {
  const reply = "Yes, size M is in stock. I can have it ready by Thursday.";
  const typedReply = typed(reply, lt, 1500, 2700);
  const sent = lt >= 2900;
  return (
    <div className="grid h-full grid-cols-[13.5rem_1fr] text-left">
      <div className="flex min-h-0 flex-col border-r border-line">
        <div className="flex items-center justify-between px-4 pb-2 pt-5">
          <p className="font-display text-[1.25rem] font-bold tracking-[-0.03em] text-fg">Inbox</p>
          <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[0.65rem] font-semibold text-coral">2 new</span>
        </div>
        <ul className="flex-1 divide-y divide-line overflow-hidden">
          {threadList.map(([n, m, tm, unread], i) => (
            <li key={n} className={`flex items-center gap-2.5 px-3 py-2.5 ${i === 0 ? "bg-accent/10" : ""}`}>
              <Avatar name={n} i={i} size={30} />
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline justify-between gap-1">
                  <span className="truncate text-[0.78rem] font-semibold text-fg">{n}</span>
                  <span className="text-[0.62rem] text-faint">{tm}</span>
                </span>
                <span className="block truncate text-[0.72rem] text-soft">{m}</span>
              </span>
              {(unread && (i > 0 || lt >= -300)) && !(i === 0 && sent) && <span className="h-2 w-2 flex-none rounded-full bg-accent" />}
            </li>
          ))}
        </ul>
      </div>
      <div className="flex min-h-0 flex-col pr-14">
        <div className="flex items-center gap-3 border-b border-line px-5 py-4">
          <Avatar name="Amna" i={0} size={36} />
          <span>
            <span className="block text-[0.95rem] font-semibold text-fg">Amna K.</span>
            <span className="block text-[0.72rem] text-faint">Website chat · Lahore</span>
          </span>
          <span className="ml-auto flex gap-1.5 text-[0.68rem]">
            <span className="rounded-full border border-line-mid px-2 py-1 text-soft">2 past orders</span>
            <span className="rounded-full border border-mint/30 bg-mint/10 px-2 py-1 text-mint">Repeat customer</span>
          </span>
        </div>
        <div className="flex flex-1 flex-col gap-2.5 px-5 py-4">
          <p className="self-center text-[0.65rem] text-faint">Yesterday</p>
          <Bubble show me>Hello! Welcome to Sunrise Boutique. How can I help?</Bubble>
          <Bubble show>Do you have the new linen sets yet?</Bubble>
          <Bubble show me>Yes, they arrived this morning.</Bubble>
          <p className="self-center text-[0.65rem] text-faint">Today</p>
          <Bubble show={lt >= -300}>Hi! Is the blue linen set available in size M?</Bubble>
          <Bubble show={lt >= 800}>I would need it by Friday if possible.</Bubble>
          <Bubble me show={sent}>{reply}</Bubble>
          <Bubble show={lt >= 3200}>Perfect, thank you!</Bubble>
        </div>
        <div className="mx-5 mb-5 flex min-h-[2.8rem] items-center gap-2 rounded-xl border border-line-mid bg-white px-3 text-[0.82rem] text-soft">
          <span className="min-w-0 flex-1 truncate">
            {sent ? "Write a reply" : typedReply || "Write a reply"}
            {lt >= 1500 && !sent && <span className="pl-caret" />}
          </span>
          <span className={`rounded-lg px-3 py-1.5 text-[0.75rem] font-semibold ${lt >= 2700 ? "bg-accent text-on-accent" : "bg-fg/8 text-faint"}`}>Send</span>
        </div>
      </div>
    </div>
  );
}

const days = ["Mon 23", "Tue 24", "Wed 25", "Thu 26", "Fri 27", "Sat 28"];
const hoursL = ["9", "10", "11", "12", "1", "2", "3", "4"];
const blocks: [number, number, number, string][] = [
  [0, 1, 1, "Alina · Fitting"],
  [0, 4, 1, "Order pickup"],
  [1, 0, 1, "Maha · Consult"],
  [1, 3, 2, "Team lunch"],
  [2, 2, 1, "Rida · Fitting"],
  [2, 6, 1, "Delivery run"],
  [3, 1, 1, "Noor · Pickup"],
  [4, 0, 1, "Ayesha · Fitting"],
  [4, 5, 1, "Samia · Consult"],
  [5, 2, 2, "Bridal party"],
];

function BookingsLarge({ lt }: { lt: number }) {
  const booked = lt >= 900;
  return (
    <div className="flex h-full flex-col p-6 pr-16 text-left">
      <div className="flex items-center justify-between">
        <p className="font-display text-[1.25rem] font-bold tracking-[-0.03em] text-fg">This week</p>
        <span className={`rounded-full border border-mint/30 bg-mint/10 px-3 py-1 text-[0.72rem] font-medium text-mint transition-all duration-300 ${booked ? "opacity-100" : "opacity-0"}`}>New booking from your website</span>
      </div>
      <div className="relative mt-3 grid flex-1 grid-cols-[2rem_repeat(6,1fr)] grid-rows-[1.8rem_repeat(8,1fr)] overflow-hidden rounded-xl border border-line-mid bg-white">
        <span />
        {days.map((d) => (
          <span key={d} className="border-b border-l border-line px-2 py-1.5 text-[0.68rem] font-semibold text-soft">
            {d}
          </span>
        ))}
        {hoursL.map((h, r) => (
          <span key={h} className="col-start-1 border-t border-line pr-1 pt-1 text-right text-[0.6rem] text-faint" style={{ gridRow: r + 2 }}>
            {h}
          </span>
        ))}
        {hoursL.flatMap((h, r) => days.map((d, c) => <span key={h + d} className="border-l border-t border-line" style={{ gridColumn: c + 2, gridRow: r + 2 }} />))}
        {blocks.map(([c, r, span, label]) => (
          <span key={label} className="z-10 m-[2px] truncate rounded-md border-l-[3px] border-coral/70 bg-fg/[0.06] px-1.5 py-1 text-[0.66rem] font-medium text-fg" style={{ gridColumn: c + 2, gridRow: `${r + 2} / span ${span}` }}>
            {label}
          </span>
        ))}
        <span
          className="z-20 m-[2px] truncate rounded-md bg-accent px-1.5 py-1 text-[0.68rem] font-semibold text-on-accent shadow-[0_0_0_3px_rgba(255,106,61,0.25)] transition-all duration-300"
          style={{ gridColumn: 5, gridRow: "7 / span 1", opacity: booked ? 1 : 0, transform: booked ? "none" : "scale(0.85)" }}
        >
          Sana · Fitting
        </span>
      </div>
      <p className={`mt-2 text-[0.72rem] text-mint transition-opacity duration-300 ${lt >= 2200 ? "opacity-100" : "opacity-0"}`}>✓ A reminder goes out to Sana an hour before.</p>
    </div>
  );
}

/* ---------- The same scenes on the phone ---------- */

function PostsPhone({ lt }: { lt: number }) {
  const title = typed(POST, lt, -400, 600);
  const scheduled = lt >= 1700;
  return (
    <div className="flex h-full flex-col px-3 pt-2">
      <div className="flex items-center gap-2 px-1 pb-2">
        <Avatar name="Sunrise" size={26} />
        <span className="whitespace-nowrap text-[0.72rem] font-semibold text-fg">Sunrise Boutique</span>
        <span className="ml-auto whitespace-nowrap text-[0.6rem] text-faint">{scheduled ? "Fri 6 pm" : "Draft"}</span>
      </div>
      <div className="relative aspect-square overflow-hidden rounded-xl border border-line-mid bg-raised">{lt >= -250 && <Pic kind={0} priority sizes={HERO_SIZES} className="h-full w-full" />}</div>
      <div className="mt-2 flex gap-1.5">
        {[1, 2].map((k, i) => (
          <span key={k} className="h-10 w-10 overflow-hidden rounded-lg border border-line-mid bg-raised" style={{ opacity: lt >= -250 + i * 150 ? 1 : 0.3 }}>
            {lt >= -250 + i * 150 && <Pic kind={k as 1 | 2} className="h-full w-full" />}
          </span>
        ))}
      </div>
      <p className="mt-2 px-1 text-[0.78rem] font-semibold text-fg">
        {title || "Write your post"}
        {lt >= -400 && lt < 700 && <span className="pl-caret" />}
      </p>
      <p className="mt-1 min-h-[2.2rem] px-1 text-[0.7rem] leading-snug text-soft">{lt >= -100 ? CAPTION : ""}</p>
      <div className="mt-auto pb-3">
        <p className="mb-2 flex gap-1.5 px-1 text-[0.62rem] text-coral">{lt >= 1100 && <><span>Facebook</span><span>Instagram</span></>}</p>
        <p className={`rounded-xl px-3 py-2.5 text-center text-[0.78rem] font-semibold transition-all ${scheduled ? "bg-mint/15 text-mint" : "bg-accent text-on-accent"}`}>{scheduled ? "✓ Scheduled for Friday" : "Schedule"}</p>
      </div>
    </div>
  );
}

function InboxPhone({ lt }: { lt: number }) {
  const reply = "Yes, size M is in stock. I can have it ready by Thursday.";
  const sent = lt >= 2900;
  return (
    <div className="flex h-full flex-col px-3 pt-2">
      <div className="flex items-center gap-2 border-b border-line px-1 pb-2">
        <Avatar name="Amna" size={28} />
        <span>
          <span className="block text-[0.78rem] font-semibold text-fg">Amna K.</span>
          <span className="block text-[0.62rem] text-faint">Website chat</span>
        </span>
      </div>
      <div className="flex min-h-0 flex-1 flex-col justify-end gap-2 overflow-hidden py-3">
        <Bubble show me>Hello! Welcome to Sunrise Boutique.</Bubble>
        <Bubble show>Do you have the new linen sets yet?</Bubble>
        <Bubble show me>Yes, they arrived this morning.</Bubble>
        <Bubble show={lt >= -300}>Hi! Is the blue linen set available in size M?</Bubble>
        <Bubble show={lt >= 800}>I would need it by Friday.</Bubble>
        <Bubble me show={sent}>{reply}</Bubble>
        <Bubble show={lt >= 3200}>Perfect, thank you!</Bubble>
      </div>
      <div className="mb-3 flex min-h-[2.4rem] items-center rounded-full border border-line-mid px-3 text-[0.72rem] text-soft">
        <span className="truncate">{sent ? "Write a reply" : typed(reply, lt, 1500, 2700) || "Write a reply"}</span>
      </div>
    </div>
  );
}

function BookingsPhone({ lt }: { lt: number }) {
  const booked = lt >= 900;
  const rows: [string, string][] = [["9:00", "Ayesha · Fitting"], ["10:00", ""], ["11:30", "Maha · Consult"], ["1:00", "Team lunch"], ["2:00", "Sana · Fitting"], ["4:00", "Delivery run"]];
  return (
    <div className="flex h-full flex-col px-3 pt-2">
      <p className="px-1 pb-2 text-[0.82rem] font-semibold text-fg">Thursday 26</p>
      <ul className="space-y-1.5">
        {rows.map(([tm, label]) => {
          const isNew = tm === "2:00";
          return (
            <li key={tm} className="flex min-h-[2.3rem] items-center gap-2 rounded-lg border border-line-mid px-2.5 py-1.5">
              <span className="w-9 font-mono text-[0.64rem] text-faint">{tm}</span>
              {isNew ? (
                <span className="flex-1 rounded-md bg-accent px-2 py-1 text-[0.7rem] font-semibold text-on-accent transition-opacity" style={{ opacity: booked ? 1 : 0 }}>
                  {label}
                </span>
              ) : (
                label && <span className="flex-1 truncate rounded-md bg-fg/[0.06] px-2 py-1 text-[0.7rem] text-fg">{label}</span>
              )}
            </li>
          );
        })}
      </ul>
      <p className={`mt-3 rounded-xl border border-mint/30 bg-mint/10 px-3 py-2 text-[0.7rem] text-mint transition-opacity ${lt >= 1200 ? "opacity-100" : "opacity-0"}`}>New booking from your website. A reminder goes out an hour before.</p>
    </div>
  );
}

const tabs: { id: SceneId; label: string; icon: "posts" | "inbox" | "calendar"; soon?: boolean }[] = [
  { id: "posts", label: "Posts", icon: "posts", soon: true },
  { id: "inbox", label: "Inbox", icon: "inbox" },
  { id: "bookings", label: "Bookings", icon: "calendar" },
];

export function HeroScene() {
  const { ref, t } = useClock(P, STILL);
  const stageRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const fit = () => setScale(Math.min(1, el.clientWidth / DESIGN_W));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const sc = { posts: at(t, "posts"), inbox: at(t, "inbox"), bookings: at(t, "bookings") };
  // The sidebar highlight moves at the middle of the wipe.
  const shown = (Object.keys(sc) as SceneId[]).filter((k) => sc[k].op > 0 && sc[k].wipe >= 0.5);
  const active = shown.length ? shown.reduce((a, k) => (sc[k].z > sc[a].z || (sc[k].z === sc[a].z && sc[k].lt < sc[a].lt) ? k : a)) : ("posts" as SceneId);
  void between;

  const windowEl = (
    <div className="pl-window overflow-hidden" style={{ width: DESIGN_W - 200 }}>
      <div className="flex items-center gap-2 border-b border-line bg-[#faf6f0] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff8a6b]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#ffc06b]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#9bd6a8]" />
        <span className="mx-auto rounded-md bg-white px-14 py-1 text-[0.68rem] text-faint">admin.autobytee.com</span>
      </div>
      <div className="grid h-[36rem] grid-cols-[10.5rem_1fr]">
        <div className="flex flex-col gap-1 border-r border-line bg-[#fdfaf6] p-3">
          <p className="mb-3 flex items-center gap-2 px-2 pt-1 font-display text-[1rem] font-bold tracking-[-0.03em] text-fg">
            <span className="grid h-5 w-5 grid-cols-2 gap-[2px]">
              <i className="rounded-[3px] bg-fg" />
              <i className="rounded-[3px] bg-accent" />
              <i className="rounded-[3px] bg-fg/30" />
              <i className="rounded-[3px] bg-coral/80" />
            </span>
            autobytee
          </p>
          {tabs.map((tab) => (
            <span key={tab.id} className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[0.82rem] font-medium ${active === tab.id ? "bg-accent/15 text-fg" : "text-soft"}`}>
              <ProductIcon name={tab.icon} className="h-4 w-4 text-coral" />
              {tab.label}
            </span>
          ))}
          {["Deals", "Emails", "Website"].map((n, i) => (
            <span key={n} className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[0.82rem] font-medium text-soft">
              <ProductIcon name={(["deals", "mail", "globe"] as const)[i]} className="h-4 w-4 text-coral" />
              {n}
            </span>
          ))}
          <span className="mt-auto flex items-center gap-2 rounded-lg border border-line-mid bg-white px-2.5 py-2 text-[0.7rem] text-soft">
            <Avatar name="Sunrise" size={22} />
            Sunrise Boutique
          </span>
        </div>
        <div className="relative overflow-hidden">
          <Layer sc={sc.posts}><PostsLarge lt={sc.posts.lt} /></Layer>
          <Layer sc={sc.inbox}><InboxLarge lt={sc.inbox.lt} /></Layer>
          <Layer sc={sc.bookings}><BookingsLarge lt={sc.bookings.lt} /></Layer>
        </div>
      </div>
    </div>
  );

  const phoneEl = (
    <div className="pl-phone relative z-10 w-[15rem]">
      <div className="relative h-[28rem] overflow-hidden rounded-[2rem] bg-white text-left">
        <div className="mx-auto mt-2 h-5 w-20 rounded-full bg-[#17120e]" />
        <div className="absolute inset-x-0 bottom-0 top-9">
          <Layer sc={sc.posts}><PostsPhone lt={sc.posts.lt} /></Layer>
          <Layer sc={sc.inbox}><InboxPhone lt={sc.inbox.lt} /></Layer>
          <Layer sc={sc.bookings}><BookingsPhone lt={sc.bookings.lt} /></Layer>
        </div>
      </div>
    </div>
  );

  return (
    <div ref={ref} className="pl-backdrop mx-auto max-w-[78rem] px-4 pb-10 pt-8 sm:px-8 lg:px-8 lg:pb-14 lg:pt-12 xl:px-14 xl:pb-16 xl:pt-14" aria-hidden="true">
      {/* Phones and small tablets: the phone is the scene */}
      <div className="mx-auto w-[16rem] lg:hidden">{phoneEl}</div>

      {/* 1024px and wider: the window with the phone beside it, drawn at one size and scaled to fit */}
      <div ref={stageRef} className="relative mx-auto hidden w-full overflow-hidden lg:block" style={{ maxWidth: DESIGN_W, aspectRatio: `${DESIGN_W} / ${DESIGN_H}` }}>
        <div className={`absolute left-0 top-0 origin-top-left ${scale === null ? "max-xl:invisible" : ""}`} style={{ width: DESIGN_W, height: DESIGN_H, transform: scale !== null && scale < 1 ? `scale(${scale})` : undefined }}>
          {windowEl}
          <div className="absolute bottom-0 right-0">{phoneEl}</div>
        </div>
      </div>
    </div>
  );
}
