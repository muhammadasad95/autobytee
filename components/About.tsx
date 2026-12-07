import type { CSSProperties } from "react";
import { projects } from "@/data/projects";
import { about } from "@/data/site";
import { Cover } from "./Covers";
import { Reveal } from "./Reveal";
import { Accent, ArrowUpRight, Eyebrow, Heading, PrincipleGlyph, Section } from "./ui";

/** The two products named in `about.showcase`, floated as an overlapping pair. */
const showcase = about.showcase.flatMap((slug) => projects.filter((p) => p.slug === slug));

const placement = [
  { box: "left-0 top-0 w-[74%]", from: "left", delay: "0s" },
  { box: "bottom-0 right-0 w-[62%]", from: "right", delay: "-3.5s" },
] as const;

export function About() {
  return (
    // The covers slide in from the sides; the clip keeps their starting offset inside the section.
    <Section id="about" tone="surface" className="overflow-x-clip">
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Space is reserved by the aspect ratio, so the covers can move without shifting the page. */}
        <div className="relative mx-auto aspect-[5/4] w-full max-w-xl">
          {showcase.slice(0, 2).map((project, i) => (
            <Reveal key={project.slug} from={placement[i].from} index={i * 2} className={`absolute ${placement[i].box}`}>
              <figure className="float relative" style={{ "--float-delay": placement[i].delay } as CSSProperties}>
                <div className="aspect-[16/11] shadow-[0_30px_70px_-30px_rgb(0_0_0/0.8)]">
                  <Cover slug={project.slug} />
                </div>
                <figcaption className="absolute bottom-3 left-3">
                  {project.links.live ? (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noreferrer"
                      className="pill gap-2 border-line-strong bg-ground/80 text-fg backdrop-blur transition-colors hover:border-accent"
                    >
                      <span className="live-dot" />
                      {project.title}
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  ) : (
                    <span className="pill bg-ground/80 text-fg backdrop-blur">{project.title}</span>
                  )}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <div>
          <Reveal>
            <Eyebrow>About</Eyebrow>
            <Heading className="mt-5">
              {about.heading} <Accent>{about.headingAccent}</Accent>
            </Heading>
            <p className="mt-6 max-w-xl text-pretty text-xl leading-relaxed">{about.statement}</p>
            <p className="mt-4 max-w-xl leading-relaxed text-soft">{about.detail}</p>
          </Reveal>

          <dl className="mt-10 grid gap-3 sm:grid-cols-2">
            {about.principles.map((item, i) => (
              <Reveal key={item.title} index={i}>
                <div className="group card card-lift flex h-full gap-4 p-5">
                  <span className="tile">
                    <PrincipleGlyph name={item.icon} />
                  </span>
                  <div>
                    <dt className="font-semibold">{item.title}</dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-soft">{item.body}</dd>
                  </div>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
