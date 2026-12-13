"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { booking, cta, nav, site } from "@/data/site";
import { Calendar, Close, Menu, Wordmark } from "./ui";

/**
 * Floating header. The bar tightens once the page has scrolled, the link of
 * the section in view is marked, and on small screens the links move into a
 * full-screen native <dialog>.
 */
export function Navbar() {
  const [stuck, setStuck] = useState(false);
  const [current, setCurrent] = useState("");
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
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link"
              aria-current={current === item.href.split("#")[1] ? "true" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <a href={booking.url} target="_blank" rel="noreferrer" className="btn btn-sm btn-ghost hidden md:inline-flex">
            <Calendar />
            {booking.short}
          </a>
          <a href={cta.href} className="btn btn-sm btn-primary max-[389px]:px-3">
            <span className="hidden sm:inline">{cta.label}</span>
            <span className="sm:hidden">{cta.short}</span>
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
        <nav aria-label="Menu" className="flex flex-1 flex-col justify-center gap-1 overflow-y-auto px-6">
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
        </nav>
        <div className="flex flex-none flex-col gap-3 px-6 pb-8 pt-6">
          <a href={cta.href} onClick={close} className="btn btn-primary">
            {cta.label}
          </a>
          <a href={booking.url} target="_blank" rel="noreferrer" className="btn btn-ghost">
            <Calendar />
            {booking.label}
          </a>
        </div>
      </dialog>
    </header>
  );
}
