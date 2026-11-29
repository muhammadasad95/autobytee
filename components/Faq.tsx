import { faqs } from "@/data/site";
import { Heading, Plus, Section } from "./ui";

export function Faq() {
  return (
    <Section id="faq" tone="day" className="!pt-0">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <Heading>Questions, answered.</Heading>
        {/* Native <details>; the shared name keeps one open at a time where supported. */}
        <div className="border-t border-ink/15">
          {faqs.map((item, i) => (
            <details key={item.q} name="faq" open={i === 0} className="faq border-b border-ink/15">
              <summary className="flex items-center justify-between gap-6 py-6 text-xl font-semibold">
                {item.q}
                <span className="mark grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink text-white">
                  <Plus />
                </span>
              </summary>
              <p className="max-w-2xl pb-7 text-lg leading-relaxed text-graphite">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
