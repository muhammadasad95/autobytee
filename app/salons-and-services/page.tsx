import type { Metadata } from "next";
import { LandingPage } from "@/components/product/LandingPage";
import { salonsAndServices as l } from "@/data/landing";

export const metadata: Metadata = {
  title: l.title,
  description: l.description,
  alternates: { canonical: "/salons-and-services" },
  openGraph: { title: `${l.title} | Autobytee`, description: l.description, type: "website", url: "/salons-and-services", images: ["/og-product.jpg"] },
};

export default function Page() {
  return <LandingPage l={l} />;
}
