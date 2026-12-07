import { projects } from "@/data/projects";
import { about } from "@/data/site";
import { ProjectVisual } from "./ProjectVisual";
import { Reveal } from "./Reveal";
import { Tilt } from "./Tilt";
import { ArrowUpRight, Eyebrow, Glyph, Heading, Section } from "./ui";

/** The two products named in `about.showcase`, shown as an overlapping pair. */
const showcase = about.showcase.flatMap((slug) => projects.filter((p) => p.slug === slug));

const placement = [
  { box: "left-0 top-0 w-[74%]", from: "left" },
  { box: "bottom-0 right-0 w-[62%]", from: "right" },
] as const;

export function About() {
  return (
    // The covers slide in from the sides; the clip keeps their starting offset inside the section.
    <Section id="about" className="overflow-x-clip">
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Space is reserved by the aspect ratio, so the covers can move without shifting the page. */}
        <div className="relative mx-auto aspect-[5/4] w-full max-w-xl">
          {showcase.slice(0, 2).map((project, i) => (
            <Reveal key={project.slug} from={placement[i].from} index={i * 2} className={`absolute ${placement[i].box}`}>
              <figure className="card relative p-2 shadow-[var(--shadow-lift)]">
                <div className="aspect-[16/11]">
                  <ProjectVisual project={project} />
                </div>
                {/* Stacked and left-aligned so the first card's link is not hidden by the second card. */}
                <figcaption className="flex flex-col items-start gap-0.5 px-2 pb-1 pt-3 text-sm">
                  <span className="font-display text-sm">{project.title}</span>
                  {project.links.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-accent underline-offset-4 hover:underline"
                    >
                      {new URL(project.links.live).hostname}
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <div>
          <Reveal>
            <Eyebrow>About</Eyebrow>
            <Heading className="mt-5">{about.heading}</Heading>
            <p className="mt-6 max-w-xl text-pretty text-xl leading-relaxed">{about.statement}</p>
            <p className="mt-4 max-w-xl leading-relaxed text-soft">{about.detail}</p>
          </Reveal>

          <dl className="mt-10 grid gap-3 sm:grid-cols-2">
            {about.principles.map((item, i) => (
              <Reveal key={item.title} index={i}>
                <Tilt className="group card h-full p-5" max={5}>
                  <div className="tilt-lift flex gap-4">
                    <span className="tile">
                      <Glyph name={item.icon} />
                    </span>
                    <div>
                      <dt className="font-display">{item.title}</dt>
                      <dd className="mt-1.5 text-sm leading-relaxed text-soft">{item.body}</dd>
                    </div>
                  </div>
                </Tilt>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
