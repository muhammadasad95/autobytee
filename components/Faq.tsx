import { cta, faqs } from "@/data/site";
import { Reveal } from "./Reveal";
import { Eyebrow, Heading, Plus, Section } from "./ui";

export function Faq() {
  return (
    <Section id="faq" tone="surface">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <Reveal>
          <Eyebrow>FAQ</Eyebrow>
          <Heading className="mt-4">Questions, answered.</Heading>
          <p className="mt-5 max-w-sm leading-relaxed text-soft">
            The short version of how we scope, price and hand over a project.
          </p>
          <a href={cta.href} className="btn btn-ghost mt-7">
            {cta.label}
          </a>
        </Reveal>

        {/* Native <details>: keyboard, find-in-page and screen readers work without script.
            Several answers can be open at once, so two can be compared side by side. */}
        <div className="flex flex-col gap-3">
          {faqs.map((item, i) => (
            <Reveal key={item.q} index={i}>
              <details open={i === 0} className="faq card px-5 sm:px-6">
                <summary className="flex items-center gap-4 py-5 text-lg font-semibold">
                  <span className="mark grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line-strong">
                    <Plus />
                  </span>
                  {item.q}
                </summary>
                <p className="max-w-2xl pb-6 pl-12 leading-relaxed text-soft">{item.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
