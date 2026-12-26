"use client";

import { useId } from "react";
import { ProductIcon } from "./icons";
import { between, typed, useClock } from "./useClock";

/**
 * The hero picture: the Autobytee app on a laptop-sized window, with a phone in
 * front, playing a 12-second story on a loop:
 *   1. the owner types "New summer dresses are here", a picture and caption
 *      appear and the post is scheduled;
 *   2. a customer message arrives and gets a reply;
 *   3. a booking lands on the calendar.
 * It is drawn in HTML and SVG, so it is sharp at any size. The shop, the
 * names and the words are made up. It is hidden from screen readers; the
 * text just above it says what Autobytee does.
 */

const PERIOD = 12000;
const STILL = 4900; // the finished post, shown when nothing is animating
const POST = "New summer dresses are here";
const CAPTION = "Fresh colours for the season. Message us to hold yours.";
const ASK = "Is the blue one in size M?";
const REPLY = "Yes, size M is in stock. Shall I hold it for you?";

const tabs = [
  { id: "posts", label: "Posts", icon: "posts" as const },
  { id: "inbox", label: "Inbox", icon: "inbox" as const },
  { id: "bookings", label: "Bookings", icon: "calendar" as const },
  { id: "deals", label: "Deals", icon: "deals" as const },
  { id: "ads", label: "Ads", icon: "ads" as const },
];

/** An original picture of a summer dress, drawn in SVG. */
export function DressPicture({ className = "" }: { className?: string }) {
  // Each picture needs its own gradient ids: a copy inside a hidden element would otherwise break the others.
  const uid = useId().replace(/:/g, "");
  const bg = `dp-bg-${uid}`;
  const dress = `dp-dress-${uid}`;
  return (
    <svg viewBox="0 0 160 160" className={className} role="presentation" aria-hidden="true">
      <defs>
        <linearGradient id={bg} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffe7c9" />
          <stop offset="1" stopColor="#ffb592" />
        </linearGradient>
        <linearGradient id={dress} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff7a4d" />
          <stop offset="1" stopColor="#e5481a" />
        </linearGradient>
      </defs>
      <rect width="160" height="160" fill={`url(#${bg})`} />
      <circle cx="122" cy="38" r="20" fill="#fff4dc" opacity="0.85" />
      <path d="M62 28c4 8 12 8 18 8s14 0 18-8l8 6-6 20 8 6c-6 10-10 22-10 40l14 44H30l14-44c0-18-4-30-10-40l8-6-6-20 8-6Z" fill={`url(#${dress})`} />
      <path d="M62 28c4 8 12 8 18 8s14 0 18-8" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="2" />
      <path d="M52 112h56M48 126h64" stroke="#fff" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="80" cy="150" rx="46" ry="5" fill="#8a2f10" opacity="0.18" />
    </svg>
  );
}

const Fade = ({ show, children, className = "" }: { show: boolean; children: React.ReactNode; className?: string }) => (
  <div className={`transition-all duration-500 ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"} ${className}`}>{children}</div>
);

