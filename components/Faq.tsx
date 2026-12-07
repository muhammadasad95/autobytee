import { cta, faqs, whatsappUrl } from "@/data/site";
import { Chat, Heading, Plus, Section } from "./ui";

export function Faq() {
  return (
    <Section id="faq" tone="surface">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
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
            <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="btn btn-wa">
              <Chat />
              WhatsApp
            </a>
          </div>
        </div>

        <div>
          {faqs.map((item) => (
            <details key={item.q} className="faq border-b border-line-mid first:border-t">
              <summary className="flex items-center justify-between gap-6 py-6">
                <h3 className="display text-xl md:text-[1.4rem]">{item.q}</h3>
                <span className="mark grid h-10 w-10 flex-none place-items-center rounded-xl border border-line-strong">
                  <Plus />
                </span>
              </summary>
              <p className="max-w-2xl pb-7 text-lg leading-relaxed text-soft">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
