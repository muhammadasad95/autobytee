import type { Metadata } from "next";
import { PricingCards } from "@/components/product/PricingCards";
import { ProductFaq } from "@/components/product/ProductFaq";
import { Reveal } from "@/components/Reveal";
import { ArrowRight, Container } from "@/components/ui";
import { money, number, pricing, trialLine } from "@/data/product";
import { site } from "@/data/site";

const title = "Pricing";
const description = `Autobytee plans from ${money(pricing.plans[0].price)} a month in US dollars, with ${pricing.trialDays} days free and no card needed. Plans include monthly AI credits.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/pricing" },
  openGraph: { title: `${title} | Autobytee`, description, type: "website", url: "/pricing", images: ["/og-product.jpg"] },
};

const faqs = [
  {
    q: "What is an AI credit?",
    a: "A credit is what the AI studio spends when it makes something for you, such as a picture, a short reel or a voice-over. Before you press Make it, you see how many credits it will use and how many you have left. The AI studio is Coming soon.",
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
    a: "Prices are in US dollars, per month. Each plan includes the credits shown on its card every month. Anything that is Coming soon is added to your plan as it opens, at no extra price.",
  },
  {
    q: "Can I change plan or cancel?",
    a: "Yes. You can move to another plan or cancel at any time. Our Refund Policy explains what happens to money you have already paid.",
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
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <div className="card p-6 md:p-7">
              <h2 className="display text-[1.4rem]">Included in every plan</h2>
              <p className="mt-3 leading-relaxed text-soft">
                The same parts for everyone: your website connection, one inbox, emails, bookings, deals and contacts, reviews and a weekly summary. Plans differ in the monthly AI
                credits, from {number(pricing.plans[0].credits)} to {number(pricing.plans[2].credits)}.
              </p>
            </div>
            <div className="card p-6 md:p-7">
              <h2 className="display text-[1.4rem]">Still being finished</h2>
              <p className="mt-3 leading-relaxed text-soft">
                Plan limits, such as team members and emails each month, are being finalised and will be written here before you ever pay. Posting for you, WhatsApp, ads and the AI
                studio are Coming soon.
              </p>
            </div>
          </div>

          <p className="mt-8">
            <a href="/#waitlist" className="btn btn-primary">
              Join the waitlist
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
