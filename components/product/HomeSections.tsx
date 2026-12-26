"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { pricing, productFaqs, trialLine } from "@/data/product";
import { Reveal } from "../Reveal";
import { ArrowRight, Check, Container } from "../ui";
import { Panel } from "./AppWindow";
import { HeroScene } from "./HeroScene";
import { ProductIcon } from "./icons";
import { PricingCards } from "./PricingCards";
import { ProductFaq } from "./ProductFaq";
import { AudienceArt, type AudienceKind } from "./AudienceArt";
import { AdsScene, BookingsScene, DealsScene, InboxScene, PlayWhenVisible, PostsScene, StudioScene, WebsiteScene } from "./Scenes";
import { WaitlistForm } from "./WaitlistForm";

/* ---------- Hero: short headline, one line, two buttons, the product ---------- */

export function ProductHero() {
  return (
    <section className="pl-hero !pt-[6.25rem] md:!pt-[6.75rem]">
      <div aria-hidden="true" className="pl-grid-lines pointer-events-none absolute inset-x-0 top-0 -z-10 h-[30rem]" />
      <Container>
        <div className="mx-auto max-w-5xl text-center">
          <h1 className="display text-[clamp(2.4rem,5.6vw,4.4rem)] leading-[1.02]">
            Run your whole business <span className="block">from <em>one place.</em></span>
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-balance text-lg leading-snug text-soft md:text-[1.25rem] xl:whitespace-nowrap">
            Your website, posts, WhatsApp and ads together. No expert needed.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a href="#waitlist" className="btn btn-primary">
              Join the waitlist
              <ArrowRight />
            </a>
            <a href="#how" className="btn btn-ghost">
              See how it works
            </a>
          </div>
        </div>
      </Container>
      <Container className="mt-9 md:mt-11">
        <HeroScene />
        <p className="mx-auto mt-3 max-w-2xl pb-2 text-center text-xs text-faint">
          A picture of Autobytee with a made-up shop, not real customers. Posting for you and WhatsApp are coming soon. {trialLine[0].toUpperCase() + trialLine.slice(1)}.
        </p>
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
  return (
    <section id="who" className="py-20 md:py-28">
      <Container>
        <Reveal>
          <h2 className="display mx-auto max-w-3xl text-center text-[clamp(2rem,4.6vw,3.6rem)]">
            Made for people who run things. <span className="soft">Every day, with customers.</span>
          </h2>
        </Reveal>
        <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {who.map((item) => (
            <Reveal as="li" key={item.name}>
              <div className={`group relative flex aspect-[4/5] flex-col overflow-hidden rounded-3xl bg-gradient-to-br ${item.g}`}>
                <div className="flex flex-1 items-center justify-center px-3 pt-4">
                  <AudienceArt kind={item.kind} className="h-full max-h-[11rem] w-full transition-transform duration-700 group-hover:scale-105" />
                </div>
                <span className="m-2.5 mt-1 self-start whitespace-nowrap rounded-full bg-white/90 px-3 py-1.5 font-display text-[0.86rem] sm:m-3 sm:px-3.5 sm:text-[0.98rem] font-bold leading-none tracking-[-0.02em] text-fg shadow-sm">{item.name}</span>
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
            Everything in one window. <span className="soft">Each part works on its own.</span>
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
          <Tile title="Set a limit. Press start." className="lg:col-span-2" tone="peach" soon note="You always see the most it can cost.">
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
  { title: "Tell us about your business", body: "Your name and your website. That is all we ask." },
  { title: "Press “Set it up for me”", body: "We check your website, connect what we can, and show what is left." },
  { title: "Open your list for today", body: "New messages, bookings and posts. Do the next thing." },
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
    <section id="how" className="pl-final py-20 md:py-28">
      <Container>
        <Reveal>
          <h2 className="display max-w-3xl text-[clamp(2rem,4.6vw,3.6rem)]">
            Set up in minutes. <span className="soft">From your phone, no expert.</span>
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
          <div className="pl-window min-h-[24rem] p-5 text-left sm:p-8" aria-live="off">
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
    <section className="bg-surface py-20 md:py-32">
      <Container>
        <Reveal>
          <h2 className="display mx-auto max-w-4xl text-center text-[clamp(2.4rem,6vw,4.8rem)] leading-[1.02]">
            Six apps, six logins. <span className="soft">Now just one.</span>
          </h2>
        </Reveal>
        <div className="mt-14 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[0.85fr_auto_1.15fr] [&>*]:min-w-0">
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
            <div className="pl-backdrop flex-1 p-4 sm:p-8">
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
    <section id="pricing" className="py-20 md:py-28">
      <Container>
        <Reveal>
          <h2 className="display mx-auto max-w-3xl text-center text-[clamp(2rem,4.6vw,3.6rem)]">
            Simple prices. <span className="soft">{pricing.trialDays} days free first.</span>
          </h2>
        </Reveal>
        <div className="mt-12">
          <Reveal>
            <PricingCards compact />
          </Reveal>
        </div>
        <p className="mt-8 text-center">
          <Link href="/pricing" className="link-line">
            See what is in each plan
            <ArrowRight />
          </Link>
        </p>
      </Container>
    </section>
  );
}

export function HomeFaq() {
  const pick = [0, 2, 3, 4, 5, 7].map((i) => productFaqs[i]);
  return (
    <ProductFaq
      kicker="Questions"
      tone="surface"
      title={
        <>
          Good to know. <span className="soft">Before you join.</span>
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
            Be first <em>in line.</em>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-balance text-lg text-fg/80 md:text-xl">
            {pricing.trialDays} days free when your place opens. No card needed.
          </p>
          <div className="mx-auto mt-9 max-w-xl">
            <WaitlistForm id="waitlist" quick />
            <p className="mt-4 text-sm text-fg/70">
              We only use your details to tell you when your place opens. See our{" "}
              <Link href="/privacy" className="underline underline-offset-2 hover:text-fg">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
