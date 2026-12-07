import { booking, cta, faqs } from "@/data/site";
import { Reveal } from "./Reveal";
import { Calendar, Heading, Plus, Section } from "./ui";

export function Faq() {
  return (
    <Section id="faq" tone="surface">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="kicker">FAQ</p>
          <Heading className="mt-5">
            What buyers ask <em>before they sign.</em>
          </Heading>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-soft">
            Not answered here? Ask us directly. You will get a straight answer from the person who would build it.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={cta.href} className="btn btn-primary">
              {cta.label}
            </a>
            <a href={booking.url} target="_blank" rel="noreferrer" className="btn btn-ghost">
              <Calendar />
              {booking.label}
            </a>
          </div>
        </Reveal>

        {/* One answer open at a time (shared `name`); the first is open to start. */}
        <div className="space-y-3">
          {faqs.map((item, i) => (
            <Reveal key={item.q} index={Math.min(i, 4)}>
              <details name="faq" open={i === 0} className="faq faq-card">
                <summary className="flex items-center justify-between gap-6 px-5 py-5 md:px-7">
                  <h3 className="display text-lg md:text-[1.3rem]">{item.q}</h3>
                  <span className="mark grid h-10 w-10 flex-none place-items-center rounded-xl border border-line-strong">
                    <Plus />
                  </span>
                </summary>
                <p className="max-w-2xl px-5 pb-6 text-lg leading-relaxed text-soft md:px-7">{item.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
