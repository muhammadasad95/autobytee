import type { CSSProperties } from "react";
import { assurances, cta, fixes, hero, sectors } from "@/data/site";
import { Assurances, Container, Glyph } from "./ui";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

/**
 * Opens with the outcome, the one action we want, and the terms it comes with.
 * The dark panel then names the three problems we are hired to fix.
 */
export function Hero() {
  return (
    <section id="top" className="hero pb-16 pt-32 md:pb-20 md:pt-36 lg:pt-40">
      <Container className="rise">
        <div style={step(0)} className="grid items-end gap-x-10 gap-y-6 lg:grid-cols-12">
          <h1 className="font-display text-balance text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[1.03] lg:col-span-8">
            {hero.headline} <span className="text-accent">{hero.accent}</span>
          </h1>
          <p className="max-w-md text-pretty text-[1.05rem] leading-relaxed text-soft lg:col-span-4 lg:pb-2">{hero.sub}</p>
        </div>

        <div style={step(1)} className="mt-9 flex flex-wrap gap-3">
          <a href={cta.href} className="btn btn-primary">
            {cta.label}
          </a>
          <a href="#projects" className="btn btn-ghost">
            See our work
          </a>
        </div>

        <div style={step(2)} className="mt-7">
          <Assurances items={assurances} />
        </div>

        <div
          style={step(3)}
          className="tone-dark hero-panel mt-12 overflow-hidden rounded-[1.25rem] p-6 sm:p-9 lg:mt-14 lg:p-11"
        >
          <h2 className="eyebrow">What we fix</h2>
          <ul className="mt-8 grid gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-line">
            {fixes.map((fix) => (
              <li key={fix.problem} className="md:px-8 md:first:pl-0 md:last:pr-0">
                <Glyph name={fix.icon} className="h-6 w-6 text-accent" />
                <p className="mt-5 text-sm text-faint">{fix.problem}</p>
                <h3 className="font-display mt-1.5 text-2xl font-semibold leading-snug">{fix.title}</h3>
                <p className="mt-3 leading-relaxed text-soft">{fix.body}</p>
              </li>
            ))}
          </ul>
        </div>

        <div style={step(4)} className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-3">
          <p id="sectors-label" className="text-sm font-medium text-faint">
            Sectors we build for
          </p>
          <ul aria-labelledby="sectors-label" className="flex flex-wrap gap-2">
            {sectors.map((sector) => (
              <li key={sector} className="pill">
                {sector}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
