"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { categories, projects, type Category, type Project } from "@/data/projects";
import { Cover } from "./Covers";
import { Reveal } from "./Reveal";
import { Accent, ArrowUpRight, Close, Eyebrow, Heading, Section } from "./ui";

type Filter = "All" | Category;

function Status({ status }: { status: Project["status"] }) {
  if (!status) return null;
  const live = status.tone === "live";
  return (
    <span className="inline-flex items-center gap-2 text-sm font-medium">
      <span className={`h-2 w-2 rounded-full ${live ? "bg-accent" : "bg-amber-300"}`} />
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
      className="inline-flex items-center gap-1 text-sm font-medium text-accent underline-offset-4 hover:underline"
    >
      {new URL(links.live).hostname} <ArrowUpRight />
    </a>
  );
}

/** Tilts the cover toward the pointer. */
function tilt(e: ReactPointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  el.style.setProperty("--ry", `${x * 9}deg`);
  el.style.setProperty("--rx", `${-y * 9}deg`);
}

function untilt(e: ReactPointerEvent<HTMLElement>) {
  e.currentTarget.style.setProperty("--ry", "0deg");
  e.currentTarget.style.setProperty("--rx", "0deg");
}

export function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const [active, setActive] = useState<Project>(projects[0]);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visible = filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter));

  const open = (project: Project) => {
    setActive(project);
    dialogRef.current?.showModal();
    dialogRef.current?.querySelector("[data-scroll]")?.scrollTo(0, 0);
  };

  // Click-outside fallback for browsers without <dialog closedby="any"> (Safari).
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;
    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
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
    <Section id="projects">
      <Reveal className="flex flex-col items-center text-center">
        <Eyebrow>Work</Eyebrow>
        <Heading className="mt-5">
          Work we have <Accent>shipped.</Accent>
        </Heading>
        <div role="group" aria-label="Filter work" className="mt-9 flex flex-wrap justify-center gap-2.5">
          {(["All", ...categories] as Filter[]).map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
              className="filter-pill"
            >
              {item}
            </button>
          ))}
        </div>
      </Reveal>

      {/* Keyed by filter so a new selection replays the staggered entrance. */}
      <ul key={filter} className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project, i) => (
          <Reveal as="li" key={project.slug} index={i % 3} className="flex flex-col">
            <div onPointerMove={tilt} onPointerLeave={untilt} className="work-card">
              <div className="work-cover relative aspect-[16/10]">
                <Cover slug={project.slug} />
                {project.status && (
                  <span className="pill absolute left-3 top-3 border-line-strong bg-ground/75 text-fg backdrop-blur">
                    <Status status={project.status} />
                  </span>
                )}
              </div>
            </div>

            <h3 className="font-display mt-5 text-2xl font-semibold leading-tight">{project.title}</h3>
            <p className="mt-2 leading-relaxed text-soft">{project.tagline}</p>

            <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-5">
              {!project.draft && (
                <button
                  type="button"
                  onClick={() => open(project)}
                  aria-haspopup="dialog"
                  className="btn btn-ghost px-4 py-2.5 text-sm"
                >
                  Read the case study
                  <span className="sr-only">: {project.title}</span>
                </button>
              )}
              <LiveLink links={project.links} />
            </div>
          </Reveal>
        ))}
      </ul>

      {/* Case-study drawer. Native modal: focus containment, Esc and focus return come from the browser. */}
      <dialog ref={dialogRef} className="drawer" aria-labelledby="case-title" {...{ closedby: "any" }}>
        <div className="flex items-start justify-between gap-4 px-6 pb-5 pt-6 sm:px-10 sm:pt-8">
          <div>
            <Status status={active.status} />
            <h2 id="case-title" className="font-display mt-2 text-4xl font-semibold leading-none sm:text-5xl">
              {active.title}
            </h2>
          </div>
          <form method="dialog">
            <button autoFocus aria-label="Close case study" className="icon-btn">
              <Close />
            </button>
          </form>
        </div>

        <div data-scroll className="flex-1 space-y-10 overflow-y-auto px-6 pb-10 sm:px-10">
          <div className="aspect-[16/8]">
            <Cover slug={active.slug} />
          </div>
          <LiveLink links={active.links} />

          <section>
            <h3 className="text-sm font-semibold text-accent">The problem</h3>
            <p className="mt-3 text-xl leading-relaxed">{active.problem}</p>
          </section>

          <section>
            <h3 className="text-sm font-semibold text-accent">How it works</h3>
            <ol className="mt-5">
              {active.architecture.map((item, i) => (
                <li key={item.step} className="relative flex gap-5 pb-7 last:pb-0">
                  {i < active.architecture.length - 1 && (
                    <span aria-hidden="true" className="absolute left-[15px] top-8 h-full w-px bg-line" />
                  )}
                  <span className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent2 text-sm font-semibold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <h4 className="text-lg font-semibold">{item.step}</h4>
                    <p className="mt-1 leading-relaxed text-soft">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h3 className="text-sm font-semibold text-accent">Engineering highlights</h3>
            <dl className="mt-4 divide-y divide-line border-y border-line">
              {active.highlights.map((item) => (
                <div key={item.title} className="py-5">
                  <dt className="text-lg font-semibold">{item.title}</dt>
                  <dd className="mt-1.5 leading-relaxed text-soft">{item.body}</dd>
                </div>
              ))}
            </dl>
          </section>

          {active.facts.length > 0 && (
            <dl className="grid grid-cols-3 gap-4">
              {active.facts.map((fact) => (
                <div key={fact.label} className="flex flex-col">
                  <dt className="order-2 text-sm text-soft">{fact.label}</dt>
                  <dd className="font-display order-1 text-5xl font-semibold">{fact.value}</dd>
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
