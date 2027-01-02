"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { nav, signInLink, site, startCta, startHref } from "@/data/site";
import { businessPages, featurePages, pagePath } from "@/data/sitePages";
import { Close, Menu, Wordmark } from "./ui";

/**
 * Floating header. The bar tightens once the page has scrolled, the link of
 * the section in view is marked, and on small screens the links move into a
 * full-screen native <dialog>.
 */
export function Navbar() {
  const [stuck, setStuck] = useState(false);
  const [current, setCurrent] = useState("");
  const pathname = usePathname();
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Every section is watched, so the mark clears over sections that have no link (proof, contact).
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section"));
    const watcher = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setCurrent(entry.target.id);
      },
      // A thin band a third of the way down: whichever section crosses it is "current".
      { rootMargin: "-35% 0px -64% 0px" },
    );
    sections.forEach((s) => watcher.observe(s));

    return () => {
      window.removeEventListener("scroll", onScroll);
      watcher.disconnect();
    };
  }, []);

  const close = () => menu.current?.close();

  return (
    <header className="site-header fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5" data-stuck={stuck || undefined}>
      <div className="nav-bar mx-auto flex h-16 max-w-[82rem] items-center gap-2 rounded-2xl pl-4 pr-2.5 sm:gap-6 sm:pl-5">
        <Link href="/" prefetch={false} aria-label={`${site.name} home`} className="rounded-lg">
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="ml-4 hidden items-center gap-7 lg:flex">
          {nav.map((item) =>
            item.label === "Features" ? (
              <div key={item.href} className="group relative">
                <a href={item.href} className="nav-link" aria-haspopup="true">{item.label}</a>
                <div className="invisible absolute left-1/2 top-full z-50 w-[34rem] -translate-x-1/2 pt-4 opacity-0 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <div className="grid grid-cols-2 gap-6 rounded-2xl border border-line-mid bg-white p-5 shadow-xl">
                    <div>
                      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-faint">Features</p>
                      <ul className="space-y-1">
                        {featurePages.map((f) => (
                          <li key={f.slug}><Link href={pagePath(f)} className="block rounded-lg px-2 py-1.5 text-base hover:bg-raised">{f.name}</Link></li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-faint">For your business</p>
                      <ul className="space-y-1">
                        {businessPages.map((f) => (
                          <li key={f.slug}><Link href={pagePath(f)} className="block rounded-lg px-2 py-1.5 text-base hover:bg-raised">{f.name}</Link></li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <a
                key={item.href}
                href={item.href}
                className="nav-link"
                aria-current={item.href === pathname || (item.href.includes("#") && pathname === "/" && current === item.href.split("#")[1]) ? "true" : undefined}
              >
                {item.label}
              </a>
            ),
          )}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <a href={signInLink.href} className="nav-link hidden px-2 text-sm sm:inline">{signInLink.label}</a>
          <a href={startHref(pathname)} className="btn btn-sm btn-primary max-[389px]:px-3">
            <span className="hidden sm:inline">{startCta.label}</span>
            <span className="sm:hidden">{startCta.short}</span>
          </a>
          <button
            type="button"
            className="icon-btn lg:hidden"
            aria-label="Open menu"
            aria-haspopup="dialog"
            onClick={() => menu.current?.showModal()}
          >
            <Menu />
          </button>
        </div>
      </div>

      <dialog ref={menu} className="menu" aria-label="Menu" data-lenis-prevent>
        <div className="flex h-[4.75rem] flex-none items-center justify-between px-5 pt-3">
          <Wordmark />
          <button type="button" className="icon-btn" aria-label="Close menu" onClick={close}>
            <Close />
          </button>
        </div>
        <nav aria-label="Menu" className="flex flex-1 flex-col justify-start gap-1 overflow-y-auto px-6 pt-2">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={close}
              className="display border-b border-line py-4 text-4xl"
            >
              {item.label}
            </a>
          ))}
          <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-faint">Features</p>
          <ul className="grid grid-cols-2 gap-x-4">
            {featurePages.map((f) => (
              <li key={f.slug}><Link href={pagePath(f)} onClick={close} className="block py-1.5 text-base">{f.name}</Link></li>
            ))}
          </ul>
          <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-faint">For your business</p>
          <ul className="grid grid-cols-2 gap-x-4">
            {businessPages.map((f) => (
              <li key={f.slug}><Link href={pagePath(f)} onClick={close} className="block py-1.5 text-base">{f.name}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-none flex-col gap-3 px-6 pb-8 pt-6">
          <a href={startHref(pathname)} onClick={close} className="btn btn-primary">
            {startCta.label}
          </a>
          <a href={signInLink.href} onClick={close} className="text-center text-sm underline underline-offset-2">Already have a business? {signInLink.label}</a>
        </div>
      </dialog>
    </header>
  );
}
