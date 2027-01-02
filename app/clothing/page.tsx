import type { Metadata } from "next";
import { LandingPage } from "@/components/product/LandingPage";
import { clothing as l } from "@/data/landing";

export const metadata: Metadata = {
  title: l.title,
  description: l.description,
  alternates: { canonical: "/clothing" },
  openGraph: { title: `${l.title} | Autobytee`, description: l.description, type: "website", url: "/clothing", images: ["/og-product.jpg"] },
};

export default function Page() {
  return <LandingPage l={l} />;
}
