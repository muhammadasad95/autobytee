import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { GeistSans } from "geist/font/sans";
import { isSet, site } from "@/data/site";
import "./globals.css";

/* Display and accent faces, loaded through next/font so each gets a preload
   and a size-matched fallback (no jump when the real font arrives). */
const bricolage = localFont({
  src: "../node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-opsz-normal.woff2",
  variable: "--font-bricolage",
  weight: "200 800",
  display: "swap",
});

const fraunces = localFont({
  src: "../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-wght-italic.woff2",
  variable: "--font-fraunces",
  weight: "100 900",
  style: "italic",
  display: "swap",
});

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

/** Browser chrome colour. Matches --bg-primary in globals.css. */
export const viewport: Viewport = {
  themeColor: "#060a1a",
};

/**
 * Runs before first paint. It marks the page as script-enabled, which is what
 * allows the scroll reveals to start hidden and the pinned sections to pin.
 * If the page has not come alive four seconds later (script blocked or
 * failed), the mark is removed and everything falls back to plain, visible,
 * unpinned content.
 */
const boot = `(function(d){d.setAttribute("data-js","");setTimeout(function(){if(!window.__abReady)d.removeAttribute("data-js")},4000)})(document.documentElement)`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${bricolage.variable} ${fraunces.variable} antialiased`}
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
