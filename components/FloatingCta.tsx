"use client";

import { useEffect, useState } from "react";
import { bookingHref } from "@/data/site";

/**
 * "Request a proposal" pill that rides along at the bottom of the screen.
 * It appears once the hero has scrolled away and steps aside again when the
 * closing call to action or the footer is on screen, where it would only
 * repeat the button beside it.
 */
export function FloatingCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    const ending = [document.getElementById("contact"), document.querySelector("body > footer")];
    const onScreen = new Set<Element>();

    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) onScreen.add(entry.target);
        else onScreen.delete(entry.target);
      }
      setShow(!!hero && !onScreen.has(hero) && !ending.some((el) => el && onScreen.has(el)));
    });
    [hero, ...ending].forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="float-cta" data-show={show}>
      <a href={bookingHref} className="btn btn-primary">
        Request a proposal
      </a>
    </div>
  );
}
