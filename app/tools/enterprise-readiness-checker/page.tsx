import type { Metadata } from "next";
import Link from "next/link";
import { ReadinessChecker } from "@/components/ReadinessChecker";
import { Container } from "@/components/ui";
import { readinessQuestions } from "@/data/readiness";
import { site } from "@/data/site";

const path = "/tools/enterprise-readiness-checker";
const description =
  "Is your SaaS ready for enterprise buyers? Answer 10 questions on SSO, audit logs, roles and data separation. Get a score and a fix list. Free, no email needed.";

export const metadata: Metadata = {
  title: "Enterprise Readiness Checker for SaaS (Free)",
  description,
  alternates: { canonical: path },
  openGraph: { title: `Enterprise Readiness Checker | ${site.name}`, description, type: "website", url: path, images: ["/og.jpg"] },
};

const faqs = [
  {
    q: "What does enterprise ready mean for a SaaS product?",
    a: "It means a larger company's IT and security teams can approve it. They usually look at how people sign in, who can see what, whether customers' data is kept apart, what is recorded, and how you handle backups and departures. Each buyer's list is a little different.",
  },
  {
    q: "How is the score worked out?",
    a: "Each question carries points, 100 in total. Yes earns them all, Partly earns half, and No or Not sure earns none. Separated customer data and single sign-on carry the most, at 15 points each. A question that doesn't apply to you is left out. The weights are our own judgement, not an industry standard.",
  },
  {
    q: "Does a high score mean we will pass a security review?",
    a: "No. The checker only knows what you tell it, and every buyer asks for different things. Use it to find gaps early. It is not an audit, and it doesn't replace SOC 2 or ISO 27001.",
  },
  {
    q: "Do you store my answers?",
    a: "No. The score is worked out in your browser and your answers stay there. They reach us only if you choose to send your result with the form at the end.",
  },
  {
    q: "Which gap should we fix first?",
    a: "Separated customer data, because a leak does the most harm. After that, let your deals decide: if a buyer has asked for single sign-on, do that next.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Enterprise Readiness Checker",
      url: `${site.url}${path}`,
      description,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      provider: { "@type": "Organization", name: site.name, url: site.url },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Enterprise Readiness Checker", item: `${site.url}${path}` },
      ],
    },
  ],
};

export default function Page() {
  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="hero pb-14 pt-32 md:pt-40">
        <Container>
          <p className="kicker">Free checker</p>
          <h1 className="display mt-5 max-w-5xl text-[clamp(2.4rem,5.4vw,4.4rem)]">
            Is your SaaS ready for <em>enterprise buyers?</em>
          </h1>
          <p className="mt-6 max-w-3xl text-xl leading-relaxed text-soft">
            Answer {readinessQuestions.length} questions about sign-in, access and customer data. You get a score, and a list of
            what to fix first. No email needed, and your answers stay in your browser.
          </p>
        </Container>
      </header>

      <section className="border-t border-line bg-surface py-14 md:py-20">
        <Container>
          <h2 className="sr-only">The checker</h2>
          <ReadinessChecker />
          <noscript>
            <p className="mt-6 text-soft">The score needs JavaScript. You can still use the questions above as a checklist.</p>
          </noscript>
        </Container>
      </section>

      <section className="border-t border-line py-14 md:py-20">
        <Container>
          <h2 className="display text-[clamp(1.8rem,3.4vw,2.6rem)]">
            Questions about <em>the checker</em>
          </h2>
          <dl className="mt-9 grid gap-x-12 gap-y-9 md:grid-cols-2">
            {faqs.map((f) => (
              <div key={f.q}>
                <dt className="text-lg font-semibold">{f.q}</dt>
                <dd className="mt-2 leading-relaxed text-soft">{f.a}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-12 max-w-3xl leading-relaxed text-soft">
            Made by Autobytee, a software studio whose team runs an identity platform with more than a million logins a day. If
            you would rather have the gaps fixed for you, see{" "}
            <Link href="/services/ai-built-saas-enterprise-readiness" className="link-line">
              enterprise readiness for AI-built SaaS
            </Link>{" "}
            or{" "}
            <Link href="/services/identity-access-management" className="link-line">
              identity and access management
            </Link>
            .
          </p>
        </Container>
      </section>
    </article>
  );
}
