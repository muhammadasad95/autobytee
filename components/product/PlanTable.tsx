import type { ReactNode } from "react";
import { number, pricing } from "@/data/product";
import { Soon } from "./PricingCards";

/**
 * The full comparison, grouped. Every number comes from `pricing` (data/product.ts),
 * which copies the app's own plan data. On a computer it is a table; on a phone each
 * row becomes a small stacked list, so nothing needs sideways scrolling.
 */

type Cell = { v: ReactNode; soon?: boolean };
type Row = { label: string; cells: [Cell, Cell, Cell] };
type Group = { title: string; rows: Row[] };

const [starter, growth, pro] = pricing.plans;
const each = (v: ReactNode, soon = false): [Cell, Cell, Cell] => [{ v, soon }, { v, soon }, { v, soon }];
const num = (get: (p: (typeof pricing.plans)[number]) => number, soon = false): [Cell, Cell, Cell] =>
  [starter, growth, pro].map((p) => ({ v: number(get(p)), soon })) as [Cell, Cell, Cell];
const yes = "Included";

const c = pricing.creditCost;
const groups: Group[] = [
  {
    title: "Messages",
    rows: [
      { label: "Emails a month", cells: num((p) => p.limits.emailsPerMonth) },
      {
        label: "WhatsApp offers a month",
        cells: [starter, growth, pro].map((p) => ({ v: p.limits.whatsappOffersPerMonth ? number(p.limits.whatsappOffersPerMonth) : "Not included", soon: p.limits.whatsappOffersPerMonth > 0 })) as [Cell, Cell, Cell],
      },
      { label: "One inbox", cells: each(yes) },
    ],
  },
  {
    title: "Marketing",
    rows: [
      { label: "Plan posts and get caption ideas", cells: each(yes) },
      { label: "Posting for you on Facebook and Instagram", cells: each("", true) },
      { label: "Facebook and Instagram ads", cells: [starter, growth, pro].map((p) => ({ v: p.limits.ads ? yes : "Not included", soon: p.limits.ads })) as [Cell, Cell, Cell] },
      { label: "Weekly summary email", cells: each(yes) },
    ],
  },
  {
    title: "Selling",
    rows: [
      { label: "Contacts", cells: num((p) => p.limits.contacts) },
      { label: "Bring contacts in or take them out", cells: each(yes) },
      { label: "Bookings", cells: each(yes) },
      { label: "Deals", cells: each(yes) },
    ],
  },
  {
    title: "AI",
    rows: [
      { label: "AI credits a month", cells: num((p) => p.credits, true) },
      { label: "Pictures it can make", cells: num((p) => Math.floor(p.credits / c.picture), true) },
      { label: "Short reels it can make", cells: num((p) => Math.floor(p.credits / c.reel), true) },
    ],
  },
  {
    title: "Team and storage",
    rows: [
      { label: "Businesses", cells: [starter, growth, pro].map((p) => ({ v: p.limits.businesses > 1 ? `Up to ${p.limits.businesses}` : "1", soon: p.limits.businesses > 1 })) as [Cell, Cell, Cell] },
      { label: "Limits and credits across businesses", cells: each("Shared, not multiplied") },
      { label: "Team members", cells: num((p) => p.limits.teamMembers) },
      { label: "Online store on an autobytee.com address", cells: each(yes) },
      { label: "Storage", cells: [starter, growth, pro].map((p) => ({ v: `${p.limits.storageGb} GB` })) as [Cell, Cell, Cell] },
    ],
  },
];

const value = (cell: Cell) => (
  <>
    {cell.v}
    {cell.soon && <Soon />}
  </>
);

export function PlanTable() {
  return (
    <div className="space-y-8">
      {groups.map((group) => (
        <section key={group.title} aria-labelledby={`g-${group.title}`}>
          <h3 id={`g-${group.title}`} className="display text-[1.35rem]">
            {group.title}
          </h3>

          {/* Computer: a table */}
          <table className="mt-3 hidden w-full table-fixed border-collapse text-left md:table">
            <caption className="sr-only">{group.title}</caption>
            <thead>
              <tr className="border-b border-line-mid text-sm text-soft">
                <th scope="col" className="w-[34%] py-2 pr-4 font-medium">
                  <span className="sr-only">What you get</span>
                </th>
                {pricing.plans.map((p) => (
                  <th key={p.id} scope="col" className="py-2 pr-4 font-display font-bold text-fg">
                    {p.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {group.rows.map((row) => (
                <tr key={row.label} className="border-b border-line">
                  <th scope="row" className="py-3 pr-4 font-normal text-soft">
                    {row.label}
                  </th>
                  {row.cells.map((cell, i) => (
                    <td key={i} className="py-3 pr-4 font-medium">
                      {value(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          {/* Phone: each row is a small list */}
          <dl className="mt-3 divide-y divide-line md:hidden">
            {group.rows.map((row) => (
              <div key={row.label} className="py-3">
                <dt className="text-soft">{row.label}</dt>
                <dd className="mt-2 grid grid-cols-3 gap-2 text-[0.95rem] font-medium">
                  {row.cells.map((cell, i) => (
                    <span key={i} className="min-w-0">
                      <span className="block text-[0.7rem] font-normal uppercase tracking-wide text-faint">{pricing.plans[i].name}</span>
                      {cell.v || <span className="text-soft">·</span>}
                      {cell.soon && <span className="mt-1 block text-[0.68rem] font-normal text-soft">Coming soon</span>}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}
