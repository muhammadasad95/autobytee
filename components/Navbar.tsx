"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cta, nav, site } from "@/data/site";
import { ArrowUpRight, Close, Logo, Menu } from "./ui";

/**
 * Floating header bar. The main call to action is always in it.
 *  - Desktop: links with a sliding underline; the link for the section on
 *    screen stays underlined (scrollspy).
 *  - Below `lg`: a menu button opens a panel that slides in from the right
 *    and can be swiped, tapped or Escaped away.
 */
export function Navbar() {
  const [active, setActive] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const drawerRef = useRef<HTMLDialogElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLElement>(null);

  /* Firmer background and a shadow once the page has moved. */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Scrollspy: the link whose section is crossing the middle of the screen is
     marked aria-current, which is also what the underline styles key on. The
     hero, the closing band and the footer belong to no link, so nothing is
     marked there. */
  useEffect(() => {
    const onScreen = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const href = `#${entry.target.id}`;
          if (entry.isIntersecting) onScreen.add(href);
          else onScreen.delete(href);
        }
        setActive(nav.find((item) => onScreen.has(item.href))?.href ?? null);
      },
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 },
    );
    document.querySelectorAll("main > [id]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  /* ----- Mobile menu -----
     The panel lives in a sideways scroller with two snap stops (see
     ".nav-drawer" in globals.css): scroll position 0 is closed, the far end is
     open. Opening and closing are therefore just scrolling, and a swipe on the
     panel is handled by the browser. */

  const closeDrawer = useCallback(() => {
    // Only scroll the panel away. The observer below closes the dialog once it
    // is fully off-screen, so the slide-out is seen.
    scrollerRef.current?.scrollTo({ left: 0, behavior: "auto" });
  }, []);

  const openDrawer = () => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    if (!drawer || !scroller) return;
    drawer.showModal(); // rest of the page becomes inert; Escape and focus return are built in
    setOpen(true);
    // "auto" follows the scroller's CSS scroll-behavior: smooth, or instant under reduced motion.
    scroller.scrollTo({ left: scroller.scrollWidth, behavior: "auto" });
  };

  useEffect(() => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!drawer || !scroller || !sheet) return;

    // "Closed" means not one pixel of the panel is left inside the dialog.
    const sliver = 1 / window.innerWidth;
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        if (entry && entry.intersectionRatio < sliver && drawer.open) drawer.close();
      },
      { root: drawer, threshold: [sliver, 1] },
    );
    io.observe(sheet);

    // Tap on the dimmed area.
    const onClick = (event: MouseEvent) => {
      if (!sheet.contains(event.target as Node)) closeDrawer();
    };
    // Escape: slide out instead of vanishing.
    const onCancel = (event: Event) => {
      if (event.cancelable) {
        event.preventDefault();
        closeDrawer();
      }
    };
    const onClose = () => {
      setOpen(false);
      drawer.style.removeProperty("--drawer-backdrop");
    };
    drawer.addEventListener("click", onClick);
    drawer.addEventListener("cancel", onCancel);
    drawer.addEventListener("close", onClose);

    // Browsers without scroll timelines: fade the dim from the scroll position by hand.
    const manualFade = !CSS.supports("animation-timeline: scroll()");
    const onScroll = () => {
      const width = sheet.offsetWidth; // 0 once the dialog has closed
      if (width) drawer.style.setProperty("--drawer-backdrop", String(scroller.scrollLeft / width));
    };
    if (manualFade) scroller.addEventListener("scroll", onScroll, { passive: true });

    // The menu only exists below `lg`; drop it if the window grows past that.
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => {
      if (wide.matches && drawer.open) drawer.close();
    };
    wide.addEventListener("change", onWide);

    return () => {
      io.disconnect();
      drawer.removeEventListener("click", onClick);
      drawer.removeEventListener("cancel", onCancel);
      drawer.removeEventListener("close", onClose);
      scroller.removeEventListener("scroll", onScroll);
      wide.removeEventListener("change", onWide);
    };
  }, [closeDrawer]);

  const current = (href: string) => (active === href ? "true" : undefined);

  return (
    <header className="site-header fixed inset-x-0 top-0 z-50 px-3 pt-3" data-scrolled={scrolled ? "" : undefined}>
      <div className="site-header-bar mx-auto flex h-16 w-full max-w-[84rem] items-center justify-between gap-4 rounded-2xl border border-line pl-4 pr-2.5 backdrop-blur-md md:h-[4.25rem] md:pl-5">
        <a href="#top" className="flex items-center gap-2.5" aria-label={`${site.name}, home`}>
          <Logo />
          <span className="font-display text-xl font-semibold">autobytee</span>
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="nav-link" aria-current={current(item.href)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <p className="hidden items-center gap-2 rounded-full border border-line px-3.5 py-2 text-[0.82rem] text-soft xl:flex">
            <span className="live-dot" />
            {site.availability}
          </p>
          <a href={cta.href} className="btn btn-primary px-4 py-3 text-sm sm:px-6">
            {/* Short label on phones so the bar never crowds. */}
            <span className="sm:hidden">{cta.short}</span>
            <span className="hidden sm:inline">{cta.label}</span>
          </a>
          <button
            type="button"
            className="icon-btn lg:hidden"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="nav-drawer"
            onClick={openDrawer}
          >
            <Menu />
          </button>
        </div>
      </div>

      <dialog ref={drawerRef} id="nav-drawer" className="nav-drawer" aria-label="Menu">
        <div ref={scrollerRef} className="nav-drawer-scroller">
          <nav ref={sheetRef} aria-label="Mobile" className="nav-drawer-sheet p-5">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2.5">
                <Logo />
                <span className="font-display text-xl font-semibold">autobytee</span>
              </span>
              {/* autoFocus reaches the HTML as the autofocus attribute, which is what a dialog looks for on open. */}
              <button type="button" autoFocus className="icon-btn" aria-label="Close menu" onClick={closeDrawer}>
                <Close />
              </button>
            </div>

            <ul className="mt-8 flex flex-col gap-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={closeDrawer}
                    aria-current={current(item.href)}
                    className="nav-drawer-link font-display text-2xl font-semibold"
                  >
                    {item.label}
                    <ArrowUpRight className="h-4 w-4 text-faint" />
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-auto flex flex-col gap-4 pt-10">
              <p className="flex items-center gap-2 text-sm text-soft">
                <span className="live-dot" />
                {site.availability}
              </p>
              <a href={cta.href} onClick={closeDrawer} className="btn btn-primary w-full">
                {cta.label}
              </a>
              <a href={`mailto:${site.email}`} className="text-center text-sm text-soft underline-offset-4 hover:underline">
                {site.email}
              </a>
            </div>
          </nav>
        </div>
      </dialog>
    </header>
  );
}
