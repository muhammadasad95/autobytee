import Link from "next/link";

const kinds = [
  ["Clothing brands", "/clothing"],
  ["Real estate", "/real-estate"],
  ["Restaurants", "/restaurants"],
  ["Clinics", "/clinics"],
  ["Retail shops", "/retail-shops"],
  ["Salons and services", "/salons-and-services"],
  ["Schools", "/schools"],
] as const;

/** Home page hero, under the buttons: a link to the page made for each kind of business. */
export function ChooseBusiness() {
  return (
    <nav aria-labelledby="choose-business" className="mx-auto mt-7 max-w-4xl">
      <h2 id="choose-business" className="text-base font-semibold md:text-lg">Choose your business</h2>
      <ul className="mt-3 flex flex-wrap justify-center gap-2">
        {kinds.map(([name, href]) => (
          <li key={href}>
            <Link href={href} className="inline-flex min-h-10 items-center rounded-full border border-line-mid bg-white/70 px-3.5 py-1.5 text-[0.95rem] font-semibold hover:border-accent">
              {name}<span aria-hidden="true" className="ml-1.5 text-accent">&rarr;</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
