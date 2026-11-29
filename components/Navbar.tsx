import { bookingHref, nav, site } from "@/data/site";
import { Logo, Menu } from "./ui";

/** Floating dark pill, so it reads over both night and day sections. */
export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-4 z-40 px-4">
      <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between gap-4 rounded-full border border-white/10 bg-abyss/80 pl-5 pr-2 text-[#eaf0ff] shadow-[0_10px_40px_-12px_rgb(6_10_26/0.6)] backdrop-blur-xl">
        <a href="#top" className="flex items-center gap-2.5" aria-label={`${site.name}, home`}>
          <Logo />
          <span className="font-display text-xl font-semibold">autobytee</span>
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-full px-4 py-2 text-sm text-haze transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5">
          <a href={bookingHref} className="btn btn-volt hidden !py-2.5 !text-sm md:inline-flex">
            Request a proposal
          </a>
          <button
            type="button"
            popoverTarget="mobile-menu"
            aria-label="Open menu"
            className="grid h-10 w-10 place-items-center rounded-full bg-white/10 md:hidden"
          >
            <Menu />
          </button>
        </div>
      </div>

      <div id="mobile-menu" popover="auto" className="mobile-menu md:hidden">
        <nav aria-label="Mobile">
          <ul className="flex flex-col">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="block rounded-xl px-4 py-3 font-display text-2xl font-semibold">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a href={bookingHref} className="btn btn-volt mt-3 w-full">
            Request a proposal
          </a>
        </nav>
      </div>
    </header>
  );
}
