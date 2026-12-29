"use client";

import { money, number, pricing } from "@/data/product";
import { Reveal } from "../Reveal";
import { Container } from "../ui";
import { ProductIcon } from "./icons";

type Icon = Parameters<typeof ProductIcon>[0]["name"];


/* ---------- You stay in control ---------- */

const control = [
  ["Ads are always made paused", "Nothing is shown and nothing is spent until you press go."],
  ["You see the most an ad can cost", "You set the daily limit first."],
  ["Offers go only to people who agreed", "Everyone else is left out."],
  ["Your information is yours", "Disconnect an account or export your contacts at any time."],
] as const;

export function Control() {
  return (
    <section id="control" className="pl-final py-10 md:py-24">
      <Container>
        <Reveal>
          <h2 className="display max-w-3xl text-[clamp(2rem,4.6vw,3.6rem)]">
            You stay <em>in control.</em>
          </h2>
        </Reveal>
        <ul className="mt-7 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {control.map(([t, d]) => (
            <li key={t} className="card p-4 sm:p-5">
              <p className="font-display text-[1rem] font-bold leading-snug sm:text-[1.1rem]">{t}</p>
              <p className="mt-1.5 text-[0.9rem] leading-snug text-soft sm:text-base">{d}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ---------- Prices on the home page: one small table, the full one is on /pricing ---------- */

export function PricingMini() {
  const rows: [string, (p: (typeof pricing.plans)[number]) => string][] = [
    ["Businesses", (p) => (p.limits.businesses > 1 ? `Up to ${p.limits.businesses}` : "1")],
    ["Emails a month", (p) => number(p.limits.emailsPerMonth)],
    ["WhatsApp offers", (p) => (p.limits.whatsappOffersPerMonth ? number(p.limits.whatsappOffersPerMonth) : "None")],
    ["Contacts", (p) => number(p.limits.contacts)],
    ["Storage", (p) => `${p.limits.storageGb} GB`],
  ];
  return (
    <div className="mx-auto max-w-3xl overflow-hidden rounded-3xl border border-line-mid bg-white/80">
      <table className="w-full table-fixed border-collapse text-left">
        <caption className="sr-only">The three plans side by side</caption>
        <thead>
          <tr className="align-bottom">
            <th scope="col" className="w-[31%] p-3 sm:p-4"><span className="sr-only">Plan</span></th>
            {pricing.plans.map((p) => (
              <th key={p.id} scope="col" className={`p-3 sm:p-4 ${p.badge ? "bg-[var(--ember-tint)]" : ""}`}>
                <span className="block text-[0.8rem] font-semibold sm:text-base">{p.name}</span>
                <span className="block font-display text-[1.5rem] font-bold leading-none tracking-[-0.04em] sm:text-[2rem]">{money(p.price)}</span>
                <span className="block text-[0.7rem] font-normal text-soft">a month</span>
                {p.badge && <span className="mt-1 hidden max-w-full rounded-full bg-accent px-1.5 py-0.5 text-[0.56rem] font-semibold text-on-accent sm:inline-block sm:px-2 sm:text-[0.62rem]">{p.badge}</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, get]) => (
            <tr key={label} className="border-t border-line">
              <th scope="row" className="p-3 text-[0.78rem] font-normal text-soft sm:p-4 sm:text-[0.95rem]">{label}</th>
              {pricing.plans.map((p) => (
                <td key={p.id} className={`p-3 text-[0.9rem] font-semibold sm:p-4 sm:text-base ${p.badge ? "bg-[var(--ember-tint)]/60" : ""}`}>{get(p)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="border-t border-line px-4 py-3 text-xs text-soft">
        For businesses in any country. Prices are in US dollars. Online store included. The monthly limits are shared across your businesses. {pricing.trialDays} days free, no card.
        <span className="mt-1 block">
          Read our <a className="underline" href="/terms">Terms</a>, <a className="underline" href="/privacy">Privacy Policy</a> and <a className="underline" href="/refund">Refund Policy</a>. Questions: <a className="underline" href="mailto:contact@autobytee.com">contact@autobytee.com</a>.
        </span>
      </p>
    </div>
  );
}
