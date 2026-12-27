import type { Metadata } from "next";
import { PlanTable } from "@/components/product/PlanTable";
import { PricingCards } from "@/components/product/PricingCards";
import { ProductFaq } from "@/components/product/ProductFaq";
import { Reveal } from "@/components/Reveal";
import { ArrowRight, Container } from "@/components/ui";
import { money, number, pricing, trialLine } from "@/data/product";

const t = pricing.trialLimits;
const pack = pricing.creditPack;
import { site, waitlistCta } from "@/data/site";

const title = "Pricing";
const description = `Autobytee plans from ${money(pricing.plans[0].price)} a month in US dollars, with ${pricing.trialDays} days free and no card needed. Every plan lists its businesses, emails, contacts, storage and AI credits.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/pricing" },
  openGraph: { title: `${title} | Autobytee`, description, type: "website", url: "/pricing", images: ["/og-product.jpg"] },
};

const faqs = [
  {
    q: "What is an AI credit?",
    a: "A credit is what the AI studio spends when it makes something for you, such as a picture, a short reel or a voice-over. Before you press Make it, you see how many credits it will use and how many you have left. The AI studio is not open yet.",
  },
  {
    q: "When does my free trial start?",
    a: `When your place on the waitlist opens, not before. You get ${pricing.trialDays} days free, and no card is needed to start.`,
  },
  {
    q: "What happens when the trial ends?",
    a: "You choose a plan and pay, or you stop. We never charge a card you did not give us. If you do nothing, you can still look at and download your own information.",
  },
  {
    q: "What do the prices include?",
    a: "Prices are in US dollars, per month. Each plan lists its own limits, so you can see what you get before you pay. Autobytee is not open yet.",
  },
  {
    q: "Can I change plan or cancel?",
    a: "Yes. You can move to another plan or cancel at any time. Our Refund Policy explains what happens to money you have already paid.",
  },
  {
    q: "Can one login run more than one business?",
    a: "Yes, on Growth (up to 3 businesses) and Pro (up to 5). Starter is for one business. Monthly limits and AI credits are shared across the businesses on one plan, not multiplied.",
  },
  {
    q: "Is the online store included?",
    a: "Yes, as one optional part of every plan, on an autobytee.com address. Using your own web address for the store is not included.",
  },
  {
    q: "Are there other fees?",
    a: "WhatsApp and Meta ads are paid to Meta, the company behind them, by your own account with them. We do not add anything on top and we do not take a share of your ad money.",
  },
];

const pricingLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${site.url}/pricing#page`,
      url: `${site.url}/pricing`,
      name: title,
      description,
      isPartOf: { "@id": `${site.url}/#website` },
      about: { "@id": `${site.url}/#product` },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
    },
  ],
};

export default function PricingPage() {
  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingLd) }} />
      <header className="hero pb-10 pt-32 md:pt-40">
        <Container>
          <p className="kicker">Pricing</p>
          <h1 className="display mt-5 max-w-4xl text-[clamp(2.4rem,5.4vw,4.4rem)]">
            Simple prices. <em>Try it free first.</em>
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-soft">
            Three plans, in US dollars, paid by the month. Every plan starts with a {trialLine}.
          </p>
        </Container>
      </header>

      <section className="pb-16 pt-8 md:pb-24">
        <Container>
          <Reveal>
            <PricingCards />
            <p className="mt-6 text-center text-soft">Autobytee is not open yet. Join the waitlist and we will tell you when it opens and which parts are ready on day one.</p>
          </Reveal>

          <div className="mt-16">
            <h2 className="display text-[clamp(1.8rem,3.6vw,2.6rem)]">What is in each plan</h2>
            <p className="mt-3 max-w-2xl text-soft">Every number is per month unless it says otherwise.</p>
            <div className="mt-8">
              <PlanTable />
              <p className="mt-6 text-soft">The monthly limits are shared across the businesses on one plan, not multiplied.</p>
            </div>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2">
            <div className="card p-6 md:p-7">
              <h2 className="display text-[1.4rem]">The free trial</h2>
              <p className="mt-3 leading-relaxed text-soft">
                {pricing.trialDays} days free, no card. The limits are smaller while you try: {number(t.emailsPerMonth)} emails, {number(t.contacts)} contacts and {t.aiCredits} AI
                credits, and no WhatsApp offers. You can prepare an ad but not start one. Pick a plan any time to lift the limits.
              </p>
            </div>
            <div className="card p-6 md:p-7">
              <h2 className="display text-[1.4rem]">When you reach a limit</h2>
              <p className="mt-3 leading-relaxed text-soft">
                Sending pauses and you see a plain message. You are never charged extra. Move up a plan, or wait for the new month. If a payment fails, everything keeps working for {pricing.graceDays} days. After that you can
                still see and download everything.
              </p>
            </div>
            <div className="card p-6 md:p-7">
              <h2 className="display text-[1.4rem]">More AI credits</h2>
              <p className="mt-3 leading-relaxed text-soft">
                A picture costs {pricing.creditCost.picture} credits, a voice-over {pricing.creditCost.voiceOver} and a short reel {pricing.creditCost.reel}. You see the cost before you press Make it. Unused monthly credits end with the
                month. Need more? Buy a pack of {number(pack.credits)} credits for {money(pack.price)}; bought credits last {pack.validMonths} months.
              </p>
            </div>
            <div className="card p-6 md:p-7">
              <h2 className="display text-[1.4rem]">Paid to Meta, not to us</h2>
              <p className="mt-3 leading-relaxed text-soft">
                WhatsApp needs your own WhatsApp Business number. Meta bills its own message fees, and your ad money, to your own account with Meta. We add nothing on top.
              </p>
            </div>
          </div>

          <p className="mt-8">
            <a href={waitlistCta.href} className="btn btn-primary">
              {waitlistCta.label}
              <ArrowRight />
            </a>
          </p>
        </Container>
      </section>

      <ProductFaq
        id="pricing-faq"
        kicker="Pricing questions"
        title={
          <>
            Money, <em>in plain words.</em>
          </>
        }
        intro="Anything else about the price? Write to us and we will answer."
        items={faqs}
      />
    </article>
  );
}
