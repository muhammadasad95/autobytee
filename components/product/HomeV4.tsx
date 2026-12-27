"use client";

import { useState } from "react";
import { money, number, pricing } from "@/data/product";
import { Reveal } from "../Reveal";
import { Container } from "../ui";
import { ProductIcon } from "./icons";
import { InboxScene, PlayWhenVisible, WebsiteScene, loop } from "./Scenes";
import { ConsentStep, DishPoster, SalonCard, VideoFrame, VoiceWave } from "./StudioArt";

type Icon = Parameters<typeof ProductIcon>[0]["name"];

/* ---------- Find, answer, keep: three bands, one picture each ---------- */

function OfferScene() {
  return (
    <div className="pl-scene pl-anim flex h-full flex-col gap-3" aria-hidden="true">
      <div className="rounded-xl border border-line-mid bg-white p-3.5">
        <p className="flex items-center justify-between text-[0.7rem] font-semibold uppercase tracking-wide text-faint">
          Offer email <span className="rounded-full bg-mint/10 px-2 py-0.5 normal-case tracking-normal text-mint">Only people who agreed</span>
        </p>
        <p className="mt-1.5 text-[0.95rem] font-semibold text-fg">New this week: linen sets are back</p>
        <p className="mt-1 text-[0.82rem] leading-snug text-soft">Thank you for being one of our customers. Show this message in the shop for a small gift.</p>
        <div className="mt-2.5 flex items-center gap-2">
          <span className="rounded-lg border border-line-mid px-3 py-1.5 text-[0.76rem] font-semibold text-fg">Send me a test first</span>
          <span className="rounded-lg bg-accent px-3 py-1.5 text-[0.76rem] font-semibold text-on-accent" style={loop(0, "pl-press")}>Send</span>
        </div>
      </div>
      <div className="rounded-xl border border-line-mid bg-white p-3.5" style={loop(2.2, "pl-pop-keep")}>
        <p className="text-[0.7rem] font-semibold uppercase tracking-wide text-faint">Review request, sent a day after</p>
        <p className="mt-1.5 text-[0.88rem] text-fg">Thank you for coming, Amna. Would you tell others how it went?</p>
        <p className="mt-2 flex items-center gap-2 text-[0.82rem]">
          <span className="text-[1.1rem] tracking-[0.1em] text-[#e8a33a]" aria-hidden="true">★★★★★</span>
          <span className="rounded-lg bg-fg px-3 py-1 text-[0.74rem] font-semibold text-[#fffcf8]">Write a review</span>
        </p>
      </div>
      <div className="mt-auto rounded-xl border border-line-mid bg-raised/60 px-3.5 py-2.5 text-[0.8rem] text-soft" style={loop(3.6, "pl-pop-keep")}>
        <span className="font-semibold text-fg">Follow-up ready:</span> check in again after 14 days. <span className="font-semibold text-mint">On</span>
      </div>
    </div>
  );
}

type Item = { icon: Icon; t: string; d: string };
const bands: { key: string; title: string; heading: string; lead: string; items: Item[]; scene: "find" | "answer" | "keep"; bg: string; more: string }[] = [
  {
    key: "find", title: "Find", scene: "find", bg: "", more: "/features/get-found",
    heading: "Be easy to find.",
    lead: "See what is missing on your website, in words you understand, and what to do next.",
    items: [
      { icon: "globe", t: "Set up to be found by Google and AI assistants", d: "Security, titles, descriptions, phone layout, sitemap and picture descriptions." },
      { icon: "globe", t: "A search score for an online store", d: "From 0 to 100, with a to-do list." },
      { icon: "posts", t: "Plan your Facebook and Instagram posts", d: "Ready to copy on the day." },
      { icon: "ads", t: "Ads with your own limit", d: "You see the most an ad can cost. Nothing runs until you press go." },
    ],
  },
  {
    key: "answer", title: "Answer", scene: "answer", bg: "bg-surface", more: "/features/inbox",
    heading: "Answer everyone who writes.",
    lead: "Every message from your website, chat button and email lands in one inbox, so nobody is forgotten.",
    items: [
      { icon: "inbox", t: "One inbox", d: "Website forms, the chat button and email replies in one list." },
      { icon: "whatsapp", t: "A chat button for your website", d: "Visitors message you or open WhatsApp." },
      { icon: "calendar", t: "Bookings", d: "Customers pick a time. You see your day." },
      { icon: "whatsapp", t: "WhatsApp in the inbox", d: "Answer on your own number." },
    ],
  },
  {
    key: "keep", title: "Keep", scene: "keep", bg: "", more: "/features/follow-ups-and-offers",
    heading: "Keep the customers you win.",
    lead: "Stay in touch with people who already know you. Each follow-up is a ready switch.",
    items: [
      { icon: "mail", t: "Emails and offers", d: "Only to people who agreed to hear from you." },
      { icon: "inbox", t: "Automatic follow-ups", d: "A thank-you, a check-in, a reminder." },
      { icon: "calendar", t: "Review requests", d: "Ask every customer the same way." },
      { icon: "deals", t: "A deals board", d: "Every enquiry is a card. Move it until it is won." },
    ],
  },
];

