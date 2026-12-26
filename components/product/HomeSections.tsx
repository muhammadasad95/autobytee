import Link from "next/link";
import { alsoIncluded, audiences, features, pricing, product, productFaqs, steps, trialLine, type Feature } from "@/data/product";
import { Reveal } from "../Reveal";
import { Tilt } from "../Tilt";
import { ArrowRight, Check, Container, Heading, Section, SectionHead } from "../ui";
import { ProductIcon } from "./icons";
import { PricingCards } from "./PricingCards";
import { ProductFaq } from "./ProductFaq";
import { WaitlistForm } from "./WaitlistForm";

const rise = (i: number) => ({ "--i": i }) as React.CSSProperties;

/** Promise on the left, the waitlist form on the right. */
export function ProductHero() {
  return (
    <section className="hero pb-14 pt-28 md:pt-36 lg:pb-20">
      <Container>
        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <div className="lg:pt-6">
            <p className="chip rise" style={rise(-3)}>
              <span className="dot" />
              Waitlist open
            </p>

            <h1 className="display mt-6 text-[clamp(2.3rem,8.6vw,3.6rem)] lg:text-[clamp(2.8rem,4.3vw,4.3rem)]">
              <span className="hero-line">
                <span style={rise(0)}>Your website, posts,</span>
              </span>
              <span className="hero-line">
                <span style={rise(1)}>WhatsApp and ads in</span>
              </span>
              <span className="hero-line">
                <span style={rise(2)}>
                  <em>one simple place.</em>
                </span>
              </span>
            </h1>

            <p className="rise mt-7 max-w-[34rem] text-lg leading-relaxed text-soft md:text-[1.2rem]" style={rise(0)}>
              <strong className="font-semibold text-fg">{product.promiseTail}</strong> Autobytee keeps your messages, bookings, posts and ads in one list, with one clear button for
              the next thing to do. Made for shop owners, on your phone.
            </p>

            <ul className="rise mt-8 flex flex-wrap gap-x-7 gap-y-3 text-[0.95rem] font-medium" style={rise(1)}>
              {[trialLine[0].toUpperCase() + trialLine.slice(1), "Plain words, no jargon", "Works on your phone"].map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span className="tick">
                    <Check className="h-3 w-3" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <p className="rise mt-8 max-w-[34rem] text-sm leading-relaxed text-faint" style={rise(2)}>
              Places open a few at a time. Some parts are marked <span className="text-soft">Coming soon</span> below, so you always know what works today.
            </p>
          </div>

          <div className="rise" style={rise(1)}>
            <WaitlistForm id="waitlist" />
          </div>
        </div>
      </Container>
    </section>
  );
}

function Status({ status }: { status: Feature["status"] }) {
  return status === "live" ? (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-mint/30 bg-mint/10 px-2.5 py-1 text-[0.72rem] font-medium text-mint">
      <span className="h-1.5 w-1.5 rounded-full bg-mint" />
      Working now
    </span>
  ) : (
    <span className="inline-flex items-center rounded-full border border-accent/40 bg-accent/10 px-2.5 py-1 text-[0.72rem] font-medium text-coral">Coming soon</span>
  );
}

/** What it does: one card for each part, each one honest about whether it works today. */
export function FeatureGrid() {
  return (
    <Section id="features" tone="surface">
      <SectionHead
        kicker="What it does"
        title={
          <>
            Everything you use to find and keep customers, <em>together.</em>
          </>
        }
      >
        <p>No more jumping between five apps. Each part below works on its own, and they all feed the same list.</p>
      </SectionHead>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, i) => (
          <Reveal key={feature.id} index={i % 3}>
            <Tilt className="h-full">
              <article className="card lift group flex h-full flex-col p-6" data-feature={feature.id} data-status={feature.status}>
                <div className="flex items-start justify-between gap-3">
                  <span className="tile">
                    <ProductIcon name={feature.icon} />
                  </span>
                  <Status status={feature.status} />
                </div>
                <h3 className="display mt-5 text-[1.3rem] leading-tight">{feature.title}</h3>
                <p className="mt-2.5 leading-relaxed text-soft">{feature.body}</p>
                {feature.note && <p className="mt-3 border-t border-line pt-3 text-sm leading-relaxed text-faint">{feature.note}</p>}
              </article>
            </Tilt>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <p className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-2 text-soft">
          <span className="font-semibold text-fg">Also included:</span>
          {alsoIncluded.map((item, i) => (
            <span key={item} className="flex items-center gap-2">
              {item}
              {i < alsoIncluded.length - 1 && <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent/70" />}
            </span>
          ))}
        </p>
      </Reveal>
    </Section>
  );
}

/** A drawn example of the daily list. It is an illustration, and says so. */
export function TodayPeek() {
  const rows: { label: string; detail: string; tag: string }[] = [
    { label: "New message", detail: "From your website form: “Do you have this in blue?”", tag: "Reply" },
    { label: "Booking", detail: "Tomorrow, 4:30 pm. A reminder goes out an hour before.", tag: "Confirmed" },
    { label: "Post ready", detail: "New arrivals, with the caption and pictures ready to copy.", tag: "Post it" },
    { label: "Enquiry", detail: "Asked about prices two days ago. No reply yet.", tag: "Follow up" },
  ];
  return (
    <Section id="today" tone="ground">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <Reveal>
          <p className="kicker">One list for your day</p>
          <Heading className="mt-5">
            Open it, do the next thing. <em>Then you are done.</em>
          </Heading>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-soft md:text-xl">
            Instead of checking five apps, you open one list. It shows what needs you today, newest and most important first. When the list is empty, so is your day.
          </p>
          <div className="mt-8">
            <a href="/#waitlist" className="btn btn-primary">
              Join the waitlist
              <ArrowRight />
            </a>
          </div>
        </Reveal>

        <Reveal index={1}>
          <figure>
            <div className="card form-card p-5 md:p-7" role="img" aria-label="Example of the Today list: a new message, a booking, a post that is ready and an enquiry waiting for a reply.">
              <div className="flex items-center justify-between border-b border-line pb-4">
                <p className="font-display text-xl font-bold tracking-[-0.02em]">Today</p>
                <span className="font-mono text-xs text-faint">4 things need you</span>
              </div>
              <ul className="mt-2 divide-y divide-line">
                {rows.map((row) => (
                  <li key={row.label} className="flex items-center gap-4 py-4">
                    <span className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-accent/15 font-display text-sm font-bold text-coral">{row.label[0]}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold">{row.label}</span>
                      <span className="block text-sm leading-snug text-soft">{row.detail}</span>
                    </span>
                    <span className="flex-none rounded-full border border-line-mid px-3 py-1 text-xs font-medium text-fg">{row.tag}</span>
                  </li>
                ))}
              </ul>
            </div>
            <figcaption className="mt-3 text-center text-sm text-faint">An example of what you will see. Not real customers.</figcaption>
          </figure>
        </Reveal>
      </div>
    </Section>
  );
}

export function HowItWorks() {
  return (
    <Section id="how" tone="surface">
      <SectionHead
        kicker="How it works"
        title={
          <>
            Three steps. <em>No expert needed.</em>
          </>
        }
      >
        <p>Autobytee is made so that you can finish set-up on your own, from your phone, one small step at a time.</p>
      </SectionHead>

      <ol className="mt-12 grid gap-5 md:grid-cols-3">
        {steps.map((step, i) => (
          <Reveal key={step.title} index={i} as="li">
            <div className="card h-full p-7">
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-accent/50 font-mono text-sm text-coral">{i + 1}</span>
              <h3 className="display mt-5 text-[1.45rem] leading-tight">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-soft">{step.body}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}

export function Audiences() {
  return (
    <Section id="who" tone="ground">
      <SectionHead
        kicker="Who it is for"
        title={
          <>
            Made for businesses that <em>talk to customers every day.</em>
          </>
        }
      >
        <p>If people message you, book you or buy from you, Autobytee gives you one place to keep track of it.</p>
      </SectionHead>

      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {audiences.map((item, i) => (
          <Reveal key={item.name} as="li" index={i % 3}>
            <div className="card h-full p-6">
              <h3 className="display text-[1.35rem]">{item.name}</h3>
              <p className="mt-2 leading-relaxed text-soft">{item.body}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}

export function PricingTeaser() {
  return (
    <Section id="pricing" tone="surface">
      <SectionHead
        kicker="Pricing"
        title={
          <>
            Simple prices in dollars. <em>Try it free first.</em>
          </>
        }
      >
        <p>
          Every plan starts with a {pricing.trialDays}-day free trial{pricing.trialNeedsCard ? "" : " that needs no card"}. Pay by the month. Cancel any time.
        </p>
      </SectionHead>
      <div className="mt-14">
        <Reveal>
          <PricingCards compact />
        </Reveal>
      </div>
      <p className="mt-8">
        <Link href="/pricing" className="link-line">
          See what is in each plan
          <ArrowRight />
        </Link>
      </p>
    </Section>
  );
}

export function HomeFaq() {
  return (
    <ProductFaq
      kicker="Questions"
      tone="ground"
      title={
        <>
          Questions people ask <em>before they join.</em>
        </>
      }
      intro="Not answered here? Write to us and a real person will reply."
      items={productFaqs}
    />
  );
}

export function FinalCta() {
  return (
    <section id="start" tabIndex={-1} className="contact-band relative isolate overflow-clip border-t border-line py-16 md:py-24">
      <div aria-hidden="true" className="contact-rings" />
      <Container>
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="kicker">Your place is waiting</p>
            <h2 className="display mt-5 text-[clamp(2.3rem,5.2vw,4.2rem)] leading-[1.02]">
              Run your business from <em>one simple place.</em>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-soft md:text-xl">
              Join the waitlist. When your place opens, you get {pricing.trialDays} days free and no card is needed.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <a href="/#waitlist" className="btn btn-primary">
                Join the waitlist
                <ArrowRight />
              </a>
              <Link href="/pricing" className="btn btn-ghost">
                See pricing
              </Link>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
