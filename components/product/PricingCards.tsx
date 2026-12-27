import { waitlistCta } from "@/data/site";
import type { ReactNode } from "react";
import { money, number, pricing, trialLine, type Plan } from "@/data/product";
import { Check } from "../ui";

const B = ({ children }: { children: ReactNode }) => <strong className="font-semibold">{children}</strong>;
export const Soon = () => <span className="ml-2 whitespace-nowrap rounded-full border border-line-mid px-2 py-0.5 align-middle text-[0.68rem] font-medium text-soft">Coming soon</span>;

/** The same lines, in the same order, on every card. Only limits the app really has. */
function cardLines(plan: Plan) {
  const l = plan.limits;
  const c = pricing.creditCost;
  const pictures = Math.floor(plan.credits / c.picture);
  const reels = Math.floor(plan.credits / c.reel);
  return [
    l.businesses > 1
      ? { key: "biz", node: <><B>Up to {l.businesses}</B> businesses</>, soon: true, sub: "Limits and credits are shared across them" }
      : { key: "biz", node: <><B>1</B> business</> },
    { key: "team", node: <><B>{number(l.teamMembers)}</B> team {l.teamMembers === 1 ? "member" : "members"}</> },
    { key: "emails", node: <><B>{number(l.emailsPerMonth)}</B> emails a month</> },
    l.whatsappOffersPerMonth > 0
      ? { key: "wa", node: <><B>{number(l.whatsappOffersPerMonth)}</B> WhatsApp offers a month</>, soon: true }
      : { key: "wa", node: <><B>No</B> WhatsApp offers</>, off: true },
    { key: "contacts", node: <><B>{number(l.contacts)}</B> contacts</> },
    { key: "storage", node: <><B>{l.storageGb} GB</B> storage</> },
    {
      key: "ai",
      node: <><B>{number(plan.credits)}</B> AI credits a month</>,
      soon: true,
      sub: `For example ${number(pictures)} pictures or ${number(reels)} short reels`,
    },
    l.ads
      ? { key: "ads", node: <>Facebook and Instagram ads</>, soon: true }
      : { key: "ads", node: <><B>No</B> Facebook and Instagram ads</>, off: true },
    { key: "core", node: <>Inbox, bookings and deals</> },
    { key: "store", node: <>Online store on an autobytee.com address</> },
    { key: "trial", node: <>{trialLine}</> },
  ] as { key: string; node: ReactNode; soon?: boolean; off?: boolean; sub?: string }[];
}

/**
 * The three plans. Everything comes from `pricing` in data/product.ts.
 */
export function PricingCards() {
  const founding = pricing.foundingMember;
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {pricing.plans.map((plan) => {
        const featured = plan.badge === "Recommended";
        return (
          <div
            key={plan.id}
            className={`card relative flex flex-col p-6 md:p-7 ${featured ? "form-card" : ""}`}
            data-plan={plan.id}
          >
            {plan.badge && (
              <span className="absolute -top-3 left-6 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-on-accent">{plan.badge}</span>
            )}
            <h3 className="display text-[1.6rem]">{plan.name}</h3>
            <p className="mt-1.5 min-h-[3rem] text-soft">{plan.suits}</p>

            <p className="mt-5 flex items-baseline gap-2">
              <span className="font-display text-[3rem] font-bold leading-none tracking-[-0.04em]">{money(plan.price)}</span>
              <span className="text-soft">a month</span>
            </p>
            {/* FOUNDING-MEMBER SLOT: shown only when pricing.foundingMember.enabled is true. It is off. */}
            {founding.enabled && founding.label && <p className="mt-2 text-sm font-semibold text-coral">{founding.label}</p>}

            <ul className="mt-6 space-y-3 text-[0.98rem]">
              {cardLines(plan).map((line) => (
                <li key={line.key} className="flex items-start gap-3">
                  {line.off ? (
                    <span aria-hidden="true" className="mt-0.5 grid h-[1.15rem] w-[1.15rem] flex-none place-items-center rounded-full bg-black/[0.06]">
                      <span className="block h-[2px] w-2 rounded bg-faint" />
                    </span>
                  ) : (
                    <span className="tick mt-0.5">
                      <Check className="h-3 w-3" />
                    </span>
                  )}
                  <span className={line.off ? "text-soft" : undefined}>
                    {line.off && <span className="sr-only">Not included: </span>}
                    {line.node}
                    {line.soon && <Soon />}
                    {line.sub && <span className="block text-[0.82rem] text-faint">{line.sub}</span>}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-8">
              <a href={waitlistCta.href} className={`btn w-full ${featured ? "btn-primary" : "btn-ghost"}`}>
                {waitlistCta.label}
              </a>
            </div>
          </div>
        );
      })}
    </div>
  );
}