export function FindAnswerKeep() {
  return (
    <section id="features">
      <Container>
        <Reveal>
          <h2 className="display max-w-3xl pt-12 text-[clamp(2rem,4.6vw,3.6rem)] md:pt-24">
            Find customers. Answer them. <span className="soft">Keep them.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-soft">Use only the parts you want. Autobytee is not open yet: join the waitlist and we will tell you when it opens and which parts are ready on day one.</p>
        </Reveal>
      </Container>
      {bands.map((b, bi) => (
        <div key={b.key} id={b.key} className={`${b.bg} ${bi === 0 ? "mt-4" : ""} py-8 md:py-20`}>
          <Container>
            <div className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-14 ${bi % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <Reveal>
                <p className="kicker mb-2">{b.title}</p>
                <h3 className="display text-[clamp(1.9rem,3.6vw,2.8rem)]">{b.heading}</h3>
                <p className="mt-3 text-[1.05rem] leading-relaxed text-soft md:text-lg">{b.lead}</p>
                <ul className="mt-5 space-y-3 sm:space-y-4">
                  {b.items.map((it, ii) => (
                    <li key={it.t} className={`${ii === 3 ? "hidden sm:flex" : "flex"} items-start gap-3.5`}>
                      <span className="mt-0.5 grid h-10 w-10 flex-none place-items-center rounded-xl bg-[var(--ember-tint)] text-coral">
                        <ProductIcon name={it.icon} className="h-5 w-5" />
                      </span>
                      <span className="min-w-0 text-[1rem] leading-snug md:text-[1.05rem]">
                        <strong className="font-semibold">{it.t}</strong>
                        <span className="mt-0.5 hidden text-soft sm:block">{it.d}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5"><a href={b.more} className="font-semibold text-coral underline-offset-4 hover:underline">See everything in {b.title} →</a></p>
              </Reveal>
              <Reveal className="order-first lg:order-none">
                <PlayWhenVisible>
                  <div className="pl-backdrop p-3 sm:p-6">
                    <div className="pl-window p-3 sm:p-4" style={{ minHeight: "12rem" }}>
                      <div className="mb-3 flex items-center gap-1.5" aria-hidden="true">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#ff6a5f]" /><span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" /><span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                        <span className="ml-3 text-[0.72rem] font-semibold text-faint">{b.scene === "find" ? "Website check-up" : b.scene === "answer" ? "Inbox" : "Emails and offers"}</span>
                      </div>
                      <div style={{ minHeight: "10rem" }}>
                        {b.scene === "find" && <WebsiteScene />}
                        {b.scene === "answer" && <InboxScene />}
                        {b.scene === "keep" && <OfferScene />}
                      </div>
                    </div>
                  </div>
                </PlayWhenVisible>
                <p className="mt-2 text-xs text-faint">A drawn example with made-up names.</p>
              </Reveal>
            </div>
          </Container>
        </div>
      ))}
      <Container>
        <p className="max-w-3xl pb-4 text-sm text-faint">
          Small print for people who search for it: SEO means helping Google find your pages. GEO means making your site easy for AI assistants to read. Nobody can promise first place or a number of visitors.
        </p>
      </Container>
    </section>
  );
}

/* ---------- Your kind of business: a photo for each ---------- */

const kinds = [
  { name: "Shop", page: "shops", photo: "shop", alt: "A boutique owner holding a tablet beside clothing rails", pos: "50% 30%", ask: "Do you have this in blue?", reply: "Yes, one left. Want me to hold it for you?", book: "Pick-up · Saturday 11:00", offer: "New stock is in this week. Show this message for a small gift." },
  { name: "Salon", page: "salons", photo: "salon", alt: "A hair stylist cutting a client's hair", pos: "50% 35%", ask: "Can I come after work on Friday?", reply: "Yes, Friday 6:00 pm is free. Shall I book it?", book: "Haircut · Friday 6:00 pm", offer: "Bring a friend this month and you both get a free hair treatment." },
  { name: "Clinic", page: "clinics", photo: "clinic", alt: "A doctor listening to a patient at her desk", pos: "50% 30%", ask: "Do you see children?", reply: "Yes. Pick a time that suits you.", book: "Check-up · Tuesday 10:00", offer: "A reminder: it is time for your yearly check-up. Book a time here." },
  { name: "Restaurant", page: "restaurants", photo: "restaurant", alt: "A chef cooking vegetables in a pan in a restaurant kitchen", pos: "50% 30%", ask: "Is there a table for six tonight?", reply: "Yes, at 8:00 pm. Shall I hold it?", book: "Table for 6 · 8:00 pm", offer: "Try our new lunch plate this week." },
  { name: "Clothing brand", page: "clothing-brands", photo: "clothing", alt: "A model in a blue embroidered outfit and shawl", pos: "50% 25%", ask: "Is the green kurta back in stock?", reply: "Yes, in sizes M and L. Want the link?", book: "Fitting · Saturday 4:00 pm", offer: "The new collection is here. Be the first to see it." },
  { name: "Agency", page: "agencies", photo: "agency", alt: "Three colleagues reviewing a printout beside their laptops", pos: "50% 25%", ask: "Can you take on a new client in March?", reply: "Yes. Let us set up a short call.", book: "Intro call · Monday 2:00 pm", offer: "A free website check for new enquiries this month." },
] as const;

export function KindSwitcher() {
  const [i, setI] = useState(0);
  const k = kinds[i];
  return (
    <section id="who" className="py-10 md:py-24">
      <Container>
        <Reveal>
          <h2 className="display mx-auto max-w-3xl text-center text-[clamp(2rem,4.6vw,3.6rem)]">
            Made for <span className="soft">your kind of business.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-lg text-soft">Pick yours and see what a day could look like. The messages are made-up examples.</p>
        </Reveal>
        <div role="tablist" aria-label="Kind of business" className="mt-7 flex flex-wrap justify-center gap-2">
          {kinds.map((x, n) => (
            <button
              key={x.name}
              role="tab"
              aria-selected={n === i}
              aria-controls="kind-panel"
              id={`kind-${n}`}
              onClick={() => setI(n)}
              className={`rounded-full border px-4 py-2 text-base font-semibold transition-colors ${n === i ? "border-accent bg-accent text-on-accent" : "border-line-mid bg-white/70 text-soft hover:text-fg"}`}
            >
              {x.name}
            </button>
          ))}
        </div>
        <div id="kind-panel" role="tabpanel" aria-labelledby={`kind-${i}`} className="mx-auto mt-6 grid max-w-5xl gap-4 md:grid-cols-[0.85fr_1.15fr] md:gap-6">
          <figure className="relative aspect-[16/9] overflow-hidden rounded-3xl bg-raised md:aspect-auto md:min-h-[26rem]">
            {kinds.map((x, n) => (
              <picture key={x.name} className={`absolute inset-0 transition-opacity duration-300 ${n === i ? "opacity-100" : "opacity-0"}`} aria-hidden={n !== i}>
                <source type="image/avif" srcSet={`/photos/${x.photo}-400.avif 400w, /photos/${x.photo}-640.avif 640w`} sizes="(min-width: 768px) 40vw, 92vw" />
                <source type="image/webp" srcSet={`/photos/${x.photo}-400.webp 400w, /photos/${x.photo}-640.webp 640w`} sizes="(min-width: 768px) 40vw, 92vw" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/photos/${x.photo}-640.webp`} alt={n === i ? x.alt : ""} width={640} height={800} loading={n === 0 ? "eager" : "lazy"} decoding="async" className="h-full w-full object-cover" style={{ objectPosition: x.pos }} />
              </picture>
            ))}
            <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-fg">Example photo, not a customer</figcaption>
          </figure>
          <div className="grid gap-3 sm:gap-4">
            <div className="card flex flex-col gap-1.5 p-3.5 sm:gap-2 sm:p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-faint">A message comes in</p>
              <span className="max-w-[90%] self-start rounded-2xl rounded-bl-md bg-raised px-3.5 py-2.5 text-base">{k.ask}</span>
              <span className="max-w-[90%] self-end rounded-2xl rounded-br-md bg-accent px-3.5 py-2.5 text-base text-on-accent">{k.reply}</span>
            </div>
            <div className="card flex flex-col gap-1.5 p-3.5 sm:gap-2 sm:p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-faint">A booking lands</p>
              <span className="rounded-xl bg-[var(--ember-tint)] px-3.5 py-3 font-display text-[1.15rem] font-bold">{k.book}</span>
              <p className="hidden text-base text-soft sm:block">A reminder goes out before they come.</p>
            </div>
            <div className="card flex flex-col gap-1.5 p-3.5 sm:gap-2 sm:p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-faint">An offer goes out</p>
              <span className="rounded-xl bg-raised px-3.5 py-3 text-base">{k.offer}</span>
              <p className="hidden text-base text-soft sm:block">Only to people who agreed.</p>
            </div>
          </div>
        </div>
        <p className="mt-5 text-center"><a href={`/for/${k.page}`} className="font-semibold text-coral underline-offset-4 hover:underline">More for a {k.name.toLowerCase()} →</a></p>
      </Container>
    </section>
  );
}

/* ---------- AI studio: drawn pictures and one moving picture ---------- */

function Tag() {
  return <span className="rounded-full bg-fg/5 px-2 py-0.5 text-[0.7rem] font-semibold text-fg/70">Drawn example</span>;
}

function StudioFlow() {
  return (
    <PlayWhenVisible>
      <div className="pl-window p-4 sm:p-5">
        <div className="pl-scene pl-anim flex flex-col gap-3" aria-hidden="true">
          <p className="text-[0.72rem] font-semibold uppercase tracking-wide text-faint">Your idea</p>
          <div className="rounded-xl border border-line-mid bg-raised/60 px-3.5 py-3 text-[1.05rem] font-medium text-fg">
            <span className="inline-block max-w-full overflow-hidden whitespace-nowrap align-bottom" style={loop(0, "pl-type")}>An offer card for my salon</span>
            <span className="pl-caret" />
          </div>
          <div className="flex items-center gap-3">
            <span className="rounded-lg bg-accent px-4 py-2 text-[0.9rem] font-semibold text-on-accent" style={loop(0.6, "pl-press")}>Make it</span>
            <span className="text-[0.86rem] text-soft">2 credits</span>
          </div>
          <div className="relative overflow-hidden rounded-xl border border-line-mid" style={loop(3.2, "pl-pop-keep")}>
            <SalonCard className="aspect-[5/3] w-full object-cover" />
            <span className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/50 to-transparent" style={{ ...loop(3.4, "pl-sweep"), opacity: 0.8 }} />
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-[0.82rem] text-soft">Made with AI. Check it, change it.</span>
            <span className="rounded-lg bg-fg px-4 py-2 text-[0.9rem] font-semibold text-[#fffcf8]" style={loop(5.2, "pl-press")}>Post it</span>
          </div>
        </div>
      </div>
    </PlayWhenVisible>
  );
}

export function AiStudioSection() {
  const c = pricing.creditCost;
  return (
    <section id="studio" className="pl-final py-10 md:py-24">
      <Container>
        <Reveal>
          <p className="kicker mb-3">AI studio</p>
          <h2 className="display max-w-3xl text-[clamp(2rem,4.6vw,3.6rem)]">
            Write your idea. <span className="soft">Get a picture, a video or a voice.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-fg/80">No designer, no camera, no editing. Then post it or use it in an ad from the same app.</p>
        </Reveal>
        <div className="mt-8 grid items-start gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <StudioFlow />
            <p className="mt-2 text-sm text-fg/70">A drawn example of how it works, not a result from the studio.</p>
          </Reveal>
          <ul className="grid grid-cols-2 gap-3">
            <li className="col-span-2 rounded-2xl border border-white/60 bg-white/75 p-3 sm:p-4">
              <p className="font-display text-[1.25rem] font-bold">Picture</p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <DishPoster className="aspect-square w-full rounded-xl" />
                <SalonCard className="aspect-square w-full rounded-xl" />
              </div>
              <p className="mt-2 flex items-start justify-between gap-2 text-base text-soft">For posts and ads, with your logo and colours. <Tag /></p>
            </li>
            <li className="rounded-2xl border border-white/60 bg-white/75 p-3 sm:p-4">
              <p className="font-display text-[1.15rem] font-bold">Short video</p>
              <VideoFrame className="mt-2 aspect-square w-full rounded-xl" />
              <p className="mt-2 text-[0.95rem] leading-snug text-soft">6 seconds, for Reels and Stories.</p>
              <p className="mt-2"><Tag /></p>
            </li>
            <li className="rounded-2xl border border-white/60 bg-white/75 p-3 sm:p-4">
              <p className="font-display text-[1.15rem] font-bold">Voice-over</p>
              <VoiceWave className="mt-2 aspect-square w-full rounded-xl" />
              <p className="mt-2 text-[0.95rem] leading-snug text-soft">Your words, read out loud.</p>
              <p className="mt-2"><Tag /></p>
            </li>
            <li className="col-span-2 grid grid-cols-[6.5rem_1fr] items-center gap-3 rounded-2xl border border-white/60 bg-white/75 p-3 sm:grid-cols-[10rem_1fr] sm:p-4">
              <ConsentStep className="aspect-square w-full max-w-[10rem] rounded-xl" />
              <div>
                <p className="font-display text-[1.15rem] font-bold">My voice</p>
                <p className="mt-1 text-base leading-snug text-soft">Sounds like you. Only your own voice, after you record your consent. It opens later than the rest.</p>
                <p className="mt-2"><Tag /></p>
              </div>
            </li>
          </ul>
        </div>
        <div className="mt-5 grid gap-3 lg:grid-cols-2">
          <div className="rounded-2xl border border-white/60 bg-white/75 p-3.5 sm:p-5">
            <h3 className="font-display text-[1.15rem] font-bold">What credits buy</h3>
            <p className="mt-1.5 text-base text-soft">
              A picture uses <b className="text-fg">{c.picture}</b> credits, best quality <b className="text-fg">4</b>, a short video <b className="text-fg">{c.reel}</b>, a voice-over <b className="text-fg">{c.voiceOver}</b>. You see the cost before you press Make it, and credits come back if something fails.
            </p>
            <p className="mt-2 text-sm text-fg/70">Extra credits: {number(pricing.creditPack.credits)} for {money(pricing.creditPack.price)}.</p>
          </div>
          <div className="hidden rounded-2xl border border-white/60 bg-white/75 p-3.5 sm:block sm:p-5">
            <h3 className="font-display text-[1.15rem] font-bold">What each plan gives you</h3>
            <ul className="mt-1.5 space-y-1 text-base text-soft">
              {pricing.plans.map((p) => (
                <li key={p.id}>
                  <b className="text-fg">{p.name}</b>: {number(p.credits)} credits, up to {number(Math.floor(p.credits / c.picture))} pictures or {Math.floor(p.credits / c.reel)} short videos
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-5 max-w-3xl text-sm text-fg/70">
          Videos and voices are marked “Made with AI”. We never make pictures, videos or voices of real people without their permission.
        </p>
      </Container>
    </section>
  );
}

/* ---------- Who is behind Autobytee ---------- */

export function WhoBehind() {
  return (
    <section id="who-is-behind" className="bg-surface py-10 md:py-20">
      <Container>
        <Reveal>
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center sm:flex-row sm:gap-9 sm:text-left">
            <picture className="flex-none">
              <source srcSet="/photos/founder-480.avif" type="image/avif" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/photos/founder-480.webp" width={480} height={480} loading="lazy" decoding="async" alt="Muhammad Asad, founder of Autobytee" className="h-48 w-48 rounded-3xl object-cover shadow-md md:h-60 md:w-60" />
            </picture>
            <div>
              <h2 className="display text-[1.8rem] md:text-[2.4rem]">Who is behind Autobytee</h2>
              <p className="mt-1 text-lg font-semibold">Muhammad Asad, Founder</p>
              <p className="mt-3 text-[1.05rem] leading-relaxed text-soft">
                Muhammad Asad is a software engineer who builds secure software for businesses. Autobytee exists because business owners should not need an expert to run their own tools. Write to contact@autobytee.com.
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
