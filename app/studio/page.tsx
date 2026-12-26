import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Faq } from "@/components/Faq";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Process } from "@/components/Process";
import { Results } from "@/components/Results";
import { Services } from "@/components/Services";
import { Work } from "@/components/Work";
import type { Metadata } from "next";
import { faqs } from "@/data/site";

/**
 * The studio homepage as it was before the product site, kept live at /studio
 * with its own title and description so its search listing stays. It is not
 * linked from the header or footer. Visitors reach it from old pages' buttons.
 */
export const metadata: Metadata = {
  title: { absolute: "Autobytee | AI Agents, Automation & Keycloak SSO Studio" },
  description:
    "AI-first software studio: AI agents, voice agents and workflow automation, with Keycloak SSO built in. Fixed scope, billed by milestone, you own the code.",
  alternates: { canonical: "/studio" },
};

/** The FAQ again as structured data, so search engines can show the answers. */
const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

/** Promise → trust → what we sell → proof → how it runs → results → who we are → objections → ask. */
export default function StudioHome() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <Hero />
      <Marquee />
      <Services />
      <Work />
      <Process />
      <Results />
      <About />
      <Faq />
      <Contact />
    </>
  );
}
