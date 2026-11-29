import { process } from "@/data/site";
import { Heading, Section } from "./ui";

export function Process() {
  return (
    <Section id="process" tone="day">
      <Heading className="max-w-4xl">From first call to a product that keeps running.</Heading>
      <ol className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {process.map((step, i) => (
          <li key={step.title} className="border-t-2 border-ink pt-5">
            <span className="font-display text-6xl font-semibold text-byte">{i + 1}</span>
            <h3 className="mt-4 text-xl font-semibold">{step.title}</h3>
            <p className="mt-3 leading-relaxed text-graphite">{step.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
