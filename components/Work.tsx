import Link from "next/link";
import { projects, type Project } from "@/data/projects";
import { Parallax } from "./Parallax";
import { ProjectVisual } from "./ProjectVisual";
import { Reveal } from "./Reveal";
import { Tilt } from "./Tilt";
import { ArrowRight, ArrowUpRight, Section, SectionHead } from "./ui";

/** Status badge laid over the top corner of the picture. Live builds get a pulsing dot. */
function Status({ project }: { project: Project }) {
  if (!project.status) return null;
  const live = project.status.tone === "live";
  return (
    <span className={`status-badge ${live ? "is-live" : ""}`}>
      <span className={live ? "live-dot" : "h-2 w-2 rounded-full bg-coral"} />
      {project.status.label}
    </span>
  );
}

/** The picture with its badge. */
function Shot({ project, parallax = false }: { project: Project; parallax?: boolean }) {
  return (
    <div className="shot relative h-full overflow-hidden rounded-xl">
      {parallax ? (
        <Parallax amount={14} className="h-full scale-[1.06]">
          <ProjectVisual project={project} />
        </Parallax>
      ) : (
        <ProjectVisual project={project} />
      )}
      <Status project={project} />
    </div>
  );
}

function Facts({ project, className = "" }: { project: Project; className?: string }) {
  if (project.facts.length === 0) return null;
  return (
    <dl className={`grid grid-cols-3 gap-x-5 gap-y-4 ${className}`}>
      {project.facts.slice(0, 3).map((fact) => (
        <div key={fact.label} className="flex min-w-0 flex-col">
          <dt className="order-2 mt-1.5 text-sm leading-snug text-soft">{fact.label}</dt>
          <dd className="display text-[clamp(1.9rem,2.6vw,2.6rem)] leading-none text-coral">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Actions({ project }: { project: Project }) {
  const live = project.links.live;
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      <Link href={`/work/${project.slug}`} className="btn btn-sm btn-ghost">
        Read the case study
        <ArrowRight />
        <span className="sr-only">: {project.title}</span>
      </Link>
      {live && (
        <a href={live} target="_blank" rel="noreferrer" className="link-line text-[0.95rem]">
          Open the live build
          <ArrowUpRight />
          <span className="sr-only">
            : {project.title} (opens {new URL(live).hostname} in a new tab)
          </span>
        </a>
      )}
    </div>
  );
}

/** The first project gets the wide card. */
function Featured({ project, flip = false }: { project: Project; flip?: boolean }) {
  return (
    <Reveal>
      <Tilt as="article" max={4} className="lift card p-4 md:p-5">
        <div className={`grid gap-6 lg:gap-10 ${flip ? "lg:grid-cols-[1fr_1.3fr]" : "lg:grid-cols-[1.3fr_1fr]"}`}>
          <div className={`tilt-lift aspect-[16/10] lg:self-center ${flip ? "lg:order-2" : ""}`}>
            <Shot project={project} parallax />
          </div>
          <div className={`flex flex-col p-3 md:p-5 lg:py-8 ${flip ? "lg:pr-0" : "lg:pl-0"}`}>
            <p className="text-sm font-semibold text-coral">{project.categories.join(" · ")}</p>
            <h3 className="display mt-3 text-[clamp(1.9rem,3.2vw,2.8rem)]">{project.title}</h3>
            <p className="mt-4 text-lg leading-relaxed text-soft">{project.tagline}</p>
            <Facts project={project} className="mt-7" />
            <div className="mt-auto pt-8">
              <Actions project={project} />
            </div>
          </div>
        </div>
      </Tilt>
    </Reveal>
  );
}

function Card({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal index={index % 2}>
      <Tilt as="article" max={6.5} className="lift card flex h-full flex-col p-4 md:p-5">
        <div className="tilt-lift aspect-[16/10]">
          <Shot project={project} />
        </div>
        <div className="flex flex-1 flex-col p-3 pt-6 md:p-4 md:pt-6">
          <p className="text-sm font-semibold text-coral">{project.categories.join(" · ")}</p>
          <h3 className="display mt-2.5 text-[1.8rem]">{project.title}</h3>
          <p className="mt-3 leading-relaxed text-soft">{project.tagline}</p>
          {project.facts[0] && (
            <p className="mt-5 flex items-baseline gap-3 border-t border-line pt-5">
              <span className="display text-[2.4rem] leading-none text-coral">{project.facts[0].value}</span>
              <span className="text-[0.95rem] text-soft">{project.facts[0].label}</span>
            </p>
          )}
          <div className="mt-auto pt-6">
            <Actions project={project} />
          </div>
        </div>
      </Tilt>
    </Reveal>
  );
}

export function Work() {
  // The identity platform leads, then the first build with a video; the rest follow in a grid.
  const lead = projects[0];
  const second = projects.find((p) => p !== lead && p.media?.[0]?.type === "video");
  const rest = projects.filter((p) => p !== lead && p !== second);
  return (
    <Section id="work" tone="surface">
      <SectionHead
        kicker="Work"
        title={
          <>
            Case studies you can <em>open and check.</em>
          </>
        }
      >
        Identity platforms, AI agents, portals and products. Live links where the build is public; names withheld where it is not.
      </SectionHead>

      <div className="mt-10 space-y-6">
        <Featured project={lead} />
        {second && <Featured project={second} flip />}
        <div className="grid gap-6 md:grid-cols-2">
          {rest.map((project, i) => (
            <Card key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>
    </Section>
  );
}
