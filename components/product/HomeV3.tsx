"use client";

import { useState } from "react";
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
      { icon: "globe", t: "Be found on Google and in AI answers", d: "A check-up of your website in plain words, with what to fix next." },
      { icon: "posts", t: "Posts", d: "Plan Facebook and Instagram posts and get caption ideas.", soon: false },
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
  return (
    <section id="features" className="bg-surface py-16 md:py-24">
      <Container>
        <Reveal>
          <h2 className="display max-w-3xl text-[clamp(2rem,4.6vw,3.6rem)]">
            Find customers. Answer them. <span className="soft">Keep them.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-soft">Use only the parts you want. Anything marked Coming soon is not open yet.</p>
        </Reveal>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {groups.map((g) => (
            <Reveal key={g.key}>
              <article className="card flex h-full flex-col p-5 md:p-6" data-group={g.key}>
                <h3 className="display text-[1.5rem]">{g.title}</h3>
                <p className="mt-1 text-sm text-soft">{g.lead}</p>
                <ul className="mt-4 space-y-3.5">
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
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-sm text-faint">
          <strong className="font-semibold text-soft">Be found on Google and in AI answers</strong> (also called SEO and GEO: being named when people ask ChatGPT or Google&rsquo;s AI). Nobody can promise first place. We show you where you stand and what to fix next.
          The full search check-up with a score is for an online store today.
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
    <section id="who" className="py-16 md:py-24">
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
        <div id="kind-panel" role="tabpanel" aria-labelledby={`kind-${i}`} className="mx-auto mt-6 grid max-w-4xl gap-4 md:grid-cols-3">
          <div className="card flex flex-col gap-2 p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-faint">A message comes in</p>
            <span className="max-w-[90%] self-start rounded-2xl rounded-bl-md bg-raised px-3 py-2 text-[0.92rem]">{k.ask}</span>
            <span className="max-w-[90%] self-end rounded-2xl rounded-br-md bg-accent px-3 py-2 text-[0.92rem] text-on-accent">{k.reply}</span>
          </div>
          <div className="card flex flex-col gap-2 p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-faint">A booking lands</p>
            <span className="rounded-xl bg-[var(--ember-tint)] px-3 py-3 font-display text-[1.05rem] font-bold">{k.book}</span>
            <p className="text-sm text-soft">A reminder goes out before they come.</p>
          </div>
          <div className="card flex flex-col gap-2 p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-faint">An offer goes out</p>
            <span className="rounded-xl bg-raised px-3 py-3 text-[0.92rem]">{k.offer}</span>
            <p className="text-sm text-soft">Only to people who agreed to hear from you.</p>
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
  { t: "My voice", d: "A voice that sounds like you. Only your own, and only after you record your consent.", ex: "Opens later than the rest", icon: "whatsapp" as Icon, later: true },
];

export function AiStudioSection() {
  const c = pricing.creditCost;
  return (
    <section id="studio" className="pl-final py-16 md:py-24">
      <Container>
        <Reveal>
          <p className="kicker mb-3">AI studio · Coming soon</p>
          <h2 className="display max-w-3xl text-[clamp(2rem,4.6vw,3.6rem)]">
            Write your idea. <span className="soft">Get a picture, a video or a voice.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-fg/80">No designer, no camera, no editing. Then post it or use it in an ad from the same app.</p>
        </Reveal>
        <ul className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {makes.map((m) => (
            <li key={m.t} className="rounded-2xl border border-white/60 bg-white/70 p-5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-coral shadow-sm">
                <ProductIcon name={m.icon} className="h-5 w-5" />
              </span>
              <p className="mt-3 font-display text-[1.2rem] font-bold">
                {m.t}
                {m.later && <SoonTag />}
              </p>
              <p className="mt-1 text-[0.95rem] text-soft">{m.d}</p>
              <p className="mt-3 rounded-lg bg-fg/5 px-2.5 py-1.5 text-xs text-soft">Drawn example: {m.ex}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-2xl border border-white/60 bg-white/70 p-5">
            <h3 className="font-display text-[1.2rem] font-bold">What credits buy</h3>
            <p className="mt-2 text-soft">
              A picture uses <b className="text-fg">{c.picture}</b> credits, best quality <b className="text-fg">4</b>, a short video <b className="text-fg">{c.reel}</b>, a voice-over <b className="text-fg">{c.voiceOver}</b>. You see the cost before you press Make it, and credits come back if something fails.
            </p>
            <p className="mt-2 text-sm text-faint">Extra credits: {number(pricing.creditPack.credits)} for {money(pricing.creditPack.price)}.</p>
          </div>
          <div className="rounded-2xl border border-white/60 bg-white/70 p-5">
            <h3 className="font-display text-[1.2rem] font-bold">What each plan gives you</h3>
            <ul className="mt-2 space-y-1 text-[0.95rem] text-soft">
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
    <section id="control" className="py-16 md:py-24">
      <Container>
        <Reveal>
          <h2 className="display max-w-3xl text-[clamp(2rem,4.6vw,3.6rem)]">
            You stay <em>in control.</em>
          </h2>
        </Reveal>
        <ul className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {control.map(([t, d]) => (
            <li key={t} className="card p-5">
              <p className="font-display text-[1.1rem] font-bold leading-snug">{t}</p>
              <p className="mt-1.5 text-soft">{d}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
