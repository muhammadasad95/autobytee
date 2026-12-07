import type { CSSProperties } from "react";
import { assurances, cta, fixes, hero, sectors } from "@/data/site";
import { HeroVisual } from "./HeroVisual";
import { Reveal } from "./Reveal";
import { ArrowRight, Assurances, Container, Glyph } from "./ui";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

/**
 * Outcome headline, one action and its terms on the left; the 3D mesh of
 * agents and systems on the right. Below: the three problems we are hired for.
 */
export function Hero() {
  return (
    <section id="top" className="hero overflow-clip pb-20 pt-28 md:pb-24 md:pt-32 lg:pt-36">
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 -z-10" />
      <Container>
        <div className="grid items-center gap-x-8 gap-y-6 lg:grid-cols-[1.05fr_1fr]">
          <div className="rise">
            <p style={step(0)} className="eyebrow">
              Software &amp; AI studio
            </p>
            <h1
              style={step(1)}
              className="font-display mt-6 text-balance text-[clamp(2.5rem,5.4vw,4.6rem)] leading-[1.04]"
            >
              {hero.headline} <span className="text-accent">{hero.accent}</span>
            </h1>
            <p style={step(2)} className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-soft">
              {hero.sub}
            </p>
            <div style={step(3)} className="mt-9 flex flex-wrap gap-3">
              <a href={cta.href} className="btn btn-primary">
                {cta.label}
                <ArrowRight />
              </a>
              <a href="#projects" className="btn btn-ghost">
                See our work
              </a>
            </div>
            <div style={step(4)} className="mt-8">
              <Assurances items={assurances} />
            </div>
          </div>

          <HeroVisual />
        </div>

        {/* The problems we are hired to fix */}
        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:mt-20 md:grid-cols-3">
          {fixes.map((fix, i) => (
            <Reveal key={fix.problem} index={i} className="bg-surface p-7 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="tile h-9 w-9 rounded-lg">
                  <Glyph name={fix.icon} className="h-4 w-4" />
                </span>
                <p className="font-mono text-xs text-faint">{fix.problem}</p>
              </div>
              <h2 className="font-display mt-5 text-xl leading-snug">{fix.title}</h2>
              <p className="mt-3 leading-relaxed text-soft">{fix.body}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
          <p id="sectors-label" className="font-mono text-xs text-faint">
            Sectors we build for
          </p>
          <ul aria-labelledby="sectors-label" className="flex flex-wrap gap-2">
            {sectors.map((sector) => (
              <li key={sector} className="tag">
                {sector}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
