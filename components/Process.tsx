import { process, terms } from "@/data/site";
import { Reveal } from "./Reveal";
import { Tilt } from "./Tilt";
import { Eyebrow, Glyph, Heading, Section } from "./ui";

/**
 * How an engagement runs: four numbered steps on a timeline, then the terms
 * every project is sold on.
 */
export function Process() {
  return (
    <Section id="process">
      <div className="grid items-end gap-6 lg:grid-cols-[1.3fr_1fr]">
        <Reveal>
          <Eyebrow>How we work</Eyebrow>
          <Heading className="mt-5">Fixed scope. Clear milestones. You own the result.</Heading>
        </Reveal>
        <Reveal index={1} className="lg:justify-self-end">
          <p className="max-w-md text-lg leading-relaxed text-soft">
            You know the total before work begins, and you pay as working pieces are delivered.
          </p>
        </Reveal>
      </div>

      <ol className="relative mt-16 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {/* the timeline rule behind the step markers */}
        <span aria-hidden="true" className="absolute inset-x-0 top-[1.1rem] hidden h-px bg-line lg:block" />
        {process.map((step, i) => (
          <Reveal as="li" key={step.title} index={i} className="relative">
            <span className="relative grid h-9 w-9 place-items-center rounded-lg border border-accent/40 bg-ground font-mono text-sm text-accent">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="font-display mt-6 text-xl">{step.title}</h3>
            <p className="mt-2.5 leading-relaxed text-soft">{step.body}</p>
          </Reveal>
        ))}
      </ol>

      <h3 className="sr-only">Terms on every project</h3>
      <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {terms.map((term, i) => (
          <Reveal as="li" key={term.title} index={i}>
            <Tilt className="group card h-full p-6" max={5}>
              <div className="tilt-lift">
                <span className="tile">
                  <Glyph name={term.icon} />
                </span>
                <p className="font-display mt-5 text-lg">{term.title}</p>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-soft">{term.body}</p>
              </div>
            </Tilt>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
