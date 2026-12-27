import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SitePageView } from "@/components/product/SitePageView";
import { allPages, pagePath } from "@/data/sitePages";

const group = "features";
const pages = allPages.filter((p) => p.group === group);

export const dynamicParams = false;
export function generateStaticParams() {
  return pages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = pages.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: pagePath(p) },
    openGraph: { title: `${p.title} | Autobytee`, description: p.description, type: "website", url: pagePath(p), images: ["/og-product.jpg"] },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = pages.find((x) => x.slug === slug);
  if (!p) notFound();
  return <SitePageView page={p} />;
}
