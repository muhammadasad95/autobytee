import Link from "next/link";
import { projects } from "@/data/projects";
import { ownership, proof, testimonials } from "@/data/site";
import { Reveal } from "./Reveal";
import { Tilt } from "./Tilt";
import { ArrowRight, ArrowUpRight, Check, Glyph, Section, SectionHead } from "./ui";

export function Proof() {
  const live = projects.filter((p) => p.links.live);
  const title = (slug: string) => projects.find((p) => p.slug === slug)?.title ?? "";

  return (
    <Section id="proof" tone="surface">
      <SectionHead
        kicker="Proof"
        title={
          <>
            Numbers from builds <em>you can inspect.</em>
          </>
        }
      >
        Every figure comes from a case study on this site. We do not pad results or show sample data where real data belongs.
      </SectionHead>

      <ul className="mt-14 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {proof.map((item, i) => (
          <Reveal as="li" key={item.slug} index={i}>
            <Tilt max={5} className="card flex h-full flex-col p-5 sm:p-7">
              <p className="display text-[clamp(2.4rem,5vw,4.4rem)] text-coral">{item.value}</p>
              <p className="mt-3 text-[0.95rem] leading-relaxed sm:text-base">{item.label}</p>
              <Link href={`/work/${item.slug}`} className="link-line mt-auto self-start pt-6 text-sm">
                {title(item.slug)}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Tilt>
          </Reveal>
        ))}
      </ul>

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
          <h3 className="display text-[clamp(1.6rem,2.6vw,2.2rem)]">Open a live build.</h3>
          <p className="mt-3 text-lg leading-relaxed text-soft">These are running now. Click through and use them.</p>
          <ul className="mt-5">
            {live.map((project) => (
              <li key={project.slug} className="border-t border-line first:border-t-0">
                <a href={project.links.live} target="_blank" rel="noreferrer" className="group flex items-center justify-between gap-4 py-4">
                  <span>
                    <span className="block font-semibold">{project.title}</span>
                    <span className="mt-0.5 block font-mono text-xs text-soft">{new URL(project.links.live!).hostname}</span>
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

      {/* Shown only once real quotes are added to data/site.ts */}
      {testimonials.length > 0 && (
        <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, i) => (
            <Reveal as="li" key={item.name} index={i % 3}>
              <figure className="card flex h-full flex-col p-7">
                <blockquote className="text-lg leading-relaxed">“{item.quote}”</blockquote>
                <figcaption className="mt-auto pt-6">
                  <span className="block font-semibold">{item.name}</span>
                  <span className="block text-sm text-soft">
                    {item.role}
                    {item.company ? `, ${item.company}` : ""}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      )}
    </Section>
  );
}
