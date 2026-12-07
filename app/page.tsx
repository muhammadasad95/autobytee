import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Services } from "@/components/Services";
import { About } from "@/components/About";
import { Results } from "@/components/Results";
import { Process } from "@/components/Process";
import { Projects } from "@/components/Projects";
import { Faq } from "@/components/Faq";
import { FloatingCta } from "@/components/FloatingCta";
import { FooterCta } from "@/components/FooterCta";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        <Services />
        <About />
        <Results />
        <Process />
        <Projects />
        <Faq />
      </main>
      <FloatingCta />
      <FooterCta />
    </>
  );
}
