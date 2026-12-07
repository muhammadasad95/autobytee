"use client";

import { useEffect, useState } from "react";
import { whatsappUrl } from "@/data/site";
import { Chat } from "./ui";

/**
 * Round WhatsApp button in the corner. It appears once the hero has scrolled
 * away and steps aside while the contact section (which has its own WhatsApp
 * button) is on screen, so it never covers the form.
 */
export function WhatsAppFab() {
  const [past, setPast] = useState(false);
  const [atContact, setAtContact] = useState(false);

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const contact = document.getElementById("contact");
    const watcher = new IntersectionObserver(([entry]) => setAtContact(entry.isIntersecting), { rootMargin: "0px 0px -20% 0px" });
    if (contact) watcher.observe(contact);
    return () => {
      window.removeEventListener("scroll", onScroll);
      watcher.disconnect();
    };
  }, []);

  const show = past && !atContact;
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noreferrer"
      data-show={show || undefined}
      tabIndex={show ? 0 : -1}
      aria-hidden={show ? undefined : true}
      className="wa-fab fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-mint text-[#062218] shadow-[0_18px_40px_-14px_rgb(95_221_176/0.7)] transition-transform hover:scale-105 md:bottom-7 md:right-7"
    >
      <Chat className="h-6 w-6" />
      <span className="sr-only">Chat on WhatsApp (opens in a new tab)</span>
    </a>
  );
}
