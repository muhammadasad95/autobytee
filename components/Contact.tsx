import { assurances, isSet, nextSteps, site, whatsappUrl } from "@/data/site";
import { CopyEmailButton } from "./CopyEmailButton";
import { Reveal } from "./Reveal";
import { ScopeForm } from "./ScopeForm";
import { Assurances, Chat, Container } from "./ui";

export function Contact() {
  return (
    <section id="contact" tabIndex={-1} className="contact-band relative isolate overflow-clip border-t border-line py-16 md:py-24">
      <div aria-hidden="true" className="contact-rings" />
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <p className="kicker">Start a project</p>
            <h2 id="contact-title" className="display mt-5 text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[1]">
              Tell us what <em className="block">you need built.</em>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-soft md:text-xl">
              Send a short description. We reply with a clear plan, a timeline and a fixed price, and you decide from there.
            </p>

            <ol className="mt-8 max-w-lg space-y-3">
              {nextSteps.map((step, i) => (
                <li key={step} className="flex items-start gap-4">
                  <span className="grid h-8 w-8 flex-none place-items-center rounded-lg border border-accent/50 font-mono text-xs text-coral">
                    {i + 1}
                  </span>
                  <span className="pt-1 font-medium">{step}</span>
                </li>
              ))}
            </ol>

            <div className="mt-9 flex flex-wrap gap-3">
              {isSet(site.calendly) && (
                <a href={site.calendly} target="_blank" rel="noreferrer" className="btn btn-primary">
                  Book a 30-minute call
                  <span className="sr-only">(opens Calendly in a new tab)</span>
                </a>
              )}
              <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="btn btn-wa">
                <Chat />
                WhatsApp {site.whatsapp.display}
              </a>
              <CopyEmailButton email={site.email} />
            </div>

            <Assurances items={assurances} className="mt-9" />
          </Reveal>

          <Reveal index={1}>
            <ScopeForm />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
