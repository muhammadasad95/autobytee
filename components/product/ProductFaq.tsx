import { startCta } from "@/data/site";
import { Reveal } from "../Reveal";
import { Heading, Plus, Section } from "../ui";

/** The same open-one-at-a-time question list as the studio FAQ, for any set of questions. */
export function ProductFaq({
  id = "faq",
  kicker = "Questions",
  title,
  intro,
  items,
  tone = "surface",
  startHref = startCta.href,
}: {
  id?: string;
  kicker?: string;
  title: React.ReactNode;
  intro: React.ReactNode;
  items: { q: string; a: string }[];
  tone?: "ground" | "surface";
  /** Sign-up address, when the page has its own (a kind of business already chosen). */
  startHref?: string;
}) {
  return (
    <Section id={id} tone={tone}>
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="kicker">{kicker}</p>
          <Heading className="mt-5">{title}</Heading>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-soft md:mt-6">{intro}</p>
          <div className="mt-5 hidden md:mt-8 md:block">
            <a href={startHref} className="btn btn-primary">
              {startCta.label}
            </a>
          </div>
        </Reveal>

        <div className="space-y-3">
          {items.map((item, i) => (
            <Reveal key={item.q} index={Math.min(i, 4)}>
              <details name={`${id}-q`} open={i === 0 && id !== "faq"} className="faq faq-card">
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
