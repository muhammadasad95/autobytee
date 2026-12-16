import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Check, Container, Glyph, Plus } from "@/components/ui";
import { LiveDemo } from "@/components/LiveDemo";
import { projects } from "@/data/projects";
import { servicePage, servicePages, servicePath } from "@/data/servicePages";
import { assurances, booking, site } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = servicePage(slug);
  if (!page) return {};
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: servicePath(page.slug) },
    openGraph: {
      title: `${page.metaTitle} | ${site.name}`,
      description: page.metaDescription,
      type: "website",
      url: servicePath(page.slug),
      images: ["/og.jpg"],
    },
  };
}

export default async function ServicePageView({ params }: Props) {
  const { slug } = await params;
  const page = servicePage(slug);
  if (!page) notFound();

  const url = `${site.url}${servicePath(page.slug)}`;
  const quote = `/?need=${encodeURIComponent(page.need)}#contact`;
  const work = page.work.map((s) => projects.find((p) => p.slug === s)).filter((p) => p !== undefined);
  const others = servicePages.filter((p) => p.slug !== page.slug);

  /** Structured data: the service, where it sits in the site, and its FAQ. */
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: page.name,
        serviceType: page.name,
        description: page.metaDescription,
        url,
        areaServed: "Worldwide",
        provider: { "@id": `${site.url}/#organization` },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: page.name,
          itemListElement: page.deliverables.map((d) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: d.title, description: d.body },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services` },
          { "@type": "ListItem", position: 3, name: page.name, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: page.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="hero pb-14 pt-32 md:pt-40">
        <Container>
          <nav aria-label="Breadcrumb" className="text-sm text-soft">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="link-line">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/services" className="link-line">
                  Services
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-fg">
                {page.name}
              </li>
            </ol>
          </nav>

          <p className="chip mt-8">
            <Glyph name={page.icon} className="h-4 w-4 text-coral" />
            {page.name}
          </p>
          <h1 className="display mt-6 max-w-5xl text-[clamp(2.3rem,5.2vw,4.3rem)]">
            {page.h1} <em>{page.accent}</em>
          </h1>
          <p className="mt-6 max-w-3xl text-xl leading-relaxed text-soft md:text-2xl">{page.intro}</p>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-soft">{page.detail}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href={quote} className="btn btn-primary">
              {page.ctaLabel}
            </a>
            <a href={booking.url} target="_blank" rel="noreferrer" className="btn btn-ghost">
              <Calendar />
              {booking.label}
            </a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-soft">
            {assurances.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-coral" />
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </header>

      {page.liveDemo && (
        <section className="border-t border-line py-14 md:py-20">
          <Container>
            <h2 className="display text-[clamp(1.8rem,3.4vw,2.6rem)]">
              Try Sara <em>yourself</em>
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-soft">{page.liveDemo.line}</p>
            <LiveDemo src={page.liveDemo.src} poster={page.liveDemo.poster} title={page.liveDemo.title} />
          </Container>
        </section>
      )}

      {page.demo && (
        <section className="border-t border-line py-14 md:py-20">
          <Container>
            <h2 className="display text-[clamp(1.8rem,3.4vw,2.6rem)]">
              Watch it <em>work</em>
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-soft">{page.demo.line}</p>
            <video
              controls
              playsInline
              preload="none"
              poster={page.demo.poster}
              width={1280}
              height={720}
              aria-label={page.demo.alt}
              className="mt-9 h-auto w-full max-w-5xl rounded-2xl border border-line-mid bg-black"
            >
              <source src={page.demo.src} type="video/mp4" />
            </video>
          </Container>
        </section>
      )}

      {page.need === "Identity & access" && page.slug !== "atlassian-forge-migration" && (
        <section className="border-t border-line py-10">
          <Container>
            <p className="max-w-3xl text-lg leading-relaxed text-soft">
              Not sure what a larger buyer will ask for?{" "}
              <Link href="/tools/enterprise-readiness-checker" className="link-line text-fg">
                Take the free 10-question readiness check
              </Link>
              .
            </p>
          </Container>
        </section>
      )}

      <section className="border-t border-line bg-surface py-14 md:py-20">
        <Container>
          <h2 className="display text-[clamp(1.8rem,3.4vw,2.6rem)]">
            What we <em>deliver</em>
          </h2>
          <ul className="mt-9 grid gap-x-10 gap-y-8 md:grid-cols-2 xl:grid-cols-3">
            {page.deliverables.map((item) => (
              <li key={item.title} className="flex gap-3">
                <span className="tick mt-0.5">
                  <Check className="h-3 w-3" />
                </span>
                <div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-soft">{item.body}</p>
                </div>
              </li>
            ))}
          </ul>

          {page.proof && (
            <div className="mt-12 flex flex-col gap-5 rounded-2xl border border-line-mid bg-ground/60 p-6 sm:flex-row sm:items-center sm:gap-8 md:p-7">
              <p className="flex-none">
                <span className="display block text-6xl text-coral md:text-7xl">{page.proof.figure}</span>
                <span className="mt-1 block max-w-[12rem] text-sm text-soft">{page.proof.label}</span>
              </p>
              <p className="text-lg leading-relaxed sm:border-l sm:border-line sm:pl-8">{page.proof.line}</p>
            </div>
          )}
        </Container>
      </section>

      {page.codeSample && (
        <section className="border-t border-line py-14 md:py-20">
          <Container>
            <h2 className="display text-[clamp(1.8rem,3.4vw,2.6rem)]">
              Before and <em>after</em>
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-soft">{page.codeSample.line}</p>
            <div className="mt-9 grid gap-5 lg:grid-cols-2">
              {[page.codeSample.before, page.codeSample.after].map((sample) => (
                <figure key={sample.title} className="card min-w-0 p-6">
                  <figcaption className="font-semibold">{sample.title}</figcaption>
                  <pre tabIndex={0} aria-label={sample.title} className="mt-4 overflow-x-auto font-mono text-sm leading-relaxed">
                    <code>{sample.code}</code>
                  </pre>
                </figure>
              ))}
            </div>
            <p className="mt-6 max-w-3xl leading-relaxed text-soft">{page.codeSample.note}</p>
          </Container>
        </section>
      )}

      {page.samples && page.samples.length > 0 && (
        <section className="border-t border-line py-14 md:py-20">
          <Container>
            <h2 className="display text-[clamp(1.8rem,3.4vw,2.6rem)]">
              Sample <em>videos</em>
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-soft">
              Ads we made for our own products. Tap to play.
            </p>
            <ul className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {page.samples.map((v) => (
                <li key={v.src} className="card overflow-hidden">
                  <video
                    src={v.src}
                    poster={v.poster}
                    controls
                    muted
                    playsInline
                    preload="none"
                    className="block aspect-[9/16] w-full bg-black object-cover"
                    aria-label={`${v.title}: ${v.caption}`}
                  />
                  <div className="p-6">
                    <h3 className="display text-xl">{v.title}</h3>
                    <p className="mt-2 leading-relaxed text-soft">{v.caption}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <section className="border-t border-line py-14 md:py-20">
        <Container>
          <h2 className="display text-[clamp(1.8rem,3.4vw,2.6rem)]">
            Who it is <em>for</em>
          </h2>
          <ul className="mt-9 grid gap-5 md:grid-cols-3">
            {page.fits.map((item) => (
              <li key={item.title} className="card p-7">
                <h3 className="display text-xl">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-soft">{item.body}</p>
              </li>
            ))}
          </ul>

          <h2 className="display mt-16 text-2xl">Built with</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {page.stack.map((item) => (
              <li key={item} className="tag">
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {work.length > 0 && (
        <section className="border-t border-line bg-surface py-14 md:py-20">
          <Container>
            <h2 className="display text-[clamp(1.8rem,3.4vw,2.6rem)]">
              Related <em>work</em>
            </h2>
            <ul className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {work.map((project) => (
                <li key={project.slug}>
                  <Link href={`/work/${project.slug}`} className="lift group card flex h-full flex-col p-7">
                    <span className="display text-xl">{project.title}</span>
                    <span className="mt-3 leading-relaxed text-soft">{project.tagline}</span>
                    <span className="mt-auto flex items-center gap-2 pt-6 text-sm font-semibold text-coral">
                      Read the case study
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <section className="border-t border-line py-14 md:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <h2 className="display text-[clamp(1.8rem,3.4vw,2.6rem)]">
              Common <em>questions</em>
            </h2>
            <div className="space-y-3">
              {page.faqs.map((item, i) => (
                <details key={item.q} name="faq" open={i === 0} className="faq faq-card">
                  <summary className="flex items-center justify-between gap-6 px-5 py-5 md:px-7">
                    <h3 className="display text-lg md:text-[1.3rem]">{item.q}</h3>
                    <span className="mark grid h-10 w-10 flex-none place-items-center rounded-xl border border-line-strong">
                      <Plus />
                    </span>
                  </summary>
                  <p className="max-w-2xl px-5 pb-6 text-lg leading-relaxed text-soft md:px-7">{item.a}</p>
                </details>
              ))}
              {page.sources && (
                <p className="px-5 pt-4 text-sm leading-relaxed text-soft md:px-7">
                  Sources:{" "}
                  {page.sources.map((source, i) => (
                    <span key={source.href}>
                      {i > 0 && "; "}
                      <a href={source.href} target="_blank" rel="noreferrer" className="link-line">
                        {source.label}
                      </a>
                    </span>
                  ))}
                </p>
              )}
            </div>
          </div>
        </Container>
      </section>

      <section className="contact-band relative isolate overflow-clip border-t border-line py-14 md:py-20">
        <div aria-hidden="true" className="contact-rings" />
        <Container>
          <h2 className="display max-w-3xl text-[clamp(2.2rem,4.6vw,3.8rem)]">
            Tell us what you <em>need built.</em>
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-soft">
            We reply with a clear plan, a timeline and a fixed price. Nothing is owed until you approve a scope.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={quote} className="btn btn-primary">
              {page.ctaLabel}
            </a>
            <a href={booking.url} target="_blank" rel="noreferrer" className="btn btn-ghost">
              <Calendar />
              {booking.label}
            </a>
          </div>

          <h2 className="mt-16 font-semibold">Other services</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {others.map((other) => (
              <li key={other.slug}>
                <Link href={servicePath(other.slug)} className="tag transition-colors hover:text-fg">
                  {other.name}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/services" className="link-line mt-8 inline-flex items-center gap-2 text-sm">
            <ArrowLeft className="h-3.5 w-3.5" />
            All services
          </Link>
        </Container>
      </section>
    </article>
  );
}
