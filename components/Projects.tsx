"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { categories, projects, type Category, type Project } from "@/data/projects";
import { Cover } from "./Covers";
import { ArrowUpRight, Close, Heading, Section } from "./ui";

type Filter = "All" | Category;

function Status({ status }: { status: Project["status"] }) {
  if (!status) return null;
  const live = status.tone === "live";
  return (
    <span className="inline-flex items-center gap-2 text-sm font-medium">
      <span className={`h-2 w-2 rounded-full ${live ? "bg-volt" : "bg-amber-300"}`} />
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
      className="inline-flex items-center gap-1 text-sm font-medium text-volt underline-offset-4 hover:underline"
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
    <Section id="projects" tone="night">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <Heading>Work we have shipped.</Heading>
        <div role="group" aria-label="Filter work" className="flex flex-wrap gap-2">
          {(["All", ...categories] as Filter[]).map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                filter === item ? "bg-[#eaf0ff] text-ink" : "bg-white/[0.07] text-haze hover:text-white"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <ul className="mt-14 grid grid-flow-dense gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-6">
        {visible.map((project) => {
          const wide = project.wide && filter === "All";
          return (
            <li
              key={project.slug}
              onPointerMove={tilt}
              onPointerLeave={untilt}
              className={`work-card flex flex-col ${wide ? "md:col-span-2 lg:col-span-4" : "lg:col-span-2"}`}
            >
              <div className={`work-cover flex-1 ${wide ? "aspect-[16/8]" : "aspect-[16/10]"}`}>
                <Cover slug={project.slug} />
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                <Status status={project.status} />
                <LiveLink links={project.links} />
              </div>
              <h3 className="font-display mt-2 text-3xl font-semibold leading-tight">{project.title}</h3>
              <p className="mt-2 max-w-xl leading-relaxed text-haze">{project.tagline}</p>

              {!project.draft && (
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => open(project)}
                    aria-haspopup="dialog"
                    className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold transition-colors hover:border-volt hover:text-volt"
                  >
                    Read the case study
                    <span className="sr-only">: {project.title}</span>
                  </button>
                </div>
              )}
            </li>
          );
        })}
      </ul>

      {/* Case-study drawer. Native modal: focus containment, Esc and focus return come from the browser. */}
      <dialog ref={dialogRef} className="drawer" aria-labelledby="case-title" {...{ closedby: "any" }}>
        <div className="flex items-start justify-between gap-4 px-6 pb-5 pt-6 sm:px-10 sm:pt-8">
          <div>
            <Status status={active.status} />
            <h1 id="case-title" className="font-display mt-2 text-4xl font-semibold leading-none sm:text-5xl">
              {active.title}
            </h1>
          </div>
          <form method="dialog">
            <button
              autoFocus
              aria-label="Close case study"
              className="grid h-11 w-11 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
            >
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
            <h2 className="text-sm font-semibold text-volt">The problem</h2>
            <p className="mt-3 text-xl leading-relaxed">{active.problem}</p>
          </section>

          <section>
            <h2 className="text-sm font-semibold text-volt">How it works</h2>
            <ol className="mt-5">
              {active.architecture.map((item, i) => (
                <li key={item.step} className="relative flex gap-5 pb-7 last:pb-0">
                  {i < active.architecture.length - 1 && (
                    <span aria-hidden="true" className="absolute left-[15px] top-8 h-full w-px bg-white/15" />
                  )}
                  <span className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-byte text-sm font-semibold">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold">{item.step}</h3>
                    <p className="mt-1 leading-relaxed text-haze">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h2 className="text-sm font-semibold text-volt">Engineering highlights</h2>
            <dl className="mt-4 divide-y divide-white/10 border-y border-white/10">
              {active.highlights.map((item) => (
                <div key={item.title} className="py-5">
                  <dt className="text-lg font-semibold">{item.title}</dt>
                  <dd className="mt-1.5 leading-relaxed text-haze">{item.body}</dd>
                </div>
              ))}
            </dl>
          </section>

          {active.facts.length > 0 && (
            <dl className="grid grid-cols-3 gap-4">
              {active.facts.map((fact) => (
                <div key={fact.label} className="flex flex-col">
                  <dt className="order-2 text-sm text-haze">{fact.label}</dt>
                  <dd className="font-display order-1 text-5xl font-semibold">{fact.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <section>
            <h2 className="text-sm font-semibold text-volt">Built with</h2>
            <p className="mt-3 text-lg">{active.stack.join(", ")}</p>
          </section>

          {active.note && <p className="text-sm text-haze">{active.note}</p>}
        </div>
      </dialog>
    </Section>
  );
}
