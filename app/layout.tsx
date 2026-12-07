import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { isSet, site } from "@/data/site";
import "./globals.css";

/*
 * Typefaces, self-hosted from npm (@fontsource-variable) through next/font, so
 * each gets a preload and a size-matched fallback and the build needs no call
 * to Google Fonts.
 *   Plus Jakarta Sans  headings
 *   Inter              body text
 *   JetBrains Mono     small technical tags and figures only
 */
const jakarta = localFont({
  src: "../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2",
  variable: "--font-jakarta",
  weight: "200 800",
  display: "swap",
});

const inter = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

const mono = localFont({
  src: "../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--font-mono-jb",
  weight: "100 800",
  display: "swap",
  preload: false,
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
  themeColor: "#0a0c10",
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
      className={`${jakarta.variable} ${inter.variable} ${mono.variable} antialiased`}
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
