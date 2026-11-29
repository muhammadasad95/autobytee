import { services } from "@/data/site";
import { Heading, Section } from "./ui";

export function Services() {
  return (
    <Section id="services" tone="day">
      <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
        <Heading>Eight things we build.</Heading>
        <p className="max-w-md text-lg leading-relaxed text-graphite lg:justify-self-end">
          Take one, or combine them. The same team designs, builds and supports all of it.
        </p>
      </div>

      <ul className="mt-16 grid border-t border-ink/15 md:grid-cols-2 md:gap-x-16">
        {services.map((service) => (
          <li
            key={service.title}
            className="group grid gap-3 border-b border-ink/15 py-8 sm:grid-cols-[1fr_1.25fr] sm:gap-8"
          >
            <h3 className="font-display text-3xl font-semibold leading-none transition-colors group-hover:text-byte">
              {service.title}
            </h3>
            <div>
              <p className="leading-relaxed text-graphite">{service.body}</p>
              <p className="mt-3 text-sm font-medium text-ink">{service.deliverables.join(", ")}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
