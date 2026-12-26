import Link from "next/link";
import { isSet, nav, site, waitlistCta } from "@/data/site";
import { ArrowUpRight, Container, Wordmark } from "./ui";

/**
 * The product footer. It links only the product pages. The old studio pages
 * (services, work, blog, tools, about) stay online at their addresses and in
 * the sitemap, but are not linked from here on purpose.
 *
 * The business address: the footer carries none today (it was removed on
 * 2026-12-25, commit 6fc55f7, after the business was verified). Nothing here
 * changes that.
 */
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
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" prefetch={false} aria-label={`${site.name} home`} className="inline-block rounded-lg">
              <Wordmark />
            </Link>
            <p className="mt-5 max-w-sm leading-relaxed text-soft">
              Your website, posts, WhatsApp and ads in one simple place. No expert needed.
            </p>
            <a href={waitlistCta.href} className="btn btn-sm btn-primary mt-7">
              {waitlistCta.label}
            </a>
          </div>

          <nav aria-label="Product">
            <h2 className="font-semibold">Product</h2>
            <ul className={`mt-5 ${column}`}>
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={link}>
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={waitlistCta.href} className={link}>
                  {waitlistCta.label}
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Legal">
            <h2 className="font-semibold">Legal</h2>
            <ul className={`mt-5 ${column}`}>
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
              <li>
                <Link href="/refund" className={link}>
                  Refund Policy
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="font-semibold">Contact</h2>
            <ul className={`mt-5 ${column}`}>
              <li>
                <Link href="/contact" className={link}>
                  Contact us
                </Link>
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
          <p>Remote team, working with clients worldwide.</p>
        </div>
      </Container>
    </footer>
  );
}
