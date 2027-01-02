import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui";
import { landings, launchOffer } from "@/data/landing";
import { pricing } from "@/data/product";

const title = "Choose your business";
const description = "Pick your kind of business and see the Autobytee tools made for it. Free for 7 days, no card.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/start" },
  openGraph: { title: `${title} | Autobytee`, description, type: "website", url: "/start", images: ["/og-product.jpg"] },
};

const names: Record<string, string> = {
  clothing: "Clothing brands",
  "real-estate": "Real estate",
  restaurants: "Restaurants",
  clinics: "Clinics",
  "retail-shops": "Retail shops",
  "salons-and-services": "Salons and services",
  schools: "Schools",
};

export default function Page() {
  return (
    <main id="main" className="pt-28 pb-16 md:pt-36 md:pb-24">
      <Container>
        <div className="mx-auto max-w-xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-accent">Autobytee</p>
          <h1 className="display mt-3 text-[clamp(2.3rem,7vw,3.6rem)] leading-[1.05]">Choose your business</h1>
          <p className="mt-4 text-[1.15rem] leading-relaxed text-soft">See the tools made for your kind of business. {pricing.trialDays} days free. No card needed.</p>
          {launchOffer.show && <p className="mt-4 rounded-xl bg-[var(--ember-tint)] px-4 py-3 text-base font-semibold">{launchOffer.line}</p>}
          <ul className="mt-7 space-y-3">
            {landings.map((l) => (
              <li key={l.slug}>
                <Link href={`/${l.slug}`} className="flex min-h-[4.25rem] items-center justify-between gap-4 rounded-2xl border border-line-mid bg-raised px-5 py-4 text-xl font-semibold transition hover:border-accent">
                  <span>{names[l.slug] ?? l.plural}</span>
                  <span aria-hidden="true" className="text-accent">&rarr;</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-7 text-base text-soft">Another kind of business? <Link href="/" className="underline underline-offset-2">See everything Autobytee does</Link>.</p>
        </div>
      </Container>
    </main>
  );
}
