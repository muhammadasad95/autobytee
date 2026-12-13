import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Container, Glyph } from "@/components/ui";
import { servicePages, servicePath } from "@/data/servicePages";
import { booking, cta, site } from "@/data/site";

const description =
  "Custom AI agents, workflow automation, IAM and Keycloak consulting, web and mobile apps, SaaS and B2B portals, business websites and enterprise platforms.";

export const metadata: Metadata = {
  title: "AI, Software & IAM Development Services",
  description,
  alternates: { canonical: "/services" },
  openGraph: { title: `Services | ${site.name}`, description, type: "website", url: "/services", images: ["/og.jpg"] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ItemList",
      name: `${site.name} services`,
      itemListElement: servicePages.map((page, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: page.name,
        url: `${site.url}${servicePath(page.slug)}`,
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services` },
      ],
    },
  ],
};

export default function ServicesIndex() {
  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="hero pb-14 pt-32 md:pt-40">
        <Container>
          <p className="kicker">Services</p>
          <h1 className="display mt-5 max-w-5xl text-[clamp(2.4rem,5.4vw,4.4rem)]">
            AI, software and identity services, <em>from one team.</em>
          </h1>
          <p className="mt-6 max-w-3xl text-xl leading-relaxed text-soft">
            AI agents and automation lead our work. Around them we build apps, SaaS products, portals and websites, with identity
            and access management (Keycloak, SSO) as our security practice. Fixed scope, billed by milestone, and you own the code.
          </p>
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
          <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {servicePages.map((page) => (
              <li key={page.slug}>
                <Link href={servicePath(page.slug)} className="lift group card flex h-full flex-col p-7 md:p-8">
                  <span className="tile">
                    <Glyph name={page.icon} />
                  </span>
                  <h2 className="display mt-6 text-[1.45rem]">{page.name}</h2>
                  <p className="mt-3 leading-relaxed text-soft">{page.intro}</p>
                  <span className="mt-auto flex items-center gap-2 pt-6 text-sm font-semibold text-coral">
                    Explore {page.name}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </article>
  );
}
