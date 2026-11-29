import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "@fontsource-variable/bricolage-grotesque/opsz.css";
import { isSet, site } from "@/data/site";
import "./globals.css";

const description =
  "Autobytee builds AI tools, AI chatbots, voice call agents, AI video, websites, mobile apps and SaaS products for businesses worldwide.";

export const metadata: Metadata = {
  ...(isSet(site.url) ? { metadataBase: new URL(site.url) } : {}),
  title: `${site.name} | AI Tools, Chatbots, Websites, Apps & SaaS`,
  description,
  openGraph: {
    title: `${site.name} | AI Tools, Chatbots, Websites, Apps & SaaS`,
    description,
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} antialiased`}>
      <body className="min-h-dvh font-sans">{children}</body>
    </html>
  );
}
