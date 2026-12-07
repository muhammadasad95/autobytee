"use client";

import { useEffect, useRef, useState } from "react";
import { milestones, process, terms } from "@/data/site";
import { onMotion } from "./motion";
import { Reveal } from "./Reveal";
import { Tilt } from "./Tilt";
import { Check, Glyph, Section, SectionHead } from "./ui";

/**
 * Four steps beside a ledger that stays in view (large screens). As each step
 * reaches the middle of the screen, the ledger shows which milestones are
 * delivered and billed by then. On small screens the ledger is left out and
 * each step carries its own billing line instead.
 */
export function Process() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const steps = Array.from(list.current?.children ?? []) as HTMLElement[];
    const watcher = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(steps.indexOf(entry.target as HTMLElement));
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    steps.forEach((step) => watcher.observe(step));

    // The progress bar follows the scroll exactly once GSAP is in.
    const off = onMotion(({ ScrollTrigger }) => {
      const trigger = ScrollTrigger.create({
        trigger: list.current,
        start: "top 55%",
        end: "bottom 55%",
        onUpdate: (self) => {
          if (bar.current) bar.current.style.scale = `${Math.max(0.04, self.progress).toFixed(3)} 1`;
        },
      });
      return () => trigger.kill();
    });

    return () => {
      watcher.disconnect();
      off();
    };
  }, []);

  // Without GSAP (reduced motion) the bar simply steps with the active milestone.
  useEffect(() => {
    if (!window.__abMotion && bar.current) bar.current.style.scale = `${(active + 1) / process.length} 1`;
  }, [active]);

  return (
    <Section id="process">
      <SectionHead
        kicker="How we work"
        title={
          <>
            Fixed scope. Clear milestones. <em>You own the result.</em>
          </>
        }
      >
        You know the total before work begins, and you pay as working pieces are delivered.
      </SectionHead>

      <div className="mt-10 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        {/* Ledger: example of how billing follows delivery */}
        <div className="hidden lg:block">
          <div className="card sticky top-28 p-7 shadow-[var(--shadow-deep)]" aria-hidden="true">
            <div className="flex items-center justify-between">
              <p className="font-display text-lg font-bold tracking-[-0.02em]">Project ledger</p>
              <span className="tag">Example</span>
            </div>
            <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-fg/[0.08]">
              <div
                ref={bar}
                className="h-full origin-left scale-x-[0.04] rounded-full bg-gradient-to-r from-accent to-coral"
              />
            </div>
            <ul className="mt-6 space-y-2.5">
              {milestones.map((name, i) => {
                const state = i < active ? "done" : i === active ? "now" : "next";
                return (
                  <li key={name} data-state={state} className="ledger-row flex items-center justify-between gap-4 rounded-xl border border-line px-4 py-3.5">
                    <span className="flex items-center gap-3 font-medium">
                      <span className="font-mono text-xs text-faint">M{i + 1}</span>
                      {name}
                    </span>
                    <span className={`flex items-center gap-1.5 text-sm ${state === "done" ? "text-mint" : state === "now" ? "text-fg" : "text-faint"}`}>
                      {state === "done" && <Check className="h-3.5 w-3.5" />}
                      {state === "done" ? "Delivered, billed" : state === "now" ? "In progress" : "Planned"}
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="mt-6 border-t border-line pt-5 leading-relaxed text-soft">{process[active].ledger}</p>
          </div>
        </div>

        <ol ref={list}>
          {process.map((step, i) => (
            <li
              key={step.title}
              data-active={i === active || undefined}
              className="step flex gap-5 border-t border-line py-8 first:border-t-0 first:pt-0 lg:gap-7 lg:py-9"
            >
              <span className="grid h-11 w-11 flex-none place-items-center rounded-xl border border-accent/50 font-mono text-sm text-coral">
                0{i + 1}
              </span>
              <div>
                <h3 className="display text-[1.7rem] md:text-[2rem]">{step.title}</h3>
                <p className="mt-3 max-w-xl text-lg leading-relaxed text-soft">{step.body}</p>
                <p className="mt-4 flex max-w-xl items-start gap-2.5 text-[0.95rem] lg:hidden">
                  <span className="tick mt-0.5">
                    <Check className="h-3 w-3" />
                  </span>
                  {step.ledger}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {terms.map((term, i) => (
          <Reveal key={term.title} index={i}>
            <Tilt max={6} className="lift group card h-full p-6">
              <span className="tile">
                <Glyph name={term.icon} />
              </span>
              <h3 className="display mt-5 text-xl">{term.title}</h3>
              <p className="mt-2.5 text-[0.95rem] leading-relaxed text-soft">{term.body}</p>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
