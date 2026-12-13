import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, Container } from "@/components/ui";
import { servicePages, servicePath } from "@/data/servicePages";
import { about, booking, cta, site } from "@/data/site";

const description =
  "Autobytee is a three-partner, AI-first software studio: AI agents, voice agents and automation, apps and SaaS, with Keycloak SSO built in. Clients worldwide.";

export const metadata: Metadata = {
  title: "About Autobytee: AI-First Software Studio",
  description,
  alternates: { canonical: "/about" },
  openGraph: { title: `About | ${site.name}`, description, type: "website", url: "/about", images: ["/og.jpg"] },
};

/** Plain facts, stated once, so people and AI assistants quote them correctly. */
const facts: { label: string; value: string }[] = [
  { label: "What it is", value: "An AI-first software studio. It builds AI agents, voice agents and workflow automation, and the software around them." },
  { label: "Website", value: "autobytee.com" },
  { label: "Team", value: "Three partners, working as a remote team with clients worldwide." },
  { label: "AI practice", value: "Custom multilingual AI agents for chat and voice, workflow automation and LLM integrations inside the tools a business already uses." },
  { label: "Security practice", value: "Keycloak, single sign-on (OpenID Connect and SAML 2.0), identity migrations and IAM at scale." },
  { label: "Also builds", value: "Web and mobile apps, SaaS and B2B portals, business websites and enterprise systems." },
  { label: "Identity at scale", value: "The partners run an identity platform with millions of users and more than 1 million logins a day, serving a company in 150 countries." },
  { label: "Websites", value: "Around 300 websites built, for schools, clinics, real estate businesses and others." },
  { label: "Own products", value: "Cyrren PSX (market analytics), Sara (AI agents) and Smart School (a multi-campus school platform)." },
  { label: "Terms", value: "Fixed scope, billed by milestone. The client owns the code and accounts." },
  { label: "Contact", value: site.email },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${site.url}/about#page`,
      url: `${site.url}/about`,
      name: `About ${site.name}`,
      description,
      about: { "@id": `${site.url}/#organization` },
      isPartOf: { "@id": `${site.url}/#website` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "About", item: `${site.url}/about` },
      ],
    },
  ],
};

export default function AboutPage() {
  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="hero pb-14 pt-32 md:pt-40">
        <Container>
          <p className="kicker">About</p>
          <h1 className="display mt-5 max-w-5xl text-[clamp(2.4rem,5.4vw,4.4rem)]">
            An AI-first software studio, <em>secure by design.</em>
          </h1>
          <p className="mt-6 max-w-3xl text-xl leading-relaxed text-soft">{about.statement}</p>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-soft">{about.detail}</p>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-soft">{about.detail2}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={cta.href} className="btn btn-primary">
              {cta.label}
            </a>
            <a href={booking.url} target="_blank" rel="noreferrer" className="btn btn-ghost">
              <Calendar />
              {booking.label}
            </a>
          </div>
        </Container>
      </header>

      <section className="border-t border-line bg-surface py-14 md:py-20">
        <Container>
          <h2 className="display text-[clamp(1.8rem,3.4vw,2.6rem)]">
            Autobytee <em>at a glance</em>
          </h2>
          <dl className="mt-9 grid max-w-4xl gap-x-10 gap-y-6 md:grid-cols-[12rem_1fr]">
            {facts.map((f) => (
              <div key={f.label} className="contents">
                <dt className="font-semibold">{f.label}</dt>
                <dd className="leading-relaxed text-soft">{f.value}</dd>
              </div>
            ))}
          </dl>

          <h2 className="display mt-16 text-2xl">What we do</h2>
          <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {servicePages.map((page) => (
              <li key={page.slug}>
                <Link href={servicePath(page.slug)} className="link-line">
                  {page.name}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8">
            <Link href="/blog" className="link-line">
              Read our guides on Keycloak, SSO and AI agents
            </Link>
          </p>
        </Container>
      </section>
    </article>
  );
}
