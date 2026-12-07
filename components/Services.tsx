import { cta, services } from "@/data/site";
import { Reveal } from "./Reveal";
import { ArrowRight, Check, Eyebrow, Glyph, Heading, Section } from "./ui";

const WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight"];
const count = WORDS[services.length] ?? String(services.length);

/**
 * Services as a ledger: one row each, with the business outcome leading and
 * what is included on the right. All four can be read without scrolling a
 * carousel.
 */
export function Services() {
  return (
    <Section id="services" tone="surface">
      <div className="grid items-end gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <Eyebrow>Services</Eyebrow>
          <Heading className="mt-4">{count} services. One team.</Heading>
        </Reveal>
        <Reveal index={1} className="lg:justify-self-end">
          <p className="max-w-md text-lg leading-relaxed text-soft">
            Take one, or combine them. The same team designs, builds and supports all of it.
          </p>
        </Reveal>
      </div>

      <ul className="mt-12 border-b border-line md:mt-14">
        {services.map((service, i) => (
          <Reveal as="li" key={service.title} index={i}>
            <article className="svc-row group grid gap-x-10 gap-y-5 border-t border-line py-8 md:px-4 lg:grid-cols-[1.05fr_1.5fr_0.95fr] lg:py-10">
              <div className="flex items-start gap-4">
                <span className="tile">
                  <Glyph name={service.icon} />
                </span>
                <h3 className="font-display text-[1.6rem] font-semibold leading-tight">{service.title}</h3>
              </div>
              <div>
                <p className="text-lg font-medium leading-snug">{service.outcome}</p>
                <p className="mt-3 leading-relaxed text-soft">{service.body}</p>
              </div>
              <ul className="flex flex-col gap-2.5 text-[0.95rem] text-soft">
                {service.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </ul>

      <Reveal className="mt-10 flex flex-wrap items-center justify-between gap-5">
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
