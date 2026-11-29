import { bookingHref, isSet, nav, site } from "@/data/site";
import { CopyEmailButton } from "./CopyEmailButton";
import { ArrowUpRight } from "./ui";

export function FooterCta() {
  const socials = [
    { label: "LinkedIn", href: site.links.linkedin },
    { label: "Instagram", href: site.links.instagram },
    { label: "GitHub", href: site.links.github },
  ].filter((s) => isSet(s.href));

  return (
    <footer id="contact" className="hero relative overflow-hidden text-[#eaf0ff]">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-10">
        <div className="py-24 sm:py-32">
          <h2 className="font-display max-w-4xl text-balance text-5xl font-semibold leading-[0.98] sm:text-7xl lg:text-8xl">
            Tell us what you want to build.
          </h2>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-haze sm:text-xl">
            We reply with a clear plan, a timeline and a fixed price.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href={bookingHref} className="btn btn-volt">
              Request a proposal
            </a>
            <CopyEmailButton email={site.email} />
          </div>
        </div>

        <div className="flex flex-col justify-between gap-5 border-t border-white/15 py-7 text-sm text-haze sm:flex-row sm:items-center">
          <p>
            © {site.copyrightYear} {site.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition-colors hover:text-white">
                  {item.label}
                </a>
              </li>
            ))}
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#eaf0ff] transition-colors hover:text-volt"
                >
                  {s.label} <ArrowUpRight />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Oversized wordmark, cropped by the page edge */}
      <p
        aria-hidden="true"
        className="font-display pointer-events-none -mb-[0.2em] select-none whitespace-nowrap text-center text-[23vw] font-semibold leading-[0.8] text-white/[0.07]"
      >
        autobytee
      </p>
    </footer>
  );
}
