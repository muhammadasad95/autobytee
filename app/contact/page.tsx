import type { Metadata } from "next";
import { ContactForm } from "@/components/product/ContactForm";
import { Container } from "@/components/ui";
import { site } from "@/data/site";

const title = "Contact";
const description = "Write to Autobytee. A real person replies by email. Questions about the product, pricing, your waitlist place or a payment.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title: `${title} | Autobytee`, description, type: "website", url: "/contact", images: ["/og-product.jpg"] },
};

export default function ContactPage() {
  return (
    <article>
      <header className="hero pb-12 pt-32 md:pt-40">
        <Container>
          <p className="kicker">Contact</p>
          <h1 className="display mt-5 max-w-4xl text-[clamp(2.4rem,5.4vw,4.4rem)]">
            Talk to <em>a real person.</em>
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-soft">
            Questions about Autobytee, the price, your place on the waitlist or a payment? Write to us and we will reply by email.
          </p>
        </Container>
      </header>

      <section className="border-t border-line py-14 md:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <h2 className="display text-[1.6rem]">Email</h2>
              <p className="mt-3 text-lg">
                <a href={`mailto:${site.email}`} className="link-line break-all">
                  {site.email}
                </a>
              </p>
              <p className="mt-4 max-w-sm leading-relaxed text-soft">We read every message. For a payment question, include the email you signed up with.</p>
            </div>
            <ContactForm />
          </div>
        </Container>
      </section>
    </article>
  );
}
