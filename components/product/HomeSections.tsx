"use client";

import { waitlistCta } from "@/data/site";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { homeFaqs, pricing, trialLine } from "@/data/product";
import { Reveal } from "../Reveal";
import { ArrowRight, Check, Container } from "../ui";
import { Panel } from "./AppWindow";
import { preload } from "react-dom";
import { HeroScene, HERO_SIZES } from "./HeroScene";
import { ProductIcon } from "./icons";
import { PricingMini } from "./HomeV3";
import { ProductFaq } from "./ProductFaq";
import { AudienceArt, AudiencePhoto, audiencePhotos, type AudienceKind } from "./AudienceArt";
import { AdsScene, BookingsScene, DealsScene, InboxScene, PlayWhenVisible, PostsScene, StudioScene, WebsiteScene } from "./Scenes";
import { WaitlistForm } from "./WaitlistForm";

/* ---------- Hero: short headline, one line, two buttons, the product ---------- */

export function ProductHero() {
  preload("/photos/dress-640.avif", { as: "image", type: "image/avif", fetchPriority: "high", imageSrcSet: "/photos/dress-320.avif 320w, /photos/dress-640.avif 640w", imageSizes: HERO_SIZES });
  return (
    <section className="pl-hero !pt-[6.25rem] md:!pt-[6.75rem]">
      <div aria-hidden="true" className="pl-grid-lines pointer-events-none absolute inset-x-0 top-0 -z-10 h-[30rem]" />
      <Container>
        <div className="mx-auto max-w-5xl text-center">
          <p className="kicker mb-4">An online app for your business</p>
          <h1 className="display mx-auto max-w-4xl text-[clamp(2.1rem,5.2vw,4.2rem)] leading-[1.04]">
            One app to <em>find, answer</em> and keep your customers.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-balance text-lg leading-snug text-soft md:text-[1.2rem]">
            Connect your website, press one button, and we set it up for you. No expert needed.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a href={waitlistCta.href} className="btn btn-primary">
              {waitlistCta.label}
              <ArrowRight />
            </a>
            <a href="#how" className="btn btn-ghost">
              See how set-up works
            </a>
          </div>
        </div>
      </Container>
      <Container className="mt-9 md:mt-11">
        <HeroScene />
        <p className="mx-auto mt-3 max-w-2xl pb-2 text-center text-xs text-faint">
          A picture of Autobytee with a made-up shop, not real customers. Posting for you and WhatsApp are coming soon. <span className="whitespace-nowrap">{trialLine[0].toUpperCase() + trialLine.slice(1, trialLine.indexOf("day") + 3)}</span>{trialLine.slice(trialLine.indexOf("day") + 3)}.
        </p>
      </Container>
    </section>
  );
}

/* ---------- What is it? ---------- */

const examples = [
  { happens: "A customer asks the price on your website.", does: "You reply from your inbox.", v: "inbox" },
  { happens: "Someone wants an appointment.", does: "They pick a time and it lands in your calendar.", v: "calendar" },
  { happens: "You have a new offer.", does: "You email it to your customers.", v: "mail" },
] as const;

function ExampleArt({ v }: { v: (typeof examples)[number]["v"] }) {
  return (
    <div aria-hidden="true" className="flex h-32 flex-col justify-center gap-2 rounded-2xl bg-gradient-to-br from-[#fff1e0] to-[#ffd9bd] p-4 text-[0.8rem]">
      {v === "inbox" && (
        <>
          <span className="max-w-[80%] self-start rounded-2xl rounded-bl-md bg-white px-3 py-1.5 shadow-sm">How much is the blue dress?</span>
          <span className="max-w-[80%] self-end rounded-2xl rounded-br-md bg-accent px-3 py-1.5 text-on-accent shadow-sm">It is $42. Want it sent?</span>
        </>
      )}
      {v === "calendar" && (
        <>
          <div className="flex gap-1.5">
            {["Thu 11:00", "Fri 3:00", "Sat 10:00"].map((t, i) => (
              <span key={t} className={`rounded-lg px-2 py-1.5 font-medium ${i === 1 ? "bg-accent text-on-accent" : "bg-white/90"}`}>{t}</span>
            ))}
          </div>
          <span className="rounded-lg bg-white px-3 py-1.5 shadow-sm">Fri 3:00 pm · Haircut · booked</span>
        </>
      )}
      {v === "mail" && (
        <>
          <span className="rounded-lg bg-white px-3 py-2 shadow-sm"><b className="font-display">Eid offer</b><br />A gift with every order this week.</span>
          <span className="self-end rounded-full bg-white/90 px-3 py-1 font-medium">Send to my customers</span>
        </>
      )}
    </div>
  );
}

