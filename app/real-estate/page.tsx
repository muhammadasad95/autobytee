import type { Metadata } from "next";
import { LandingPage } from "@/components/product/LandingPage";
import { realEstate as l } from "@/data/landing";

export const metadata: Metadata = {
  title: l.title,
  description: l.description,
  alternates: { canonical: "/real-estate" },
  openGraph: { title: `${l.title} | Autobytee`, description: l.description, type: "website", url: "/real-estate", images: ["/og-product.jpg"] },
};

export default function Page() {
  return <LandingPage l={l} />;
}
