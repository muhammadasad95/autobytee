import { cta, services } from "@/data/site";
import { Reveal } from "./Reveal";
import { Tilt } from "./Tilt";
import { ArrowRight, Check, Eyebrow, Glyph, Heading, Section } from "./ui";

const WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight"];
const count = WORDS[services.length] ?? String(services.length);

/** Services as four tilting cards: the outcome first, then what is included. */
export function Services() {
  return (
    <Section id="services" tone="surface">
      <div className="grid items-end gap-6 lg:grid-cols-[1.3fr_1fr]">
        <Reveal>
          <Eyebrow>Services</Eyebrow>
          <Heading className="mt-5">{count} services. One accountable team.</Heading>
        </Reveal>
        <Reveal index={1} className="lg:justify-self-end">
          <p className="max-w-md text-lg leading-relaxed text-soft">
            Take one, or combine them. The same team designs, builds and supports all of it.
          </p>
        </Reveal>
      </div>

      <ul className="mt-14 grid gap-5 md:grid-cols-2">
        {services.map((service, i) => (
          <Reveal as="li" key={service.title} index={i % 2}>
            <Tilt as="article" max={4} className="group card flex h-full flex-col p-7 sm:p-9">
              <div className="tilt-lift flex h-full flex-col">
                <span className="tile">
                  <Glyph name={service.icon} />
                </span>
                <h3 className="font-display mt-8 text-2xl leading-tight">{service.title}</h3>
                <p className="mt-3 text-lg leading-snug text-fg">{service.outcome}</p>
                <p className="mt-3 leading-relaxed text-soft">{service.body}</p>
                <ul className="mt-auto flex flex-wrap gap-2 pt-7">
                  {service.includes.map((item) => (
                    <li key={item} className="tag">
                      <Check className="h-3 w-3 text-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Tilt>
          </Reveal>
        ))}
      </ul>

      <Reveal className="mt-10 flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-line px-7 py-6">
        <p className="max-w-xl text-lg leading-relaxed">
          Not sure which one you need? Describe the problem and we will tell you what we would build.
        </p>
        <a href={cta.href} className="btn btn-primary">
          {cta.label}
          <ArrowRight />
        </a>
      </Reveal>
    </Section>
  );
}
