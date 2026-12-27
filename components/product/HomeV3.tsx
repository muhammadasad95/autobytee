"use client";

import { useEffect, useState } from "react";
import { money, number, pricing } from "@/data/product";
import { Reveal } from "../Reveal";
import { Container } from "../ui";
import { ProductIcon } from "./icons";

type Icon = Parameters<typeof ProductIcon>[0]["name"];

const SoonTag = () => (
  <span className="ml-2 inline-block whitespace-nowrap rounded-full border border-line-mid bg-white/70 px-2 py-0.5 align-middle text-[0.66rem] font-medium text-soft">Coming soon</span>
);
const Dot = () => <span className="sr-only"> (open)</span>;

/* ---------- Find, answer, keep ---------- */

type Item = { icon: Icon; t: string; d: string; soon?: boolean };
const groups: { key: string; title: string; lead: string; items: Item[] }[] = [
  {
    key: "find",
    title: "Find",
    lead: "Be easy to find, and give people a way to reach you.",
    items: [
      { icon: "globe", t: "Set up to be found by Google and AI assistants", d: "A check-up of your website in plain words: security, titles, descriptions, phone layout, sitemap and picture descriptions." },
      { icon: "globe", t: "Google Search connection", d: "Your clicks, views and popular searches.", soon: true },
      { icon: "globe", t: "Search score for an online store", d: "A score from 0 to 100 and a to-do list." },
      { icon: "posts", t: "Plan posts", d: "Plan Facebook and Instagram posts and get caption ideas." },
      { icon: "posts", t: "Posting for you", d: "We publish the posts you planned.", soon: true },
      { icon: "ads", t: "Ads with your own limit", d: "You see the most an ad can cost. Nothing runs until you press go.", soon: true },
      { icon: "mail", t: "Forms and offer pages", d: "One link or QR code for an enquiry, a quote request or an offer." },
      { icon: "globe", t: "Your Google profile", d: "Your card on Google Maps, checked and improved.", soon: true },
    ],
  },
  {
    key: "answer",
    title: "Answer",
    lead: "Nobody who writes to you gets forgotten.",
    items: [
      { icon: "inbox", t: "One inbox", d: "Website forms and email in one list." },
      { icon: "whatsapp", t: "A chat button for your website", d: "Visitors message you or open WhatsApp." },
      { icon: "calendar", t: "Bookings", d: "Customers pick a time. You see your day." },
      { icon: "whatsapp", t: "WhatsApp in the inbox", d: "Answer on your own WhatsApp number.", soon: true },
    ],
  },
  {
    key: "keep",
    title: "Keep",
    lead: "Stay in touch with the people who already know you.",
    items: [
      { icon: "mail", t: "Emails and offers", d: "Only to people who agreed to hear from you." },
      { icon: "inbox", t: "Automatic follow-ups", d: "A thank-you, a check-in, a reminder. Each one is a ready switch." },
      { icon: "calendar", t: "Review requests", d: "Ask every customer the same way, with your own link." },
      { icon: "deals", t: "A deals board", d: "Every enquiry becomes a card. Move it until it is won." },
      { icon: "deals", t: "Weekly results", d: "How you did this week, next to last week." },
      { icon: "whatsapp", t: "Offers on WhatsApp", d: "To people who said yes to WhatsApp offers.", soon: true },
    ],
  },
];

