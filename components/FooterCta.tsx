import { projects } from "@/data/projects";
import { assurances, cta, isSet, nav, services, site } from "@/data/site";
import { CopyEmailButton } from "./CopyEmailButton";
import { Reveal } from "./Reveal";
import { ArrowUpRight, Assurances, Container, Logo } from "./ui";

/** Our own live products, one per address. */
const products = projects.filter(
  (project, i, all) => project.links.live && all.findIndex((p) => p.links.live === project.links.live) === i,
);

const columnTitle = "text-sm font-semibold text-fg";
const columnLink = "link-line text-soft";

/** Closing call to action, then the footer. Both sit in the dark scope. */
export function FooterCta() {
  const socials = [
    { label: "LinkedIn", href: site.links.linkedin },
    { label: "Instagram", href: site.links.instagram },
    { label: "GitHub", href: site.links.github },
  ].filter((s) => isSet(s.href));

  return (
    <div className="tone-dark bg-ground">
      <section id="contact" tabIndex={-1} className="hero-panel py-20 md:py-28">
        <Container>
          <Reveal>
            <h2 className="font-display max-w-4xl text-balance text-[clamp(2.5rem,6.4vw,5.25rem)] font-semibold leading-[1.0]">
              Tell us what you need built.
            </h2>
          </Reveal>
          <Reveal index={1}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-soft sm:text-xl">
              We reply with a clear plan, a timeline and a fixed price.
            </p>
          </Reveal>
          <Reveal index={2} className="mt-9 flex flex-wrap items-center gap-3">
            <a href={cta.href} className="btn btn-primary">
              {cta.label}
            </a>
            <CopyEmailButton email={site.email} />
          </Reveal>
          <Reveal index={3} className="mt-9">
            <Assurances items={assurances} />
          </Reveal>
        </Container>
      </section>

      <footer className="border-t border-line">
        <Container>
          <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-10 lg:py-20">
            <div>
              <a href="#top" className="inline-flex items-center gap-2.5" aria-label={`${site.name}, back to top`}>
                <Logo />
                <span className="font-display text-xl font-semibold">autobytee</span>
              </a>
              <p className="mt-5 max-w-xs leading-relaxed text-soft">
                A software and AI studio. Fixed scope, billed by milestone, and you own what we build.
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
    </div>
  );
}
