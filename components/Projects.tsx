"use client";

import { useEffect, useRef, useState } from "react";
import { projects, type Project } from "@/data/projects";
import { ProjectGallery, ProjectVisual } from "./ProjectVisual";
import { Reveal } from "./Reveal";
import { Tilt } from "./Tilt";
import { ArrowUpRight, Close, Eyebrow, Heading, Section } from "./ui";

function Status({ status }: { status: Project["status"] }) {
  if (!status) return null;
  return (
    <span className="inline-flex items-center gap-2 font-mono text-xs text-soft">
      <span
        className={`h-2 w-2 rounded-full ${status.tone === "live" ? "bg-success" : "bg-accent2"}`}
      />
      {status.label}
    </span>
  );
}

function LiveLink({ links }: { links: Project["links"] }) {
  if (!links.live) return null;
  return (
    <a
      href={links.live}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1 font-mono text-xs text-accent underline-offset-4 hover:underline"
    >
      {new URL(links.live).hostname} <ArrowUpRight />
    </a>
  );
}

function Facts({ project }: { project: Project }) {
  if (project.facts.length === 0) return null;
  return (
    <dl className="flex flex-wrap gap-x-8 gap-y-3">
      {project.facts.slice(0, 2).map((fact) => (
        <div key={fact.label} className="flex flex-col">
          <dt className="order-2 font-mono text-[0.7rem] text-faint">{fact.label}</dt>
          <dd className="font-display order-1 text-2xl text-fg">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function OpenButton({ project, onOpen }: { project: Project; onOpen: (project: Project) => void }) {
  return (
    <button type="button" onClick={() => onOpen(project)} aria-haspopup="dialog" className="btn btn-ghost px-4 py-2.5 text-sm">
      {project.media?.some((m) => m.type === "video") ? "Watch the demo" : "Read the case study"}
      <span className="sr-only">: {project.title}</span>
    </button>
  );
}

function Card({ project, onOpen }: { project: Project; onOpen: (project: Project) => void }) {
  return (
    <Tilt as="article" max={4} className="card flex h-full flex-col p-3">
      <div className="tilt-lift aspect-[16/10]">
        <ProjectVisual project={project} />
      </div>
      <div className="flex flex-1 flex-col px-4 pb-4 pt-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Status status={project.status} />
          <ul className="flex flex-wrap gap-1.5">
            {project.categories.slice(0, 2).map((c) => (
              <li key={c} className="tag">
                {c}
              </li>
            ))}
          </ul>
        </div>
        <h3 className="font-display mt-4 text-2xl leading-tight">{project.title}</h3>
        <p className="mt-2 leading-relaxed text-soft">{project.tagline}</p>
        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6">
          <OpenButton project={project} onOpen={onOpen} />
          <LiveLink links={project.links} />
        </div>
      </div>
    </Tilt>
  );
}

/** The lead case study: media on the left, the story and figures on the right. */
function Featured({ project, onOpen }: { project: Project; onOpen: (project: Project) => void }) {
  return (
    <Tilt as="article" max={2.5} className="card grid gap-8 p-3 lg:grid-cols-[1.35fr_1fr] lg:items-center">
      <div className="tilt-lift aspect-[16/10]">
        <ProjectVisual project={project} />
      </div>
      <div className="px-4 pb-5 lg:py-6 lg:pr-8">
        <p className="eyebrow">Featured case study</p>
        <div className="mt-5">
          <Status status={project.status} />
        </div>
        <h3 className="font-display mt-3 text-3xl leading-tight sm:text-4xl">{project.title}</h3>
        <p className="mt-4 text-lg leading-relaxed text-soft">{project.tagline}</p>
        <div className="mt-7">
          <Facts project={project} />
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2">
          <OpenButton project={project} onOpen={onOpen} />
          <LiveLink links={project.links} />
        </div>
      </div>
    </Tilt>
  );
}

/** The project with a demo video leads; the rest follow in data order. */
const featured = projects.find((p) => p.media?.some((m) => m.type === "video")) ?? projects[0];
const rest = projects.filter((p) => p !== featured);

/** Work: every project as a card; each opens a case-study drawer with its images or video. */
export function Projects() {
  const [active, setActive] = useState<Project>(projects[0]);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const open = (project: Project) => {
    setActive(project);
    dialogRef.current?.showModal();
    dialogRef.current?.querySelector("[data-scroll]")?.scrollTo(0, 0);
  };

  // Stop a playing video when the drawer closes.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const stop = () =>
      dialog.querySelectorAll("video").forEach((v) => v.pause());
    dialog.addEventListener("close", stop);
    return () => dialog.removeEventListener("close", stop);
  }, []);

  // Click-outside fallback for browsers without <dialog closedby="any"> (Safari).
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;
    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };
    let pressedOutside = false;
    const down = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };
    const up = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) dialog.close();
    };
    dialog.addEventListener("pointerdown", down);
    dialog.addEventListener("pointerup", up);
    return () => {
      dialog.removeEventListener("pointerdown", down);
      dialog.removeEventListener("pointerup", up);
    };
  }, []);

  return (
    <Section id="projects" tone="surface">
      <div className="grid items-end gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <Eyebrow>Work</Eyebrow>
          <Heading className="mt-5">Work you can check for yourself.</Heading>
        </Reveal>
        <Reveal index={1} className="lg:justify-self-end">
          <p className="max-w-md text-lg leading-relaxed text-soft">
            Live products, working demos and design work. Open each one to see
            it running and how it is built.
          </p>
        </Reveal>
      </div>

      <Reveal className="mt-14">
        <Featured project={featured} onOpen={open} />
      </Reveal>

      <ul className="mt-5 grid gap-5 md:grid-cols-2">
        {rest.map((project, i) => (
          <Reveal as="li" key={project.slug} index={i % 2}>
            <Card project={project} onOpen={open} />
          </Reveal>
        ))}
      </ul>

      {/* Case-study drawer. Native modal: focus containment, Esc and focus return come from the browser. */}
      <dialog
        ref={dialogRef}
        className="drawer"
        aria-labelledby="case-title"
        {...{ closedby: "any" }}
      >
        <div className="flex items-start justify-between gap-4 px-6 pb-5 pt-6 sm:px-10 sm:pt-8">
          <div>
            <Status status={active.status} />
            <h2
              id="case-title"
              className="font-display mt-2 text-4xl leading-none sm:text-5xl"
            >
              {active.title}
            </h2>
          </div>
          <form method="dialog">
            <button
              autoFocus
              aria-label="Close case study"
              className="icon-btn"
            >
              <Close />
            </button>
          </form>
        </div>

        <div
          data-scroll
          className="flex-1 space-y-10 overflow-y-auto px-6 pb-10 sm:px-10"
        >
          <ProjectGallery project={active} />
          <LiveLink links={active.links} />

          <section>
            <h3 className="text-sm font-semibold text-accent">The problem</h3>
            <p className="mt-3 text-xl leading-relaxed">{active.problem}</p>
          </section>

          <section>
            <h3 className="text-sm font-semibold text-accent">How it works</h3>
            <ol className="mt-5">
              {active.architecture.map((item, i) => (
                <li
                  key={item.step}
                  className="relative flex gap-5 pb-7 last:pb-0"
                >
                  {i < active.architecture.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute left-[15px] top-8 h-full w-px bg-line"
                    />
                  )}
                  <span className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-accent/40 bg-surface font-mono text-xs text-accent">
                    {i + 1}
                  </span>
                  <div>
                    <h4 className="text-lg font-semibold">{item.step}</h4>
                    <p className="mt-1 leading-relaxed text-soft">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {active.highlights.length > 0 && (
            <section>
              <h3 className="text-sm font-semibold text-accent">
                Engineering highlights
              </h3>
              <dl className="mt-4 divide-y divide-line border-y border-line">
                {active.highlights.map((item) => (
                  <div key={item.title} className="py-5">
                    <dt className="text-lg font-semibold">{item.title}</dt>
                    <dd className="mt-1.5 leading-relaxed text-soft">
                      {item.body}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {active.facts.length > 0 && (
            <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {active.facts.map((fact) => (
                <div key={fact.label} className="flex flex-col">
                  <dt className="order-2 text-sm text-soft">{fact.label}</dt>
                  <dd className="font-display order-1 text-5xl">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          <section>
            <h3 className="text-sm font-semibold text-accent">Built with</h3>
            <p className="mt-3 text-lg">{active.stack.join(", ")}</p>
          </section>

          {active.note && <p className="text-sm text-soft">{active.note}</p>}
        </div>
      </dialog>
    </Section>
  );
}
