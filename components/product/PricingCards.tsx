import { money, number, pricing, trialLine } from "@/data/product";
import { Check } from "../ui";

/**
 * The three plans. Everything comes from `pricing` in data/product.ts.
 * `compact` is the shorter version used as a teaser on the home page.
 */
export function PricingCards({ compact = false }: { compact?: boolean }) {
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
              <li className="flex items-start gap-3">
                <span className="tick mt-0.5">
                  <Check className="h-3 w-3" />
                </span>
                <span>
                  <strong className="font-semibold">{number(plan.credits)} AI credits</strong> every month
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="tick mt-0.5">
                  <Check className="h-3 w-3" />
                </span>
                <span>{trialLine}</span>
              </li>
              {!compact &&
                plan.limits.map((line) => (
                  <li key={line} className="flex items-start gap-3">
                    <span className="tick mt-0.5">
                      <Check className="h-3 w-3" />
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
            </ul>

            <div className="mt-auto pt-8">
              <a href="/#waitlist" className={`btn w-full ${featured ? "btn-primary" : "btn-ghost"}`}>
                Join the waitlist
              </a>
            </div>
          </div>
        );
      })}
    </div>
  );
}