export function FindAnswerKeep() {
  // On a computer all three groups are open. On a phone only the first is, to keep the page short.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1024px)").matches;
    document.querySelectorAll<HTMLDetailsElement>("details[data-fak]").forEach((d, i) => (d.open = wide || i === 0));
  }, []);
  return (
    <section id="features" className="bg-surface py-12 md:py-24">
      <Container>
        <Reveal>
          <h2 className="display max-w-3xl text-[clamp(2rem,4.6vw,3.6rem)]">
            Find customers. Answer them. <span className="soft">Keep them.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-soft">Use only the parts you want. Anything marked Coming soon is not open yet.</p>
        </Reveal>
        <div className="mt-8 grid items-start gap-3 lg:grid-cols-3 lg:gap-4">
          {groups.map((g, gi) => (
            <Reveal key={g.key}>
              <details open={gi === 0} className="card group/d p-5 md:p-6 lg:[&>summary]:pointer-events-none" data-group={g.key} data-fak>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
                  <span>
                    <span className="display block text-[1.5rem]">{g.title}</span>
                    <span className="block text-sm text-soft">{g.lead}</span>
                  </span>
                  <span aria-hidden="true" className="grid h-8 w-8 flex-none place-items-center rounded-lg border border-line-mid text-soft transition-transform group-open/d:rotate-45 lg:hidden">+</span>
                </summary>
                <ul className="mt-4 space-y-3">
                  {g.items.map((it) => (
                    <li key={it.t} className="flex items-start gap-3">
                      <span className="mt-0.5 grid h-8 w-8 flex-none place-items-center rounded-xl bg-[var(--ember-tint)] text-coral">
                        <ProductIcon name={it.icon} className="h-[1.05rem] w-[1.05rem]" />
                      </span>
                      <span className="min-w-0 text-[0.95rem] leading-snug">
                        <strong className="font-semibold">{it.t}</strong>
                        {it.soon ? <SoonTag /> : <Dot />}
                        <span className="mt-0.5 block text-soft">{it.d}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </details>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-sm text-faint">
          Small print for people who search for it: SEO means helping Google find your pages. GEO means making your site easy for AI assistants to read. Nobody can promise first place or a number of visitors.
        </p>
      </Container>
    </section>
  );
}

/* ---------- Your kind of business ---------- */

const kinds = [
  { name: "Shop", ask: "Do you have this in blue?", reply: "Yes, one left. Want me to hold it for you?", book: "Pick-up · Saturday 11:00", offer: "New stock is in this week. Show this message for a small gift." },
  { name: "Salon", ask: "Can I come after work on Friday?", reply: "Yes, Friday 6:00 pm is free. Shall I book it?", book: "Haircut · Friday 6:00 pm", offer: "Bring a friend this month and you both get a free hair treatment." },
  { name: "Clinic", ask: "Do you see children?", reply: "Yes. Pick a time that suits you.", book: "Check-up · Tuesday 10:00", offer: "A reminder: it is time for your yearly check-up. Book a time here." },
  { name: "Restaurant", ask: "Is there a table for six tonight?", reply: "Yes, at 8:00 pm. Shall I hold it?", book: "Table for 6 · 8:00 pm", offer: "Try our new lunch plate this week." },
  { name: "Clothing brand", ask: "Is the green kurta back in stock?", reply: "Yes, in sizes M and L. Want the link?", book: "Fitting · Saturday 4:00 pm", offer: "The new collection is here. Be the first to see it." },
  { name: "Agency", ask: "Can you take on a new client in March?", reply: "Yes. Let us set up a short call.", book: "Intro call · Monday 2:00 pm", offer: "A free website check for new enquiries this month." },
] as const;

export function KindSwitcher() {
  const [i, setI] = useState(0);
  const k = kinds[i];
  return (
    <section id="who" className="py-12 md:py-24">
      <Container>
        <Reveal>
          <h2 className="display mx-auto max-w-3xl text-center text-[clamp(2rem,4.6vw,3.6rem)]">
            Made for <span className="soft">your kind of business.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-lg text-soft">Pick yours and see what a day could look like. These are made-up examples.</p>
        </Reveal>
        <div role="tablist" aria-label="Kind of business" className="mt-8 flex flex-wrap justify-center gap-2">
          {kinds.map((x, n) => (
            <button
              key={x.name}
              role="tab"
              aria-selected={n === i}
              aria-controls="kind-panel"
              id={`kind-${n}`}
              onClick={() => setI(n)}
              className={`rounded-full border px-4 py-2 text-[0.95rem] font-semibold transition-colors ${n === i ? "border-accent bg-accent text-on-accent" : "border-line-mid bg-white/70 text-soft hover:text-fg"}`}
            >
              {x.name}
            </button>
          ))}
        </div>
        <div id="kind-panel" role="tabpanel" aria-labelledby={`kind-${i}`} className="mx-auto mt-5 grid max-w-4xl gap-3 md:grid-cols-3 md:gap-4">
          <div className="card flex flex-col gap-2 p-4 sm:p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-faint">A message comes in</p>
            <span className="max-w-[90%] self-start rounded-2xl rounded-bl-md bg-raised px-3 py-2 text-[0.92rem]">{k.ask}</span>
            <span className="max-w-[90%] self-end rounded-2xl rounded-br-md bg-accent px-3 py-2 text-[0.92rem] text-on-accent">{k.reply}</span>
          </div>
          <div className="card flex flex-col gap-2 p-4 sm:p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-faint">A booking lands</p>
            <span className="rounded-xl bg-[var(--ember-tint)] px-3 py-3 font-display text-[1.05rem] font-bold">{k.book}</span>
            <p className="hidden text-sm text-soft md:block">A reminder goes out before they come.</p>
          </div>
          <div className="card flex flex-col gap-2 p-4 sm:p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-faint">An offer goes out</p>
            <span className="rounded-xl bg-raised px-3 py-3 text-[0.92rem]">{k.offer}</span>
            <p className="text-sm text-soft">Only to people who agreed.</p>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ---------- AI studio ---------- */

const makes = [
  { t: "Picture", d: "For posts and ads, with your logo and colours.", ex: "A dish, an offer, a new design", icon: "posts" as Icon },
  { t: "Short video", d: "6 seconds, for Reels and Stories.", ex: "Your new arrival, moving", icon: "wand" as Icon },
  { t: "Voice-over", d: "Your words, read out loud.", ex: "“Fresh bread, every morning.”", icon: "inbox" as Icon },
  { t: "My voice", d: "Sounds like you. Only your own voice, after you record your consent.", ex: "Opens later than the rest", icon: "whatsapp" as Icon, later: true },
];

export function AiStudioSection() {
  const c = pricing.creditCost;
  return (
    <section id="studio" className="pl-final py-12 md:py-24">
      <Container>
        <Reveal>
          <p className="kicker mb-3">AI studio · Coming soon</p>
          <h2 className="display max-w-3xl text-[clamp(2rem,4.6vw,3.6rem)]">
            Write your idea. <span className="soft">Get a picture, a video or a voice.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-fg/80">No designer, no camera, no editing. Then post it or use it in an ad from the same app.</p>
        </Reveal>
        <ul className="mt-7 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {makes.map((m) => (
            <li key={m.t} className="rounded-2xl border border-white/60 bg-white/70 p-4 sm:p-5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-coral shadow-sm">
                <ProductIcon name={m.icon} className="h-5 w-5" />
              </span>
              <p className="mt-3 font-display text-[1.2rem] font-bold">
                {m.t}
                {m.later && <SoonTag />}
              </p>
              <p className="mt-1 text-[0.9rem] leading-snug text-soft">{m.d}</p>
              <p className="mt-2 hidden rounded-lg bg-fg/5 px-2.5 py-1.5 text-xs text-soft sm:block">Drawn example: {m.ex}</p>
            </li>
          ))}
        </ul>
        <div className="mt-6 grid gap-3 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-2xl border border-white/60 bg-white/70 p-4">
            <h3 className="font-display text-[1.1rem] font-bold">What credits buy</h3>
            <p className="mt-1.5 text-[0.95rem] text-soft">
              A picture uses <b className="text-fg">{c.picture}</b> credits, best quality <b className="text-fg">4</b>, a short video <b className="text-fg">{c.reel}</b>, a voice-over <b className="text-fg">{c.voiceOver}</b>. You see the cost before you press Make it, and credits come back if something fails.
            </p>
            <p className="mt-2 text-sm text-faint">Extra credits: {number(pricing.creditPack.credits)} for {money(pricing.creditPack.price)}.</p>
          </div>
          <div className="rounded-2xl border border-white/60 bg-white/70 p-4">
            <h3 className="font-display text-[1.1rem] font-bold">What each plan gives you</h3>
            <ul className="mt-1.5 space-y-0.5 text-[0.9rem] text-soft">
              {pricing.plans.map((p) => (
                <li key={p.id}>
                  <b className="text-fg">{p.name}</b>: {number(p.credits)} credits, up to {number(Math.floor(p.credits / c.picture))} pictures or {Math.floor(p.credits / c.reel)} short videos
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-5 max-w-3xl text-sm text-fg/70">
          Videos and voices are marked “Made with AI”. We never make pictures, videos or voices of real people without their permission. These pictures are drawn examples, not results from the studio.
        </p>
      </Container>
    </section>
  );
}

/* ---------- You stay in control ---------- */

const control = [
  ["Ads are always made paused", "Nothing is shown and nothing is spent until you press go."],
  ["You see the most an ad can cost", "You set the daily limit first."],
  ["Offers go only to people who agreed", "Everyone else is left out."],
  ["Your information is yours", "Disconnect an account or export your contacts at any time."],
] as const;

export function Control() {
  return (
    <section id="control" className="py-12 md:py-24">
      <Container>
        <Reveal>
          <h2 className="display max-w-3xl text-[clamp(2rem,4.6vw,3.6rem)]">
            You stay <em>in control.</em>
          </h2>
        </Reveal>
        <ul className="mt-7 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {control.map(([t, d]) => (
            <li key={t} className="card p-4 sm:p-5">
              <p className="font-display text-[1rem] font-bold leading-snug sm:text-[1.1rem]">{t}</p>
              <p className="mt-1.5 text-[0.9rem] leading-snug text-soft sm:text-base">{d}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ---------- Who is behind Autobytee ---------- */

export function WhoBehind() {
  return (
    <section id="who-is-behind" className="bg-surface py-14 md:py-20">
      <Container>
        <Reveal>
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
            <picture className="flex-none">
              <source srcSet="/photos/founder-480.avif" type="image/avif" />
              <img src="/photos/founder-480.webp" width={480} height={480} loading="lazy" decoding="async" alt="Muhammad Asad, founder of Autobytee" className="h-32 w-32 rounded-3xl object-cover shadow-md sm:h-40 sm:w-40" />
            </picture>
            <div>
              <h2 className="display text-[1.8rem] md:text-[2.2rem]">Who is behind Autobytee</h2>
              <p className="mt-1 font-semibold">Muhammad Asad, Founder · Karachi, Pakistan</p>
              <p className="mt-3 text-soft">
                Muhammad Asad is a software engineer who builds secure software for businesses. He started Autobytee because business owners should not need an expert to run their own tools. Write to contact@autobytee.com and a real person will reply.
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/* ---------- Prices on the home page: one small table, the full one is on /pricing ---------- */

export function PricingMini() {
  const rows: [string, (p: (typeof pricing.plans)[number]) => string][] = [
    ["Businesses", (p) => (p.limits.businesses > 1 ? `Up to ${p.limits.businesses}` : "1")],
    ["Team members", (p) => number(p.limits.teamMembers)],
    ["Emails a month", (p) => number(p.limits.emailsPerMonth)],
    ["WhatsApp offers", (p) => (p.limits.whatsappOffersPerMonth ? number(p.limits.whatsappOffersPerMonth) : "None")],
    ["Contacts", (p) => number(p.limits.contacts)],
    ["Storage", (p) => `${p.limits.storageGb} GB`],
    ["AI credits", (p) => number(p.credits)],
  ];
  return (
    <div className="mx-auto max-w-3xl overflow-hidden rounded-3xl border border-line-mid bg-white/80">
      <table className="w-full table-fixed border-collapse text-left">
        <caption className="sr-only">The three plans side by side</caption>
        <thead>
          <tr className="align-bottom">
            <th scope="col" className="w-[31%] p-3 sm:p-4"><span className="sr-only">Plan</span></th>
            {pricing.plans.map((p) => (
              <th key={p.id} scope="col" className={`p-3 sm:p-4 ${p.badge ? "bg-[var(--ember-tint)]" : ""}`}>
                <span className="block text-[0.8rem] font-semibold sm:text-base">{p.name}</span>
                <span className="block font-display text-[1.5rem] font-bold leading-none tracking-[-0.04em] sm:text-[2rem]">{money(p.price)}</span>
                <span className="block text-[0.7rem] font-normal text-soft">a month</span>
                {p.badge && <span className="mt-1 inline-block rounded-full bg-accent px-2 py-0.5 text-[0.62rem] font-semibold text-on-accent">{p.badge}</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, get]) => (
            <tr key={label} className="border-t border-line">
              <th scope="row" className="p-3 text-[0.78rem] font-normal text-soft sm:p-4 sm:text-[0.95rem]">{label}</th>
              {pricing.plans.map((p) => (
                <td key={p.id} className={`p-3 text-[0.9rem] font-semibold sm:p-4 sm:text-base ${p.badge ? "bg-[var(--ember-tint)]/60" : ""}`}>{get(p)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="border-t border-line px-4 py-3 text-xs text-soft">
        Businesses above 1, WhatsApp offers, AI credits and ads are Coming soon. Online store included. {pricing.trialDays} days free, no card.
      </p>
    </div>
  );
}
