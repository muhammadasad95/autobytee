import { assurances, site, whatsappUrl } from "@/data/site";
import { CopyEmailButton } from "./CopyEmailButton";
import { ScopeForm } from "./ScopeForm";
import { Assurances, Chat, Container } from "./ui";

export function Contact() {
  return (
    <section id="contact" tabIndex={-1} className="contact-band border-t border-line py-20 md:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="kicker">Start a project</p>
            <h2 id="contact-title" className="display mt-5 text-[clamp(2.4rem,5.2vw,4.4rem)]">
              Tell us what <em>you need built.</em>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-soft md:text-xl">
              Send a short description. We reply with a clear plan, a timeline and a fixed price, and you decide from there.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="btn btn-wa">
                <Chat />
                WhatsApp {site.whatsapp.display}
              </a>
              <CopyEmailButton email={site.email} />
            </div>

            <Assurances items={assurances} className="mt-10 flex-col gap-y-3.5" />
          </div>

          <ScopeForm />
        </div>
      </Container>
    </section>
  );
}
