import { about } from "@/data/site";
import { Section } from "./ui";

export function About() {
  return (
    <Section id="about" tone="day" className="!pt-0">
      <div className="rounded-[2rem] bg-ink px-6 py-14 text-[#eaf0ff] sm:px-14 sm:py-20">
        <h2 className="sr-only">About Autobytee</h2>
        <p className="font-display max-w-5xl text-balance text-3xl font-medium leading-[1.12] sm:text-5xl">
          {about.statement}
        </p>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-haze">{about.detail}</p>

        <dl className="mt-14 grid gap-x-10 gap-y-8 border-t border-white/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {about.principles.map((item) => (
            <div key={item.title}>
              <dt className="font-display text-2xl font-semibold text-volt">{item.title}</dt>
              <dd className="mt-2 leading-relaxed text-haze">{item.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
