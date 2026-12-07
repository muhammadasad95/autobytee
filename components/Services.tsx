"use client";

import { useRef, useState, type CSSProperties } from "react";
import { bookingHref, services } from "@/data/site";
import { Reveal } from "./Reveal";
import { usePinProgress } from "./usePinProgress";
import { Accent, ArrowLeft, ArrowRight, ArrowUpRight, Container, Eyebrow, Heading, ServiceGlyph } from "./ui";

/** When the coverflow is live. Keep in step with ".cf-section" in globals.css. */
const PIN_QUERY = "(min-width: 768px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)";

/** Scroll steps between the first card and the last. */
const STEPS = services.length - 1;

const WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"];
const count = WORDS[services.length] ?? String(services.length);

/**
 * Services.
 * One list of cards, three presentations (the CSS decides, see "Services:
 * coverflow" in globals.css): a swipeable row on phones, a grid on larger
 * screens, and, when motion is welcome, a pinned stage where scrolling carries
 * the cards through a 3D coverflow.
 */
export function Services() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { goTo } = usePinProgress(track, STEPS, PIN_QUERY, setActive);

  return (
    <section id="services" tabIndex={-1} className="relative bg-ground pt-24 md:pt-32">
      <Container>
        <div className="grid items-end gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <Eyebrow>Services</Eyebrow>
            <Heading className="mt-5">
              {count} things <Accent>we build.</Accent>
            </Heading>
          </Reveal>
          <Reveal index={1} className="lg:justify-self-end">
            <p className="max-w-md text-lg leading-relaxed text-soft">
              Take one, or combine them. The same team designs, builds and supports all of it.
            </p>
          </Reveal>
        </div>
      </Container>

      {/* Tall track; its sticky stage is what stays on screen while the cards move. */}
      <div ref={track} className="cf-section pin" style={{ "--steps": STEPS } as CSSProperties}>
        <div className="cf-stage">
          <p aria-hidden="true" className="cf-ghost font-display">
            {services.map((service) => (
              <span key={service.title} className="mr-[0.6em]">
                {service.title}
              </span>
            ))}
          </p>

          <ul className="cf-list">
            {services.map((service, i) => (
              <li
                key={service.title}
                className="cf-card group"
                style={{ "--i": i } as CSSProperties}
                data-active={i === active ? "" : undefined}
                // A side card comes to the centre when clicked, or when its link is reached by keyboard.
                onClick={() => i !== active && goTo(i)}
                onFocus={() => goTo(i)}
              >
                <span className="tile">
                  <ServiceGlyph name={service.icon} />
                </span>
                <h3 className="font-display mt-7 text-[1.65rem] font-semibold leading-tight">{service.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-soft">{service.body}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {service.deliverables.map((item) => (
                    <li key={item} className="pill">
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  href={bookingHref}
                  className="mt-auto inline-flex items-center gap-1.5 self-start pt-6 text-sm font-semibold text-accent underline-offset-4 hover:underline"
                >
                  Ask about this
                  <span className="sr-only">: {service.title}</span>
                  <ArrowUpRight />
                </a>
              </li>
            ))}
          </ul>

          <Container className="cf-controls items-center gap-5">
            <button
              type="button"
              className="icon-btn"
              aria-label="Previous service"
              disabled={active === 0}
              onClick={() => goTo(active - 1)}
            >
              <ArrowLeft />
            </button>
            <p className="min-w-[14rem] text-sm text-soft">
              <span className="tabular-nums text-fg">
                {active + 1} of {services.length}
              </span>
              <span className="mx-2 text-faint">/</span>
              {services[active].title}
            </p>
            <div aria-hidden="true" className="h-0.5 flex-1 rounded-full bg-line">
              <div className="cf-progress h-0.5 origin-left rounded-full bg-accent" />
            </div>
            <button
              type="button"
              className="icon-btn"
              aria-label="Next service"
              disabled={active === STEPS}
              onClick={() => goTo(active + 1)}
            >
              <ArrowRight />
            </button>
          </Container>
        </div>
      </div>
    </section>
  );
}
