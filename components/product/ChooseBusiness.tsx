import Link from "next/link";
import { Container } from "../ui";

const kinds = [
  ["Clothing brands", "/clothing"],
  ["Real estate", "/real-estate"],
  ["Restaurants", "/restaurants"],
  ["Clinics", "/clinics"],
  ["Retail shops", "/retail-shops"],
  ["Salons and services", "/salons-and-services"],
  ["Schools", "/schools"],
] as const;

/** Home page strip under the hero: a link to the page made for each kind of business. */
export function ChooseBusiness() {
  return (
    <section aria-labelledby="choose-business" className="py-8 md:py-10">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <h2 id="choose-business" className="text-xl font-semibold md:text-2xl">Choose your business</h2>
          <p className="mt-1 text-base text-soft">See the tools made for it.</p>
          <ul className="mt-4 flex flex-wrap justify-center gap-2">
            {kinds.map(([name, href]) => (
              <li key={href}>
                <Link href={href} className="inline-flex min-h-11 items-center rounded-full border border-line-mid bg-white/70 px-4 py-2 text-base font-semibold hover:border-accent">
                  {name}<span aria-hidden="true" className="ml-2 text-accent">&rarr;</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