export function HeroScene() {
  const { ref, t } = useClock(PERIOD, STILL);
  const scene = t < 5400 ? "posts" : t < 9000 ? "inbox" : "bookings";

  const typedPost = typed(POST, t, 300, 2300);
  const typing = t >= 300 && t < 2400;
  const hasPic = t >= 2700 && t < 5400;
  const hasCaption = t >= 3500 && t < 5400;
  const chips = t >= 4000 && t < 5400;
  const pressed = t >= 4450 && t < 4700;
  const scheduled = t >= 4800 && t < 5400;

  const msgIn = t >= 5900 && t < 9000;
  const typedReply = typed(REPLY, t, 6900, 8100);
  const replySent = t >= 8300 && t < 9000;

  const booked = t >= 9600;
  const bookingPop = between(t, 9600, 9900);

  return (
    <div ref={ref} className="pl-backdrop mx-auto max-w-[72rem] px-4 pt-8 sm:px-8 sm:pt-12 md:px-14" aria-hidden="true">
      <div className="relative mx-auto max-w-[58rem] pb-0">
        {/* Laptop-sized window (hidden on a phone: there the phone below is the scene) */}
        <div className="pl-window hidden overflow-hidden sm:block">
          <div className="flex items-center gap-2 border-b border-line bg-[#faf6f0] px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff8a6b]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#ffc06b]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#9bd6a8]" />
            <span className="mx-auto rounded-md bg-white px-12 py-1 text-[0.68rem] text-faint">admin.autobytee.com</span>
          </div>
          <div className="grid h-[25.5rem] grid-cols-[10.5rem_1fr] md:h-[28rem]">
            <div className="flex flex-col gap-1 border-r border-line bg-[#fdfaf6] p-3">
              <p className="mb-2 flex items-center gap-2 px-2 font-display text-[0.95rem] font-bold tracking-[-0.03em] text-fg">
                <span className="grid h-5 w-5 grid-cols-2 gap-[2px]">
                  <i className="rounded-[3px] bg-fg" />
                  <i className="rounded-[3px] bg-accent" />
                  <i className="rounded-[3px] bg-fg/30" />
                  <i className="rounded-[3px] bg-coral/80" />
                </span>
                autobytee
              </p>
              {tabs.map((tab) => (
                <span
                  key={tab.id}
                  className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[0.8rem] font-medium transition-colors duration-500 ${
                    scene === tab.id ? "bg-accent/15 text-fg" : "text-soft"
                  }`}
                >
                  <ProductIcon name={tab.icon} className="h-4 w-4 text-coral" />
                  {tab.label}
                  {tab.id === "inbox" && msgIn && scene !== "inbox" && <span className="ml-auto h-2 w-2 rounded-full bg-accent" />}
                </span>
              ))}
            </div>

            <div className="relative overflow-hidden p-5 text-left md:p-6">
              {/* 1. Posts */}
              <Fade show={scene === "posts"} className="absolute inset-0 p-5 md:p-6">
                <p className="font-display text-[1.15rem] font-bold tracking-[-0.03em] text-fg">New post</p>
                <div className="mt-3 grid grid-cols-[1fr_9.5rem] gap-4 md:grid-cols-[1fr_11rem]">
                  <div className="space-y-3">
                    <div className="rounded-xl border border-line-mid bg-white p-3">
                      <p className="text-[0.68rem] font-semibold uppercase tracking-wide text-faint">What is it about?</p>
                      <p className="mt-1 min-h-[1.5rem] text-[0.95rem] font-medium text-fg">
                        {typedPost}
                        {typing && <span className="pl-caret" />}
                      </p>
                    </div>
                    <Fade show={hasCaption}>
                      <div className="rounded-xl border border-line-mid bg-white p-3">
                        <p className="text-[0.68rem] font-semibold uppercase tracking-wide text-faint">Caption</p>
                        <p className="mt-1 text-[0.82rem] leading-snug text-soft">{CAPTION}</p>
                      </div>
                    </Fade>
                    <Fade show={chips} className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-accent/40 bg-accent/10 px-2.5 py-1 text-[0.7rem] font-medium text-coral">Facebook</span>
                      <span className="rounded-full border border-accent/40 bg-accent/10 px-2.5 py-1 text-[0.7rem] font-medium text-coral">Instagram</span>
                      <span className="rounded-full border border-line-mid px-2.5 py-1 text-[0.7rem] text-soft">Friday, 6:00 pm</span>
                    </Fade>
                    <div className="flex items-center gap-3 pt-1">
                      <span
                        className={`inline-flex rounded-lg px-4 py-2 text-[0.8rem] font-semibold transition-all duration-200 ${
                          scheduled ? "bg-mint/15 text-mint" : "bg-accent text-on-accent"
                        } ${pressed ? "scale-95" : ""}`}
                      >
                        {scheduled ? "✓ Scheduled for Friday, 6:00 pm" : "Schedule"}
                      </span>
                    </div>
                  </div>
                  <Fade show={hasPic}>
                    <div className="overflow-hidden rounded-xl border border-line-mid bg-white">
                      <DressPicture className="aspect-square w-full" />
                    </div>
                  </Fade>
                </div>
              </Fade>

              {/* 2. Inbox */}
              <Fade show={scene === "inbox"} className="absolute inset-0 grid grid-cols-[0.85fr_1.15fr] gap-4 p-5 md:p-6">
                <div>
                  <p className="font-display text-[1.15rem] font-bold tracking-[-0.03em] text-fg">Inbox</p>
                  <ul className="mt-3 divide-y divide-line rounded-xl border border-line-mid bg-white">
                    <li className={`flex items-center gap-2.5 px-3 py-2.5 transition-all duration-500 ${msgIn ? "bg-accent/10 opacity-100" : "opacity-0"}`}>
                      <span className="h-8 w-8 flex-none rounded-full bg-gradient-to-br from-accent to-coral" />
                      <span className="min-w-0">
                        <span className="block text-[0.8rem] font-semibold text-fg">Website chat</span>
                        <span className="block truncate text-[0.74rem] text-soft">{ASK}</span>
                      </span>
                    </li>
                    {["Email reply", "Booking form"].map((n) => (
                      <li key={n} className="flex items-center gap-2.5 px-3 py-2.5">
                        <span className="h-8 w-8 flex-none rounded-full bg-fg/10" />
                        <span className="min-w-0">
                          <span className="block text-[0.8rem] font-semibold text-fg">{n}</span>
                          <span className="block text-[0.74rem] text-faint">Yesterday</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col gap-2 rounded-xl border border-line-mid bg-white p-3">
                  <Fade show={msgIn} className="max-w-[85%] self-start rounded-2xl rounded-bl-md bg-raised px-3 py-2 text-[0.82rem] text-fg">
                    {ASK}
                  </Fade>
                  <Fade show={replySent} className="max-w-[88%] self-end rounded-2xl rounded-br-md bg-accent/90 px-3 py-2 text-[0.82rem] text-on-accent">
                    {REPLY}
                  </Fade>
                  <div className="mt-auto flex min-h-[2.6rem] items-center rounded-lg border border-line-mid px-3 text-[0.8rem] text-soft">
                    {replySent ? "Sent ✓" : typedReply || "Write a reply"}
                    {t >= 6900 && !replySent && <span className="pl-caret" />}
                  </div>
                </div>
              </Fade>

              {/* 3. Bookings */}
              <Fade show={scene === "bookings"} className="absolute inset-0 p-5 md:p-6">
                <div className="flex items-center justify-between">
                  <p className="font-display text-[1.15rem] font-bold tracking-[-0.03em] text-fg">Tomorrow</p>
                  <span className={`rounded-full border border-mint/30 bg-mint/10 px-2.5 py-1 text-[0.7rem] font-medium text-mint transition-opacity ${booked ? "opacity-100" : "opacity-0"}`}>
                    New booking
                  </span>
                </div>
                <ul className="mt-3 divide-y divide-line rounded-xl border border-line-mid bg-white">
                  {["10:00", "11:30", "2:00", "4:30", "5:30"].map((slot) => (
                    <li key={slot} className="flex h-[3.15rem] items-center gap-3 px-3">
                      <span className="w-10 font-mono text-[0.72rem] text-faint">{slot}</span>
                      {slot === "11:30" && <span className="flex-1 rounded-lg bg-fg/[0.06] px-3 py-2 text-[0.78rem] text-soft">Booked</span>}
                      {slot === "4:30" && booked && (
                        <span
                          className="flex-1 rounded-lg bg-accent px-3 py-2 text-[0.78rem] font-semibold text-on-accent"
                          style={{ transform: `scale(${0.9 + bookingPop * 0.1})`, opacity: bookingPop, transformOrigin: "left" }}
                        >
                          Fitting · 4:30 pm
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </Fade>
            </div>
          </div>
        </div>

        {/* The phone: in front on a laptop, the whole scene on a phone */}
        <div className="pl-phone relative z-10 mx-auto w-[15.5rem] sm:absolute sm:-bottom-8 sm:-right-6 sm:mx-0 sm:w-[13.5rem] md:-right-14 md:w-[14.5rem]">
          <div className="relative h-[28rem] overflow-hidden rounded-[2rem] bg-[#fffcf8] text-left sm:h-[26rem]">
            <div className="mx-auto mt-2 h-5 w-20 rounded-full bg-[#17120e]" />
            <Fade show={scene === "posts"} className="absolute inset-x-0 top-9 px-3">
              <div className="flex items-center gap-2 px-1 pb-2">
                <span className="h-7 w-7 rounded-full bg-gradient-to-br from-accent to-coral" />
                <span className="text-[0.74rem] font-semibold text-fg">Your shop</span>
                <span className="ml-auto text-[0.65rem] text-faint">{scheduled ? "Scheduled" : "Draft"}</span>
              </div>
              <div className="overflow-hidden rounded-xl border border-line-mid">
                {hasPic ? <DressPicture className="aspect-square w-full" /> : <div className="grid aspect-square place-items-center bg-raised text-[0.7rem] text-faint">Picture</div>}
              </div>
              <p className="mt-2 px-1 text-[0.78rem] font-semibold text-fg">
                {typedPost || "Write your post"}
                {typing && <span className="pl-caret" />}
              </p>
              <p className="mt-1 px-1 text-[0.72rem] leading-snug text-soft">{hasCaption ? CAPTION : ""}</p>
              <p className={`mx-1 mt-3 rounded-lg px-3 py-2 text-center text-[0.74rem] font-semibold transition-all ${scheduled ? "bg-mint/15 text-mint" : "bg-accent text-on-accent"}`}>
                {scheduled ? "✓ Scheduled for Friday" : "Schedule"}
              </p>
            </Fade>

            <Fade show={scene === "inbox"} className="absolute inset-x-0 top-9 flex h-[calc(100%-2.5rem)] flex-col gap-2 px-3 pb-3">
              <p className="px-1 pb-1 text-[0.78rem] font-semibold text-fg">Website chat</p>
              <Fade show={msgIn} className="max-w-[86%] self-start rounded-2xl rounded-bl-md bg-raised px-3 py-2 text-[0.76rem] text-fg">
                {ASK}
              </Fade>
              <Fade show={replySent} className="max-w-[88%] self-end rounded-2xl rounded-br-md bg-accent/90 px-3 py-2 text-[0.76rem] text-on-accent">
                {REPLY}
              </Fade>
              <div className="mt-auto flex min-h-[2.4rem] items-center rounded-full border border-line-mid px-3 text-[0.72rem] text-soft">
                {replySent ? "Sent ✓" : typedReply || "Write a reply"}
              </div>
            </Fade>

            <Fade show={scene === "bookings"} className="absolute inset-x-0 top-9 px-3">
              <p className="px-1 pb-2 text-[0.78rem] font-semibold text-fg">Tomorrow</p>
              <div className="space-y-2">
                {["10:00", "2:00", "4:30"].map((slot) => (
                  <div key={slot} className="flex items-center gap-2 rounded-lg border border-line-mid px-3 py-2.5">
                    <span className="font-mono text-[0.68rem] text-faint">{slot}</span>
                    {slot === "4:30" && booked && <span className="ml-auto rounded-md bg-accent px-2.5 py-1 text-[0.7rem] font-semibold text-on-accent">Fitting</span>}
                  </div>
                ))}
              </div>
              <p className={`mt-4 rounded-xl border border-mint/30 bg-mint/10 px-3 py-2.5 text-[0.74rem] text-mint transition-opacity ${booked ? "opacity-100" : "opacity-0"}`}>
                New booking added. A reminder goes out an hour before.
              </p>
            </Fade>
          </div>
        </div>
      </div>
      <div className="h-8 sm:h-14" />
    </div>
  );
}
