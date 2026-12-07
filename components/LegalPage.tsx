import type { ReactNode } from "react";
import { Container } from "./ui";

/** Shared layout for the Privacy Policy and Terms pages. */
export function LegalPage({ title, updated, children }: { title: ReactNode; updated: string; children: ReactNode }) {
  return (
    <article>
      <header className="hero pb-12 pt-32 md:pt-40">
        <Container>
          <h1 className="display text-[clamp(2.4rem,5.4vw,4.2rem)]">{title}</h1>
          <p className="mt-5 text-soft">Last updated {updated}</p>
        </Container>
      </header>
      <section className="border-t border-line py-14 md:py-20">
        <Container>
          <div className="prose-legal max-w-3xl">{children}</div>
        </Container>
      </section>
    </article>
  );
}
