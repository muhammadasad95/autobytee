import type { CSSProperties } from "react";
import { projects } from "@/data/projects";
import { bookingHref, hero, services, site } from "@/data/site";
import { AmbientToggle } from "./ambient";
import { HeroWave } from "./HeroWave";
import { LocalClock } from "./LocalClock";
import { Accent, ArrowUpRight, Container } from "./ui";

/** Live products, one entry per address (two case studies can share a site). */
const liveSites = [...new Set(projects.flatMap((p) => (p.links.live ? [p.links.live] : [])))];

/** Counted from the data files, so they stay true as the site is edited. */
const stats = [
  { value: services.length, label: "services, one team" },
  { value: projects.length, label: "projects in the portfolio" },
  { value: liveSites.length, label: "products live today" },
];

const step = (i: number) => ({ "--i": i }) as CSSProperties;

export function Hero() {
  return (
    <section id="top" className="hero relative isolate overflow-clip pb-6 pt-32 md:pt-36 lg:pt-40">
      <Container>
        <div className="rise grid items-end gap-x-10 gap-y-7 lg:grid-cols-12">
          <h1
            style={step(0)}
            className="font-display text-balance text-[clamp(2.6rem,6.4vw,5.5rem)] font-semibold leading-[1.02] lg:col-span-8"
          >
            {hero.headline} <Accent>{hero.accent}</Accent>
          </h1>
          <p style={step(1)} className="max-w-md text-pretty text-base leading-relaxed text-soft lg:col-span-4 lg:pb-3">
            {hero.sub}
          </p>

          <div style={step(2)} className="flex flex-wrap gap-3 lg:col-span-12">
            <a href={bookingHref} className="btn btn-primary">
              Request a proposal
            </a>
            <a href="#projects" className="btn btn-ghost">
              See our work
            </a>
          </div>

          {/* Proof in place of badges: the products we run, one tap away. */}
          <ul style={step(3)} className="flex flex-wrap gap-2.5 lg:col-span-12">
            <li className="pill gap-2 px-3.5 py-2 text-[0.82rem]">
              <span className="live-dot" />
              {site.availability}
            </li>
            {liveSites.map((url) => (
              <li key={url}>
                <a
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="pill gap-1.5 px-3.5 py-2 text-[0.82rem] transition-colors hover:border-accent hover:text-fg"
                >
                  <span className="text-faint">Live</span>
                  {new URL(url).hostname}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Stage: the 3D terrain, with the studio clock and the headline counts along the bottom edge. */}
        <div className="hero-stage relative mt-10 aspect-[4/5] w-full overflow-hidden rounded-[1.25rem] border border-line sm:aspect-[16/10] lg:mt-12 lg:aspect-[16/7.2]">
          <div aria-hidden="true" className="hero-rings absolute inset-0" />
          <div className="absolute inset-0">
            <HeroWave />
          </div>
          <div aria-hidden="true" className="hero-scrim absolute inset-x-0 bottom-0 h-1/2" />

          <AmbientToggle className="icon-btn absolute right-4 top-4 h-10 w-10 bg-ground/50 backdrop-blur" />

          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-5 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-7">
            <p className="flex items-center gap-2.5 text-sm text-soft">
              <span className="live-dot" />
              <span>
                {site.location.label}, <LocalClock timeZone={site.location.timeZone} />
              </span>
            </p>

            <dl className="grid grid-cols-3 divide-x divide-line">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col px-4 first:pl-0 last:pr-0 sm:px-7">
                  <dt className="order-2 mt-1.5 max-w-[11ch] text-xs leading-snug text-soft sm:text-sm">{stat.label}</dt>
                  <dd className="font-display order-1 text-3xl font-semibold leading-none sm:text-4xl">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
