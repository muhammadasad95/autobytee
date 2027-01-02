import type { Metadata } from "next";
import { BeforeAfter, FinalCta, HomeFaq, PricingTeaser, ProductHero, SetupScene } from "@/components/product/HomeSections";
import { ChooseBusiness } from "@/components/product/ChooseBusiness";
import { Control } from "@/components/product/HomeV3";
import { FindAnswerKeep, KindSwitcher } from "@/components/product/HomeV4";
import { homeFaqs, pricing, product } from "@/data/product";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: { absolute: product.title },
  description: product.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: product.title,
    description: product.description,
    type: "website",
    url: site.url,
    siteName: site.name,
    images: [{ url: "/og-product.jpg", width: 1200, height: 630, alt: "Autobytee: one online app to find, answer and keep your customers" }],
  },
  twitter: { card: "summary_large_image", title: product.title, description: product.description, images: ["/og-product.jpg"] },
};

/** The product as structured data. The Organization (who we are) stays in app/layout.tsx. */
const productLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": `${site.url}/#product`,
      name: product.name,
      url: site.url,
      description: product.description,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      image: `${site.url}/og-product.jpg`,
      publisher: { "@id": `${site.url}/#organization` },
      offers: pricing.plans.map((plan) => ({
        "@type": "Offer",
        name: plan.name,
        price: plan.price,
        priceCurrency: pricing.currency,
        url: `${site.url}/pricing`,
        availability: "https://schema.org/InStock",
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: homeFaqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
};

/** Promise → set-up → find, answer, keep → your kind of business → control → who → one login → price → questions → ask. */
export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd) }} />
      <ProductHero />
      <ChooseBusiness />
      <SetupScene />
      <FindAnswerKeep />
      <KindSwitcher />
      <Control />
      <BeforeAfter />
      <PricingTeaser />
      <HomeFaq />
      <FinalCta />
    </>
  );
}
