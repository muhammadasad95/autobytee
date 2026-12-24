import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ReturnScroll } from "@/components/ReturnScroll";
import { SmoothScroll } from "@/components/SmoothScroll";
import { isSet, metaPixelId, site } from "@/data/site";
import { MetaPixel } from "@/components/MetaPixel";
import "./globals.css";

/*
 * Typefaces, self-hosted from npm (@fontsource-variable) through next/font, so
 * each gets a size-matched fallback and nothing is fetched from Google.
 *   Plus Jakarta Sans   headings
 *   Newsreader Italic   the accent words inside headings
 *   Inter               body text
 *   JetBrains Mono      small system details only
 */
const jakarta = localFont({
  src: "../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2",
  variable: "--font-jakarta",
  weight: "200 800",
  display: "swap",
});

// A 20 KB cut of Newsreader Italic made for headings (see app/fonts/README.md).
const newsreader = localFont({
  src: "./fonts/newsreader-italic.woff2",
  variable: "--font-newsreader",
  weight: "500",
  style: "italic",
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

const title = `${site.name} | AI Agents, Automation & Keycloak SSO Studio`;
const description =
  "AI-first software studio: AI agents, voice agents and workflow automation, with Keycloak SSO built in. Fixed scope, billed by milestone, you own the code.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description,
  openGraph: {
    title,
    description,
    type: "website",
    url: site.url,
    siteName: site.name,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Autobytee: AI agents that answer, book and automate, built secure" }],
  },
  twitter: { card: "summary_large_image" },
};

/** Browser chrome colour. Matches --ink in globals.css. */
export const viewport: Viewport = {
  themeColor: "#07080a",
};

/**
 * Runs before first paint. It marks the page as script-enabled, which is what
 * allows the scroll reveals to start hidden. If the page has not come alive
 * four seconds later (script blocked or failed), the mark is removed and
 * everything is simply visible.
 */
const boot = `(function(d){d.setAttribute("data-js","");setTimeout(function(){if(!window.__abReady)d.removeAttribute("data-js")},4000)})(document.documentElement)`;

/** Meta Pixel base code: loads fbevents.js and records the first page view. */
const pixel = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${metaPixelId}');fbq('track','PageView');`;

/** Structured data for search engines: who we are, and the site itself. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
      logo: `${site.url}/logo.png`,
      image: `${site.url}/og.jpg`,
      description,
      email: site.email,
      address: { "@type": "PostalAddress", streetAddress: site.address.street, addressLocality: site.address.locality, addressCountry: site.address.countryCode },
      sameAs: Object.values(site.links).filter(isSet),
      areaServed: "Worldwide",
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: site.email,
      },
      knowsAbout: [
        "AI agents",
        "AI voice agents",
        "Workflow automation",
        "Identity and access management",
        "Keycloak",
        "Single sign-on",
        "OpenID Connect",
        "SAML 2.0",
        "SaaS development",
        "Web and mobile applications",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      inLanguage: "en",
      publisher: { "@id": `${site.url}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${newsreader.variable} ${inter.variable} ${mono.variable} antialiased`}
      // The boot script adds data-js before React attaches.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <script dangerouslySetInnerHTML={{ __html: pixel }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="min-h-dvh font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <SmoothScroll />
        <ReturnScroll />
        <MetaPixel />
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img height="1" width="1" style={{ display: "none" }} alt="" src={`https://www.facebook.com/tr?id=${metaPixelId}&ev=PageView&noscript=1`} />
        </noscript>
        <script async src="https://staging-admin.autobytee.com/api/v1/site/tracker.js" data-key="ak_7RdcRcPMsAOZeRGI_GBq8ald"></script>
      </body>
    </html>
  );
}
