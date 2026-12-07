import { process, terms } from "@/data/site";
import { Reveal } from "./Reveal";
import { Eyebrow, Glyph, Heading, Section } from "./ui";

/**
 * How an engagement runs: four steps in order, then the terms every project
 * is sold on. The steps are a real sequence, so they are numbered.
 */
export function Process() {
  return (
    <Section id="process">
      <div className="grid items-end gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <Eyebrow>How we work</Eyebrow>
          <Heading className="mt-4">Fixed scope. Clear milestones. You own the result.</Heading>
        </Reveal>
        <Reveal index={1} className="lg:justify-self-end">
          <p className="max-w-md text-lg leading-relaxed text-soft">
            You know the total before work begins, and you pay as working pieces are delivered.
          </p>
        </Reveal>
      </div>

      <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {process.map((step, i) => (
          <Reveal as="li" key={step.title} index={i} className="border-t-2 border-fg pt-5">
            <span className="font-display grid h-9 w-9 place-items-center rounded-full bg-fg text-sm font-semibold text-ground">
              {i + 1}
            </span>
            <h3 className="font-display mt-5 text-xl font-semibold">{step.title}</h3>
            <p className="mt-2.5 leading-relaxed text-soft">{step.body}</p>
          </Reveal>
        ))}
      </ol>

      <h3 className="sr-only">Terms on every project</h3>
      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {terms.map((term, i) => (
          <Reveal as="li" key={term.title} index={i}>
            <div className="group card card-lift h-full p-6">
              <span className="tile">
                <Glyph name={term.icon} />
              </span>
              <p className="mt-5 text-lg font-semibold">{term.title}</p>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-soft">{term.body}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
