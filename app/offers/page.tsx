import type { Metadata } from "next";
import { Calendar, Container, Glyph } from "@/components/ui";
import { booking, cta, site } from "@/data/site";

const description =
  "Two ways to start with Autobytee: a fixed-price SSO and Keycloak migration for B2B SaaS, or a managed AI agent for chat and voice. Clear scope, clear starting prices.";

export const metadata: Metadata = {
  title: "Offers: SSO & Keycloak Migration, Managed AI Agents",
  description,
  alternates: { canonical: "/offers" },
  openGraph: { title: `Offers | ${site.name}`, description, type: "website", url: "/offers", images: ["/og.jpg"] },
};

const offers = [
  {
    icon: "key" as const,
    name: "SSO & Keycloak migration",
    audience: "For B2B SaaS teams whose enterprise customers are asking for SSO, or who want to leave Auth0, Okta or a home-grown login.",
    price: "From $8,000",
    after: "Optional operations retainer from $2,000 a month",
    includes: [
      "Review of your current sign-in, roles and tenant model",
      "SAML 2.0 and OpenID Connect set up for your enterprise customers",
      "SCIM provisioning and per-customer organizations where needed",
      "Migration of existing users without forcing password resets",
      "Runbooks, monitoring and a handover to your team",
    ],
    cta: "Book an SSO review call",
    need: "Identity & access",
  },
  {
    icon: "chat" as const,
    name: "Managed AI agent",
    audience: "For businesses that want an assistant on WhatsApp, their website or the phone, without running it themselves.",
    price: "From $2,000 setup",
    after: "Then from $800 a month, managed by us",
    includes: [
      "Agent built on your own documents, prices and rules",
      "Chat or voice, in your customers' languages",
      "Lead capture, bookings and hand-over to your staff",
      "A dashboard to read conversations and improve answers",
      "We run it: monitoring, fixes and monthly improvements",
    ],
    cta: "Request an AI agent demo",
    need: "AI agent",
  },
];

const steps = [
  { title: "Discovery call", body: "30 minutes on your situation. You leave with a clear view of scope, even if you do not hire us." },
  { title: "Fixed scope and price", body: "A written scope with a fixed price, billed by milestone. No open-ended hourly billing." },
  { title: "Build and handover", body: "We build, you review at each milestone, and you own the code and accounts at the end." },
];

export default function Offers() {
  return (
    <article>
      <header className="hero pb-14 pt-32 md:pt-40">
        <Container>
          <p className="kicker">Offers</p>
          <h1 className="display mt-5 max-w-5xl text-[clamp(2.4rem,5.4vw,4.4rem)]">
            Two clear ways to start, <em>with the price up front.</em>
          </h1>
          <p className="mt-6 max-w-3xl text-xl leading-relaxed text-soft">
            Most projects start with one of these. Each has a fixed scope and a starting price, so you know what you are buying
            before the first call. Larger or custom work is quoted after a short conversation.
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
                <p className="display mt-6 text-[2rem]">{offer.price}</p>
                <p className="mt-1 text-soft">{offer.after}</p>
                <ul className="mt-6 space-y-3">
                  {offer.includes.map((item) => (
                    <li key={item} className="leading-relaxed text-soft">
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-8">
                  <a href={`/?need=${encodeURIComponent(offer.need)}#contact`} className="btn btn-primary">
                    {offer.cta}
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
            Prices are starting points in US dollars and depend on scope. The exact figure is in your written quote.
          </p>
        </Container>
      </section>
    </article>
  );
}
