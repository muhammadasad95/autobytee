import Link from "next/link";
import { servicePages, servicePath } from "@/data/servicePages";
import { booking, cta, isSet, nav, site } from "@/data/site";
import { ArrowUpRight, Container, Wordmark } from "./ui";

export function Footer() {
  const social = [
    { label: "LinkedIn", href: site.links.linkedin },
    { label: "Instagram", href: site.links.instagram },
    { label: "Facebook", href: site.links.facebook },
    { label: "GitHub", href: site.links.github },
  ].filter((item) => isSet(item.href));

  const column = "space-y-3 text-[0.95rem] text-soft";
  const link = "transition-colors hover:text-fg";

  return (
    <footer className="border-t border-line bg-ground pb-10 pt-14 md:pt-16">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_0.8fr_1fr]">
          <div>
            <Link href="/" prefetch={false} aria-label={`${site.name} home`} className="inline-block rounded-lg">
              <Wordmark />
            </Link>
            <p className="mt-5 max-w-sm leading-relaxed text-soft">
              An AI-first software studio: AI agents, automation, apps and SaaS, with secure sign-in built in. Fixed scope, billed by milestone, and you own what we build.
            </p>
            <a href={cta.href} className="btn btn-sm btn-primary mt-7">
              {cta.label}
            </a>
          </div>

          <nav aria-label="Services">
            <h2 className="font-semibold">Services</h2>
            <ul className={`mt-5 ${column}`}>
              {servicePages.map((page) => (
                <li key={page.slug}>
                  <Link href={servicePath(page.slug)} className={link}>
                    {page.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className={link}>
                  All services
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Company">
            <h2 className="font-semibold">Company</h2>
            <ul className={`mt-5 ${column}`}>
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={link}>
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <Link href="/about" className={link}>
                  About Autobytee
                </Link>
              </li>
              <li>
                <Link href="/blog" className={link}>
                  Guides
                </Link>
              </li>
              <li>
                <Link href="/tools/enterprise-readiness-checker" className={link}>
                  Enterprise readiness checker
                </Link>
              </li>
              <li>
                <Link href="/privacy" className={link}>
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className={link}>
                  Terms
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="font-semibold">Contact</h2>
            <ul className={`mt-5 ${column}`}>
              <li>
                <a href="/#contact" className={link}>
                  Scope request form
                </a>
              </li>
              <li>
                <a href={booking.url} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-1.5 ${link}`}>
                  {booking.label}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className={link}>
                  {site.email}
                </a>
              </li>
              {social.map((item) => (
                <li key={item.label}>
                  <a href={item.href} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-1.5 ${link}`}>
                    {item.label}
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-7 text-sm text-soft sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.copyrightYear} {site.name}. All rights reserved.
          </p>
          <div className="sm:text-right">
            <p>Remote team, working with clients worldwide.</p>
            <address className="mt-1 not-italic">{site.address.text}</address>
          </div>
        </div>
      </Container>
    </footer>
  );
}
