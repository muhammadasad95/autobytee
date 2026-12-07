import { projects } from "@/data/projects";
import { assurances, bookingHref, isSet, nav, services, site } from "@/data/site";
import { CopyEmailButton } from "./CopyEmailButton";
import { Reveal } from "./Reveal";
import { ArrowUpRight, Check, Container, Logo } from "./ui";

/** Our own live products, one per address. */
const products = projects.filter(
  (project, i, all) => project.links.live && all.findIndex((p) => p.links.live === project.links.live) === i,
);

const columnTitle = "text-sm font-semibold text-fg";
const columnLink = "link-line text-soft";

/** Closing call to action, then the footer. */
export function FooterCta() {
  const socials = [
    { label: "LinkedIn", href: site.links.linkedin },
    { label: "Instagram", href: site.links.instagram },
    { label: "GitHub", href: site.links.github },
  ].filter((s) => isSet(s.href));

  return (
    <>
      <section id="contact" tabIndex={-1} className="cta-band relative isolate overflow-clip py-24 md:py-32">
        {/* The logo's four bits, oversized and turning slowly behind the copy. */}
        <svg
          viewBox="0 0 32 32"
          aria-hidden="true"
          className="spin-slow pointer-events-none absolute -right-[12vw] top-1/2 -z-10 -mt-[26vw] h-[52vw] w-[52vw] text-ground opacity-20 md:-right-[6vw] md:-mt-[19vw] md:h-[38vw] md:w-[38vw]"
        >
          <rect x="2" y="2" width="12" height="12" rx="3.5" fill="currentColor" />
          <rect x="18" y="2" width="12" height="12" rx="3.5" fill="currentColor" />
          <rect x="2" y="18" width="12" height="12" rx="3.5" fill="currentColor" />
          <rect x="18" y="18" width="12" height="12" rx="3.5" fill="currentColor" fillOpacity="0.4" />
        </svg>

        <Container>
          <Reveal>
            <h2 className="font-display max-w-4xl text-balance text-[clamp(2.6rem,7vw,6rem)] font-semibold leading-[0.98]">
              Tell us what you want to build.
            </h2>
          </Reveal>
          <Reveal index={1}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed sm:text-xl">
              We reply with a clear plan, a timeline and a fixed price.
            </p>
          </Reveal>
          <Reveal index={2} className="mt-9 flex flex-wrap items-center gap-3">
            <a href={bookingHref} className="btn btn-primary">
              Request a proposal
            </a>
            <CopyEmailButton email={site.email} />
          </Reveal>
          <Reveal as="ul" index={3} className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium">
            {assurances.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-[var(--on-accent-secondary)] text-accent2">
                  <Check className="h-3 w-3" />
                </span>
                {item}
              </li>
            ))}
          </Reveal>
        </Container>
      </section>

      <footer className="bg-ground">
        <Container>
          <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-10 lg:py-20">
            <div>
              <a href="#top" className="inline-flex items-center gap-2.5" aria-label={`${site.name}, back to top`}>
                <Logo />
                <span className="font-display text-xl font-semibold">autobytee</span>
              </a>
              <p className="mt-5 max-w-xs leading-relaxed text-soft">
                A software studio building AI agents, websites, apps and SaaS products for businesses worldwide.
              </p>
              <a href={`mailto:${site.email}`} className="link-line mt-5 inline-block text-fg">
                {site.email}
              </a>
              {socials.length > 0 && (
                <ul className="mt-6 flex flex-wrap gap-2">
                  {socials.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                        className="pill gap-1 px-3.5 py-2 transition-colors hover:border-accent hover:text-fg"
                      >
                        {s.label} <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <nav aria-label="Services">
              <h2 className={columnTitle}>Services</h2>
              <ul className="mt-5 flex flex-col gap-3">
                {services.map((service) => (
                  <li key={service.title}>
                    <a href="#services" className={columnLink}>
                      {service.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Company">
              <h2 className={columnTitle}>Company</h2>
              <ul className="mt-5 flex flex-col gap-3">
                {nav.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className={columnLink}>
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#contact" className={columnLink}>
                    Contact
                  </a>
                </li>
              </ul>
            </nav>

            <nav aria-label="Products">
              <h2 className={columnTitle}>Products</h2>
              <ul className="mt-5 flex flex-col gap-3">
                {products.map((project) => (
                  <li key={project.slug}>
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noreferrer"
                      className={`${columnLink} inline-flex items-center gap-1`}
                    >
                      {project.title} <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="flex flex-col justify-between gap-3 border-t border-line py-7 text-sm text-soft sm:flex-row sm:items-center">
            <p>
              © {site.copyrightYear} {site.name}. All rights reserved.
            </p>
            <p className="flex items-center gap-2">
              <span className="live-dot" />
              {site.availability}
            </p>
          </div>
        </Container>
      </footer>
    </>
  );
}
