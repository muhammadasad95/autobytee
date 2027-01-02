import type { Metadata } from "next";
import { LandingPage } from "@/components/product/LandingPage";
import { restaurants as l } from "@/data/landing";

export const metadata: Metadata = {
  title: l.title,
  description: l.description,
  alternates: { canonical: "/restaurants" },
  openGraph: { title: `${l.title} | Autobytee`, description: l.description, type: "website", url: "/restaurants", images: ["/og-product.jpg"] },
};

export default function Page() {
  return <LandingPage l={l} />;
}
