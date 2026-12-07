import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { GeistSans } from "geist/font/sans";
import { isSet, site } from "@/data/site";
import "./globals.css";

/* Display face, loaded through next/font so it gets a preload and a
   size-matched fallback (no jump when the real font arrives). */
const bricolage = localFont({
  src: "../node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-opsz-normal.woff2",
  variable: "--font-bricolage",
  weight: "200 800",
  display: "swap",
});

const title = `${site.name} | AI Agents, Automation, Apps, SaaS & Websites`;
const description =
  "Autobytee is a software and AI studio. We build custom AI agents and automation, web and mobile apps, SaaS and B2B platforms, and websites, for a fixed scope billed by milestone.";

export const metadata: Metadata = {
  ...(isSet(site.url) ? { metadataBase: new URL(site.url) } : {}),
  title,
  description,
  openGraph: { title, description, type: "website" },
};

/** Browser chrome colour. Matches --bg-primary in globals.css. */
export const viewport: Viewport = {
  themeColor: "#f6f4ef",
};

/**
 * Runs before first paint. It marks the page as script-enabled, which is what
 * allows the scroll reveals to start hidden. If the page has not come alive
 * four seconds later (script blocked or failed), the mark is removed and
 * everything is simply visible.
 */
const boot = `(function(d){d.setAttribute("data-js","");setTimeout(function(){if(!window.__abReady)d.removeAttribute("data-js")},4000)})(document.documentElement)`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${bricolage.variable} antialiased`}
      // The boot script adds data-js before React attaches.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body className="min-h-dvh font-sans">{children}</body>
    </html>
  );
}
