import Link from "next/link";
import { projects } from "@/data/projects";
import { ownership, results, testimonials } from "@/data/site";
import { CountUp } from "./CountUp";
import { Reveal } from "./Reveal";
import { Tilt } from "./Tilt";
import { ArrowRight, ArrowUpRight, Check, Glyph, Section, SectionHead } from "./ui";

/**
 * Results: the headline numbers, client testimonials (once real ones are added
 * to data/site.ts), the ownership promise and the builds anyone can open.
 */
export function Results() {
  const live = projects.filter((p) => p.links.live);
  const metrics = [
    ...results,
    { value: live.length, suffix: "", label: "live builds you can open right now", source: "Open one", href: "/studio#live-builds" },
  ];

  return (
    <Section id="results" tone="surface">
      <SectionHead
        kicker="Results"
        title={
          <>
            Proof you can <em>check for yourself.</em>
          </>
        }
      >
        Every figure comes from a build on this site. We do not pad results or show sample data where real data belongs.
      </SectionHead>

      <Reveal as="ul" className="results-band card mt-10 grid overflow-hidden sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((item) => (
          <li key={item.label} className="flex flex-col border-line p-6 max-lg:border-b sm:max-lg:odd:border-r md:p-8 lg:border-r lg:last:border-r-0">
            <p className="display text-[clamp(3.4rem,6.4vw,5.6rem)] leading-none text-coral">
              <CountUp value={item.value} suffix={item.suffix} />
            </p>
            <p className="mt-4 text-lg font-medium leading-snug">{item.label}</p>
            <Link href={item.href} className="link-line mt-auto self-start pt-5 text-sm">
              {item.source}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </li>
        ))}
      </Reveal>

      {/* Shown only once real quotes are added to `testimonials` in data/site.ts */}
      {testimonials.length > 0 && (
        <ul className="mt-6 grid gap-6 md:grid-cols-3">
          {testimonials.slice(0, 3).map((item, i) => (
            <Reveal as="li" key={item.name} index={i}>
              <Tilt max={5} className="lift card h-full">
                <figure className="tilt-lift flex h-full flex-col p-7 md:p-8">
                  <svg viewBox="0 0 32 24" aria-hidden="true" className="h-7 w-9 text-accent" fill="currentColor">
                    <path d="M0 24V13.6C0 5.9 4.4 1.3 12.4 0l1.2 3.4C9.3 4.5 7.3 6.8 7 10h6v14Zm18 0V13.6C18 5.9 22.4 1.3 30.4 0l1.2 3.400c-4.3 1.1-6.3 3.4-6.6 6.600h6v14Z" />
                  </svg>
                  <blockquote className="mt-5 text-lg leading-relaxed">{item.quote}</blockquote>
                  <figcaption className="mt-auto border-t border-line pt-5">
                    <span className="block font-semibold">{item.name}</span>
                    <span className="block text-sm text-soft">
                      {item.role}
                      {item.company ? `, ${item.company}` : ""}
                    </span>
                  </figcaption>
                </figure>
              </Tilt>
            </Reveal>
          ))}
        </ul>
      )}

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_1fr]">
        <Reveal className="card p-7 md:p-9">
          <span className="tile">
            <Glyph name="key" />
          </span>
          <h3 className="display mt-6 text-[clamp(1.6rem,2.6vw,2.2rem)]">{ownership.title}</h3>
          <p className="mt-3 max-w-xl text-lg leading-relaxed text-soft">{ownership.body}</p>
          <ul className="mt-6 space-y-3">
            {ownership.points.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <span className="tick mt-0.5">
                  <Check className="h-3 w-3" />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal index={1} className="card p-7 md:p-9">
          <h3 id="live-builds" className="display scroll-mt-32 text-[clamp(1.6rem,2.6vw,2.2rem)]">Open a live build.</h3>
          <p className="mt-3 text-lg leading-relaxed text-soft">These are running now. Click through and use them.</p>
          <ul className="mt-5">
            {live.map((project) => (
              <li key={project.slug} className="border-t border-line first:border-t-0">
                <a href={project.links.live} target="_blank" rel="noreferrer" className="group flex items-center justify-between gap-4 py-4">
                  <span>
                    <span className="flex items-center gap-2.5 font-semibold">
                      <span className="live-dot" />
                      {project.title}
                    </span>
                    <span className="mt-0.5 block pl-[1.15rem] font-mono text-xs text-soft">{new URL(project.links.live!).hostname}</span>
                  </span>
                  <span className="icon-btn group-hover:border-fg group-hover:bg-fg/10">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
