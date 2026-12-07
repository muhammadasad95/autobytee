import { results } from "@/data/site";
import { CountUp } from "./CountUp";
import { Reveal } from "./Reveal";
import { Accent, Eyebrow, Heading, Section } from "./ui";

/** Metric cards. The figures count up once as the grid scrolls into view. */
export function Results() {
  return (
    <Section id="results">
      <Reveal className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <Eyebrow>Results</Eyebrow>
        <Heading className="mt-5">
          Real products, <Accent>real numbers.</Accent>
        </Heading>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-soft">
          Every figure below comes from a product we run or a scope we have agreed. No sample data.
        </p>
      </Reveal>

      <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((item, i) => (
          <Reveal as="li" key={`${item.project}-${item.label}`} index={i % 3}>
            <article className="card card-lift flex h-full flex-col p-6 sm:p-7">
              <p className="font-display text-6xl font-semibold leading-none text-accent">
                <CountUp value={item.value} />
              </p>
              <p className="mt-3 text-sm font-medium text-faint">{item.label}</p>
              <h3 className="mt-6 text-lg font-semibold">{item.project}</h3>
              <p className="mt-2 leading-relaxed text-soft">{item.body}</p>
              <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                {item.tags.map((tag) => (
                  <li key={tag} className="pill">
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
