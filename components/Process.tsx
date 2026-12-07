"use client";

import { useRef, useState, type CSSProperties } from "react";
import { bookingHref, process } from "@/data/site";
import { Reveal } from "./Reveal";
import { usePinProgress } from "./usePinProgress";
import { Accent, ArrowRight, Container, Eyebrow, Heading } from "./ui";

/** When the card stack is live. Keep in step with ".ps-section" in globals.css. */
const PIN_QUERY = "(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)";

const STEPS = process.length - 1;
const two = (n: number) => String(n).padStart(2, "0");

/**
 * Process.
 * On large screens the section pins: the heading and a step index hold still
 * on the left while each step card slides up over the previous one on the
 * right. Everywhere else it is a simple numbered list of cards.
 */
export function Process() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { goTo } = usePinProgress(track, STEPS, PIN_QUERY, setActive);

  return (
    <section id="process" tabIndex={-1} className="bg-surface">
      <div ref={track} className="ps-section pin" style={{ "--steps": STEPS } as CSSProperties}>
        <div className="ps-stage py-24 md:py-32">
          <Container className="grid w-full gap-12 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-20">
            <Reveal>
              <Eyebrow>Process</Eyebrow>
              <Heading className="mt-5 lg:text-[clamp(2.1rem,3.6vw,3.25rem)]">
                From first call to a product that <Accent>keeps running.</Accent>
              </Heading>

              {/* Step index: shown only while the stack is pinned. */}
              <ol aria-label="Jump to a step" className="ps-index relative mt-8 flex-col gap-1 pl-5">
                <span aria-hidden="true" className="absolute inset-y-2 left-0 w-px bg-line">
                  <span className="ps-progress absolute inset-0 origin-top bg-accent" />
                </span>
                {process.map((step, i) => (
                  <li key={step.title}>
                    <button
                      type="button"
                      onClick={() => goTo(i)}
                      aria-current={i === active ? "step" : undefined}
                      className="flex w-full items-baseline gap-4 rounded-lg py-2 text-left text-faint transition-colors duration-300 hover:text-fg aria-[current=step]:text-fg"
                    >
                      <span className="font-display text-sm tabular-nums">{two(i + 1)}</span>
                      <span className="text-lg font-medium">{step.title}</span>
                    </button>
                  </li>
                ))}
              </ol>

              <a href={bookingHref} className="btn btn-ghost mt-8">
                Start your project
                <ArrowRight />
              </a>
            </Reveal>

            <ol className="ps-list">
              {process.map((step, i) => (
                <li
                  key={step.title}
                  className="ps-card card flex flex-col overflow-hidden p-7 sm:p-9"
                  style={{ "--i": i } as CSSProperties}
                >
                  <p className="flex items-center justify-between text-sm text-faint">
                    <span className="pill tabular-nums">
                      Step {i + 1} of {process.length}
                    </span>
                  </p>
                  <p aria-hidden="true" className="font-display mt-6 text-7xl font-semibold leading-none text-accent">
                    {two(i + 1)}
                  </p>
                  <h3 className="font-display mt-auto pt-8 text-3xl font-semibold leading-tight">{step.title}</h3>
                  <p className="mt-3 max-w-lg leading-relaxed text-soft">{step.body}</p>
                </li>
              ))}
            </ol>
          </Container>
        </div>
      </div>
    </section>
  );
}
