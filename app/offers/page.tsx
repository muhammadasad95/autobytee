import type { Metadata } from "next";
import { Calendar, Container, Glyph } from "@/components/ui";
import { booking, cta, site } from "@/data/site";

const description =
  "Two problems Autobytee fixes end to end: AI agents that answer every enquiry, and enterprise SSO or a Keycloak migration for B2B SaaS. We also build SaaS products, websites and online stores, SEO and AI-search visibility, and UGC videos. Fixed scope, agreed in writing.";

export const metadata: Metadata = {
  title: "Offers: Managed AI Agents, SSO & Keycloak Migration",
  description,
  alternates: { canonical: "/offers" },
  openGraph: { title: `Offers | ${site.name}`, description, type: "website", url: "/offers", images: ["/og.jpg"] },
};

const offers = [
  {
    icon: "chat" as const,
    name: "Managed AI agent",
    audience: "For businesses that lose enquiries when nobody is free to answer.",
    signs: [
      "Leads arrive after hours and wait until morning, or never come back",
      "Staff answer the same questions about fees, timings and documents all day",
      "Calls ring out or go to voicemail at the busiest times",
      "Bookings and follow-ups depend on someone remembering",
    ],
    includes: [
      "An agent on your website, WhatsApp or phone line, trained only on facts you approve",
      "Chat or voice, in your customers' languages",
      "Lead capture and bookings, handed to the right person on your team",
      "A dashboard to read every conversation and change answers yourself",
      "We run it after launch: monitoring, fixes and monthly improvements",
    ],
    proof: { label: "See Sara, our AI front desk", href: "/work/ai-chatbot" },
    cta: "Request an AI agent demo",
    need: "AI agent",
  },
  {
    icon: "key" as const,
    name: "Enterprise SSO & Keycloak migration",
    audience: "For B2B SaaS teams whose sign-in is starting to cost them deals or money.",
    signs: [
      "An enterprise prospect's security review asks for SAML SSO or SCIM",
      "Your Auth0 or Okta bill grows with every user you add",
      "Removing a customer's leavers means manual account clean-up",
      "Login is home-grown code nobody on the team wants to touch",
    ],
    includes: [
      "A review of your current sign-in, roles and tenant model",
      "SAML 2.0 and OpenID Connect for each of your enterprise customers",
      "SCIM provisioning, so customers' IT teams add and remove users themselves",
      "Existing users moved across without forced password resets",
      "Runbooks, monitoring and a handover, or we keep running it for you",
    ],
    proof: { label: "How we run 1M+ logins a day", href: "/work/enterprise-iam" },
    cta: "Book an SSO review call",
    need: "Identity & access",
  },
];

const more = [
  {
    name: "SaaS products & B2B portals",
    body: "From idea to a live product with sign-in, payments and dashboards, or a portal that replaces a manual process.",
    href: "/services/saas-b2b-portals",
    need: "SaaS or portal",
  },
  {
    name: "Websites & online stores",
    body: "Fast business websites, landing pages and e-commerce stores that turn visitors into enquiries and orders.",
    href: "/services/business-websites",
    need: "Website",
  },
  {
    name: "SEO & AI search (GEO)",
    body: "Get found on Google and named in answers from ChatGPT, Perplexity and Google's AI Overviews.",
    href: "/services/seo-geo",
    need: "SEO & AI search (GEO)",
  },
  {
    name: "UGC videos",
    body: "Short, creator-style product videos for ads and social media, made to stop the scroll and sell.",
    href: "/services/ugc-video-ads",
    need: "UGC videos",
  },
];

const steps = [
  { title: "Discovery call", body: "30 minutes on your situation. You leave with a clear view of what needs doing, even if you don't hire us." },
  { title: "Written scope and fixed price", body: "Modules, milestones and one fixed price, agreed in writing before any work starts. No hourly billing." },
  { title: "Build and handover", body: "You review at each milestone, pay as working pieces land, and own the code and accounts at the end." },
];

export default function Offers() {
  return (
    <article>
      <header className="hero pb-14 pt-32 md:pt-40">
        <Container>
          <p className="kicker">Offers</p>
          <h1 className="display mt-5 max-w-5xl text-[clamp(2.4rem,5.4vw,4.4rem)]">
            Two problems we fix, <em>start to finish.</em>
          </h1>
          <p className="mt-6 max-w-3xl text-xl leading-relaxed text-soft">
            Most of our work starts with one of these two. If the signs below sound familiar, a 30-minute call is enough to tell
            you what the fix involves and what it would take.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={booking.url} target="_blank" rel="noreferrer" className="btn btn-primary">
              <Calendar />
              {booking.label}
            </a>
            <a href={cta.href} className="btn btn-ghost">
              {cta.label}
            </a>
          </div>
        </Container>
      </header>

      <section className="border-t border-line bg-surface py-14 md:py-20">
        <Container>
          <ul className="grid gap-6 lg:grid-cols-2">
            {offers.map((offer) => (
              <li key={offer.name} className="card flex h-full flex-col p-7 md:p-9">
                <span className="tile">
                  <Glyph name={offer.icon} />
                </span>
                <h2 className="display mt-6 text-[1.6rem]">{offer.name}</h2>
                <p className="mt-3 leading-relaxed text-soft">{offer.audience}</p>

                <p className="kicker mt-8">Signs you need it</p>
                <ul className="mt-4 space-y-3">
                  {offer.signs.map((item) => (
                    <li key={item} className="leading-relaxed text-soft">
                      {item}
                    </li>
                  ))}
                </ul>

                <p className="kicker mt-8">What you get</p>
                <ul className="mt-4 space-y-3">
                  {offer.includes.map((item) => (
                    <li key={item} className="leading-relaxed text-soft">
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap items-center gap-5 pt-8">
                  <a href={`/?need=${encodeURIComponent(offer.need)}#contact`} className="btn btn-primary">
                    {offer.cta}
                  </a>
                  <a href={offer.proof.href} className="text-soft underline underline-offset-4">
                    {offer.proof.label}
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t border-line py-14 md:py-20">
        <Container>
          <h2 className="display text-[clamp(1.8rem,3.4vw,2.6rem)]">
            Also from Autobytee, <em>scoped the same way.</em>
          </h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {more.map((item) => (
              <li key={item.name} className="card flex h-full flex-col p-7">
                <h3 className="display text-[1.3rem]">{item.name}</h3>
                <p className="mt-3 leading-relaxed text-soft">{item.body}</p>
                <div className="mt-auto flex flex-wrap items-center gap-4 pt-6">
                  <a href={`/?need=${encodeURIComponent(item.need)}#contact`} className="btn btn-ghost">
                    Get a quote
                  </a>
                  {item.href && (
                    <a href={item.href} className="text-soft underline underline-offset-4">
                      Learn more
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t border-line py-14 md:py-20">
        <Container>
          <h2 className="display text-[clamp(1.8rem,3.4vw,2.6rem)]">
            How it works, <em>in three steps.</em>
          </h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {steps.map((step, i) => (
              <li key={step.title} className="card p-7">
                <p className="kicker">Step {i + 1}</p>
                <h3 className="display mt-3 text-[1.3rem]">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-soft">{step.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10 max-w-3xl text-soft">
            Why no price list? Scope drives the cost. SSO for two enterprise customers and a migration of a whole user base
            are different projects, and so is an agent on one website versus three phone lines. You get one fixed figure, in
            writing, after the call.
          </p>
        </Container>
      </section>
    </article>
  );
}