export function WhatIs() {
  return (
    <section id="what" className="py-16 md:py-24">
      <Container>
        <Reveal>
          <h2 className="display mx-auto max-w-3xl text-center text-[clamp(2rem,4.6vw,3.6rem)]">What is Autobytee?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-balance text-center text-lg text-soft md:text-xl">
            Autobytee is an online app. You log in from your phone or computer and look after your customers there.
          </p>
        </Reveal>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {examples.map((e) => (
            <Reveal as="li" key={e.v}>
              <div className="card flex h-full flex-col gap-4 p-5">
                <ExampleArt v={e.v} />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-faint">This happens</p>
                  <p className="mt-1 font-display text-lg font-bold leading-snug">{e.happens}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-accent">You do this in Autobytee</p>
                  <p className="mt-1 text-soft">{e.does}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ---------- Who it is for ---------- */

const who: { name: string; kind: AudienceKind; g: string }[] = [
  { name: "Shops", kind: "shops", g: "from-[#ffe2c4] to-[#ffb88f]" },
  { name: "Salons", kind: "salons", g: "from-[#ffd9d0] to-[#ff9f86]" },
  { name: "Clinics", kind: "clinics", g: "from-[#fff0d2] to-[#ffc98a]" },
  { name: "Restaurants", kind: "restaurants", g: "from-[#ffd8b8] to-[#ff9c66]" },
  { name: "Clothing brands", kind: "clothing", g: "from-[#ffe6d6] to-[#ffa98c]" },
  { name: "Agencies", kind: "agencies", g: "from-[#ffeed9] to-[#ffb27a]" },
];

export function Audiences() {
  // The photos are small. Once the page is idle, fetch them all so they are ready before the visitor scrolls here.
  useEffect(() => {
    const go = () => document.querySelectorAll<HTMLImageElement>("img[data-early]").forEach((img) => (img.loading = "eager"));
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(go, { timeout: 3000 });
    else setTimeout(go, 2000);
  }, []);
  return (
    <section id="who" className="py-20 md:py-28">
      <Container>
        <Reveal>
          <h2 className="display mx-auto max-w-3xl text-center text-[clamp(2rem,4.6vw,3.6rem)]">
            Made for any business that <span className="soft">talks to customers.</span>
          </h2>
        </Reveal>
        <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {who.map((item) => (
            <Reveal as="li" key={item.name}>
              <div className={`group relative flex aspect-[4/5] flex-col overflow-hidden rounded-3xl bg-gradient-to-br ${item.g}`}>
                {audiencePhotos[item.kind] ? (
                  <>
                    <AudiencePhoto kind={item.kind} />
                    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/45 to-transparent" />
                    <div className="flex-1" />
                  </>
                ) : (
                  <div className="flex flex-1 items-center justify-center px-3 pt-4">
                    <AudienceArt kind={item.kind} className="h-full max-h-[11rem] w-full transition-transform duration-700 group-hover:scale-105" />
                  </div>
                )}
                <span className="relative m-2.5 mt-1 self-start whitespace-nowrap rounded-full bg-white/90 px-3 py-1.5 font-display text-[0.86rem] sm:m-3 sm:px-3.5 sm:text-[0.98rem] font-bold leading-none tracking-[-0.02em] text-fg shadow-sm">{item.name}</span>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ---------- Bento: each tile is a small moving scene ---------- */

const Soon = ({ dark = false }: { dark?: boolean }) => (
  <span className={`whitespace-nowrap rounded-full border px-2.5 py-1 text-[0.68rem] font-medium ${dark ? "border-white/25 text-white/75" : "border-line-mid bg-white/70 text-soft"}`}>Coming soon</span>
);

function Tile({
  title,
  className = "",
  tone,
  soon,
  note,
  children,
}: {
  title: string;
  className?: string;
  tone?: "warm" | "peach" | "ink";
  soon?: boolean;
  note?: string;
  children: React.ReactNode;
}) {
  return (
    <article className={`pl-tile flex flex-col p-6 md:p-7 ${className}`} data-tone={tone}>
      <div className="flex items-start justify-between gap-3">
        <h3 className="display min-w-0 text-[1.35rem] leading-tight md:text-[1.6rem]">{title}</h3>
        {soon && <Soon dark={tone === "ink"} />}
      </div>
      {note && <p className="pl-sub mt-1.5 text-sm text-faint">{note}</p>}
      <div className="mt-6 flex flex-1 flex-col [&>*]:flex-1">{children}</div>
    </article>
  );
}

export function Bento() {
  return (
    <section id="features" className="bg-surface py-20 md:py-28">
      <Container>
        <Reveal>
          <h2 className="display max-w-3xl text-[clamp(2rem,4.6vw,3.6rem)]">
            Posts, messages, bookings and offers. <span className="soft">All in one app.</span>
          </h2>
        </Reveal>
        <PlayWhenVisible className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Tile title="Plan posts in minutes" className="lg:col-span-2" tone="warm" soon note="Planning works today. Posting for you is next.">
            <PostsScene />
          </Tile>
          <Tile title="Every message, one inbox" className="lg:col-span-2">
            <InboxScene />
          </Tile>
          <Tile title="Customers book themselves">
            <BookingsScene />
          </Tile>
          <Tile title="Run ads without an expert" className="lg:col-span-2" tone="peach" soon note="Set a daily limit. You always see the most it can cost.">
            <AdsScene />
          </Tile>
          <Tile title="Your website, checked">
            <WebsiteScene />
          </Tile>
          <Tile title="From idea to picture" tone="ink" soon>
            <StudioScene />
          </Tile>
          <Tile title="Every enquiry on one board" className="md:col-span-2 lg:col-span-3">
            <DealsScene />
          </Tile>
        </PlayWhenVisible>
        <p className="mt-6 text-sm text-faint">WhatsApp joins the inbox soon, once Meta approves our app. Reviews and a weekly summary are included.</p>
      </Container>
    </section>
  );
}

/* ---------- Set it up for me: three steps, each with its own picture ---------- */

const setupSteps = [
  { title: "Tell us your business and website", body: "Your name, your website and what you sell. It takes a minute." },
  { title: "Sign in yourself", body: "You sign in to Google, and to Facebook when it opens. We never see your password." },
  { title: "We connect what we can", body: "Press “Set it up for me”. We check your website, connect what we can and show what is left." },
];

function SetupVisual({ step }: { step: number }) {
  if (step === 0)
    return (
      <div key="s0" className="panel-in space-y-4">
        <p className="font-display text-xl font-bold tracking-[-0.03em]">About your business</p>
        {[
          ["Business name", "Sunrise Boutique"],
          ["Website", "sunriseboutique.example"],
        ].map(([l, v]) => (
          <div key={l}>
            <p className="text-xs font-semibold text-faint">{l}</p>
            <p className="mt-1 rounded-xl border border-line-mid bg-white px-4 py-3 text-[0.95rem]">{v}</p>
          </div>
        ))}
        <p className="text-xs font-semibold text-faint">What kind of business?</p>
        <div className="flex flex-wrap gap-2">
          {["Clothing brand", "Shop", "Salon"].map((c, i) => (
            <span key={c} className={`rounded-full border px-3 py-1.5 text-xs font-medium ${i === 0 ? "border-accent bg-accent/15 text-coral" : "border-line-mid text-soft"}`}>
              {c}
            </span>
          ))}
        </div>
        <p className="mt-2 inline-flex rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-on-accent">Continue</p>
      </div>
    );
  if (step === 1)
    return (
      <div key="s1" className="panel-in pl-anim space-y-3">
        <div className="flex items-center justify-between">
          <p className="font-display text-xl font-bold tracking-[-0.03em]">Setting things up</p>
          <span className="rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-on-accent">Set it up for me</span>
        </div>
        {[
          ["Website found", true],
          ["Contact details read", true],
          ["Chat button added", true],
          ["Facebook and Instagram: you press connect", false],
        ].map(([t, ok], i) => (
          <div key={String(t)} className="flex items-center gap-3 rounded-xl border border-line-mid bg-white px-4 py-3 text-[0.9rem]" style={{ animation: `pl-pop-keep 0.6s var(--ease) ${0.3 + i * 0.5}s both` }}>
            <span className={`grid h-6 w-6 flex-none place-items-center rounded-full text-xs font-bold ${ok ? "bg-mint/15 text-mint" : "bg-accent/20 text-coral"}`}>{ok ? "✓" : "!"}</span>
            {t as string}
          </div>
        ))}
      </div>
    );
  return (
    <div key="s2" className="panel-in">
      <Panel view="today" />
    </div>
  );
}

export function SetupScene() {
  const [step, setStep] = useState(0);
  const [touched, setTouched] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!visible || touched || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setStep((s) => (s + 1) % 3), 4500);
    return () => window.clearInterval(t);
  }, [visible, touched]);

  return (
    <section id="how" className="pl-final py-12 md:py-28">
      <Container>
        <Reveal>
          <h2 className="display max-w-3xl text-[clamp(2rem,4.6vw,3.6rem)]">
            Press “Set it up for me”. <span className="soft">No expert needed.</span>
          </h2>
        </Reveal>
        <div ref={ref} className="mt-12 grid items-stretch gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <ol className="flex flex-col gap-3">
            {setupSteps.map((s, i) => (
              <li key={s.title}>
                <button
                  type="button"
                  aria-current={step === i ? "step" : undefined}
                  onClick={() => {
                    setTouched(true);
                    setStep(i);
                  }}
                  className={`w-full rounded-2xl border p-5 text-left transition-all duration-500 md:p-6 ${
                    step === i ? "border-white bg-white shadow-[0_24px_50px_-30px_rgba(150,50,10,0.55)]" : "border-white/50 bg-white/40 hover:bg-white/70"
                  }`}
                >
                  <span className="flex items-center gap-4">
                    <span className={`grid h-9 w-9 flex-none place-items-center rounded-xl font-mono text-sm transition-colors ${step === i ? "bg-accent text-on-accent" : "border border-line-mid text-faint"}`}>{i + 1}</span>
                    <span className="font-display text-[1.25rem] font-bold tracking-[-0.03em] md:text-[1.4rem]">{s.title}</span>
                  </span>
                  <span className={`grid transition-all duration-500 ${step === i ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                    <span className="overflow-hidden pl-[3.25rem] text-soft">{s.body}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <div className="pl-window min-h-[19rem] p-5 text-left sm:min-h-[24rem] sm:p-8" aria-live="off">
            <SetupVisual step={step} />
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ---------- Before and after: five apps become one ---------- */

const apps: { n: string; icon: Parameters<typeof ProductIcon>[0]["name"]; c: string; badge: number; r: string }[] = [
  { n: "Website", icon: "globe", c: "#3b82c4", badge: 3, r: "-3deg" },
  { n: "Social", icon: "posts", c: "#c2428c", badge: 12, r: "2deg" },
  { n: "Chat", icon: "whatsapp", c: "#1f9d62", badge: 7, r: "-2deg" },
  { n: "Email", icon: "mail", c: "#e08a1e", badge: 24, r: "3deg" },
  { n: "Ads", icon: "ads", c: "#6b5bd2", badge: 2, r: "-4deg" },
  { n: "Bookings", icon: "calendar", c: "#0f8f95", badge: 5, r: "2deg" },
];

export function BeforeAfter() {
  return (
    <section className="hidden bg-surface py-14 md:block md:py-32">
      <Container>
        <Reveal>
          <h2 className="display mx-auto max-w-4xl text-center text-[clamp(2.4rem,6vw,4.8rem)] leading-[1.02]">
            Stop switching between six apps. <span className="soft">Use one login.</span>
          </h2>
        </Reveal>
        <div className="mt-8 grid grid-cols-1 items-stretch gap-4 md:mt-14 lg:grid-cols-[0.85fr_auto_1.15fr] [&>*]:min-w-0">
          <div className="flex flex-col">
            <p className="mb-3 text-sm font-semibold text-faint">Before</p>
            <div className="grid flex-1 grid-cols-2 content-center gap-4 rounded-[1.6rem] border border-line-mid bg-white/60 p-6 sm:grid-cols-3 lg:grid-cols-2" aria-label="Before: separate apps, each with its own messages">
              {apps.map((a, i) => (
                <div key={a.n} className="relative rounded-2xl border border-line-mid bg-white p-4 shadow-sm" style={{ rotate: a.r, animation: `pl-float ${5 + (i % 3)}s ease-in-out ${i * -1.1}s infinite` }}>
                  <span className="grid h-10 w-10 place-items-center rounded-xl text-white" style={{ background: a.c }}>
                    <ProductIcon name={a.icon} className="h-5 w-5" />
                  </span>
                  <span className="mt-3 block font-display text-[1.05rem] font-bold tracking-[-0.02em] text-fg">{a.n}</span>
                  <span className="block text-xs text-faint">Log in</span>
                  <span className="absolute -right-2 -top-2 grid h-6 min-w-6 place-items-center rounded-full bg-[#d6322f] px-1.5 text-[0.7rem] font-bold text-white">{a.badge}</span>
                </div>
              ))}
            </div>
          </div>
          <span aria-hidden="true" className="mx-auto grid h-14 w-14 place-items-center self-center rounded-full bg-accent text-on-accent max-lg:rotate-90">
            <ArrowRight className="h-6 w-6" />
          </span>
          <div className="flex flex-col">
            <p className="mb-3 text-sm font-semibold text-coral">With Autobytee</p>
            <p className="rounded-2xl bg-[var(--ember-tint)] p-5 font-display text-lg font-bold sm:hidden">One login. One list for today.</p>
            <div className="pl-backdrop hidden flex-1 p-4 sm:block sm:p-8">
              <div className="pl-window p-5 text-left sm:p-7">
                <p className="mb-4 flex items-center gap-2 font-display text-lg font-bold tracking-[-0.03em]">
                  <span className="grid h-5 w-5 grid-cols-2 gap-[2px]">
                    <i className="rounded-[3px] bg-fg" />
                    <i className="rounded-[3px] bg-accent" />
                    <i className="rounded-[3px] bg-fg/30" />
                    <i className="rounded-[3px] bg-coral/80" />
                  </span>
                  autobytee
                </p>
                <Panel view="today" />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ---------- Pricing, questions and the closing section ---------- */

export function PricingTeaser() {
  return (
    <section id="pricing" className="py-12 md:py-28">
      <Container>
        <Reveal>
          <h2 className="display mx-auto max-w-3xl text-center text-[clamp(2rem,4.6vw,3.6rem)]">
            Plans from ${pricing.plans[0].price} a month. <span className="soft">{pricing.trialDays} days free first.</span>
          </h2>
        </Reveal>
        <div className="mt-12">
          <Reveal>
            <PricingMini />
          </Reveal>
        </div>
        <p className="mt-8 text-center">
          <Link href="/pricing" className="link-line">
            See every limit and the full table
            <ArrowRight />
          </Link>
        </p>
      </Container>
    </section>
  );
}

export function HomeFaq() {
  const pick = homeFaqs;
  return (
    <ProductFaq
      kicker="Questions"
      tone="surface"
      title={
        <>
          Questions people ask <span className="soft">before they join.</span>
        </>
      }
      intro="Not answered here? Write to us and a real person will reply."
      items={pick}
    />
  );
}

export function FinalCta() {
  return (
    <section id="start" className="pl-final relative isolate overflow-clip py-20 md:py-32">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="display text-[clamp(2.4rem,6.4vw,4.8rem)] leading-[1.02]">
            Get your place <em>in line.</em>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-balance text-lg text-fg/80 md:text-xl">
            {pricing.trialDays} days free when your place opens. No card needed.
          </p>
          <div className="mx-auto mt-9 max-w-xl">
            <WaitlistForm id="waitlist" quick />
            <p className="mt-4 text-sm text-fg/70">
              We only use your details to tell you when your place opens. Read our{" "}
              <Link href="/privacy" className="underline underline-offset-2 hover:text-fg">
                Privacy Policy
              </Link>
              ,{" "}
              <Link href="/terms" className="underline underline-offset-2 hover:text-fg">
                Terms
              </Link>{" "}
              and{" "}
              <Link href="/refund" className="underline underline-offset-2 hover:text-fg">
                Refund Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
