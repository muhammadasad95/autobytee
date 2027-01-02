import type { Metadata } from "next";
import { LandingPage } from "@/components/product/LandingPage";
import { retailShops as l } from "@/data/landing";

export const metadata: Metadata = {
  title: l.title,
  description: l.description,
  alternates: { canonical: "/retail-shops" },
  openGraph: { title: `${l.title} | Autobytee`, description: l.description, type: "website", url: "/retail-shops", images: ["/og-product.jpg"] },
};

export default function Page() {
  return <LandingPage l={l} />;
}
