import { businessPages, featurePages, pagePath } from "@/data/sitePages";
import Link from "next/link";
import { isSet, nav, signInLink, site, startCta } from "@/data/site";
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
  ].filter((item) => isSet(item.href));

  const column = "space-y-3 text-[0.95rem] text-soft";
  const link = "transition-colors hover:text-fg";

  return (
    <footer className="border-t border-line bg-ground pb-10 pt-14 md:pt-16">
      <Container>
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-[0.8fr_1.5fr_1fr_0.9fr_1.3fr] lg:gap-6 xl:grid-cols-[1.25fr_0.8fr_1.3fr_1fr_0.9fr_1.3fr] xl:gap-8">
          <div className="sm:col-span-2 md:col-span-3 lg:col-span-5 xl:col-span-1">
            <Link href="/" prefetch={false} aria-label={`${site.name} home`} className="inline-block rounded-lg">
              <Wordmark />
            </Link>
            <p className="mt-5 max-w-sm leading-relaxed text-soft">
              An online app to find, answer and keep your customers.
            </p>
            <a href={startCta.href} className="btn btn-sm btn-primary mt-7">
              {startCta.label}
            </a>
            <p className="mt-3 text-sm text-soft">
              Already have a business?{" "}
              <a href={signInLink.href} className="underline underline-offset-2 hover:text-fg">{signInLink.label}</a>
            </p>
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
                <a href={startCta.href} className={link}>
                  {startCta.label}
                </a>
              </li>
              <li>
                <a href={signInLink.href} className={link}>
                  {signInLink.label}
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Features">
            <h2 className="font-semibold">Features</h2>
            <ul className={`mt-5 ${column}`}>
              {featurePages.map((f) => (
                <li key={f.slug}>
                  <Link href={pagePath(f)} className={`${link} xl:whitespace-nowrap`}>
                    {f.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="For your business">
            <h2 className="font-semibold">For your business</h2>
            <ul className={`mt-5 ${column}`}>
              {businessPages.map((f) => (
                <li key={f.slug}>
                  <Link href={pagePath(f)} className={`${link} xl:whitespace-nowrap`}>
                    {f.name}
                  </Link>
                </li>
              ))}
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
                <a href={`mailto:${site.email}`} className={`whitespace-nowrap ${link}`}>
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

        <div className="mt-12 border-t border-line pt-7 text-sm text-soft">
          <p>
            © {site.copyrightYear} {site.name}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
