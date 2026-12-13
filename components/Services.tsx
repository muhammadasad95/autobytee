import Link from "next/link";
import { cta, iam, services } from "@/data/site";
import { AccessDemo } from "./AccessDemo";
import { Reveal } from "./Reveal";
import { Tilt } from "./Tilt";
import { ArrowRight, Check, Glyph, Plus, Section, SectionHead } from "./ui";

export function Services() {
  return (
    <Section id="services">
      <SectionHead
        kicker="Services"
        title={
          <>
            AI agents and automation, <em>with secure software behind them.</em>
          </>
        }
      >
        Take one service or combine them. The same team scopes, builds and supports all of it.
      </SectionHead>

      {/* What we build, AI first */}
      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {services.map((service, i) => (
          <Reveal key={service.title} index={i % 3}>
            <Tilt as="article" max={6} className="lift group card h-full p-7 md:p-8">
              <div className="tilt-lift flex h-full flex-col">
                <span className="tile">
                  <Glyph name={service.icon} />
                </span>
                <h3 className="display mt-6 text-[1.45rem]">{service.title}</h3>
                <p className="mt-3 font-medium">{service.outcome}</p>
                <p className="mt-3 hidden leading-relaxed text-soft sm:block">{service.body}</p>
                <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                  {service.includes.map((item) => (
                    <li key={item} className="tag">
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/services/${service.slug}`}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-coral"
                >
                  Explore {service.title}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Tilt>
          </Reveal>
        ))}
      </div>

      {/* The security practice: identity and access management */}
      <Reveal
        as="article"
        className="card relative mt-6 overflow-hidden p-6 shadow-[var(--shadow-deep)] md:p-9 lg:p-10"
        style={{
          backgroundImage:
            "radial-gradient(44rem 26rem at 100% 0%, rgb(255 106 61 / 0.14), transparent 70%), linear-gradient(160deg, rgb(27 31 38 / 0.9), var(--slate) 55%)",
        }}
      >
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
          <div>
            <p className="chip">
              <Glyph name="shield" className="h-4 w-4 text-coral" />
              Security practice
            </p>
            <h3 className="mt-5 text-sm font-semibold text-coral">{iam.label}</h3>
            <p className="display mt-3 text-[clamp(1.75rem,3.1vw,2.7rem)]">
              {iam.headline} <em>{iam.accent}</em>
            </p>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-soft">{iam.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={cta.href} data-need={iam.need} className="btn btn-primary">
                {iam.cta}
              </a>
              <Link href="/services/identity-access-management" className="btn btn-ghost">
                Explore IAM services
              </Link>
              <Link href="/services/keycloak-consulting" className="btn btn-ghost">
                Keycloak consulting
              </Link>
            </div>
          </div>
          <AccessDemo />
        </div>

        <h4 className="mt-9 border-t border-line pt-7 font-display text-xl font-bold tracking-[-0.02em]">What we deliver</h4>
        {/* Small screens: one line each, opening on tap. Larger screens: the full grid below. */}
        <div className="mt-4 md:hidden">
          {iam.delivers.map((item) => (
            <details key={item.title} className="faq border-b border-line">
              <summary className="flex items-center justify-between gap-4 py-4 font-semibold">
                {item.title}
                <span className="mark grid h-8 w-8 flex-none place-items-center rounded-lg border border-line-strong">
                  <Plus className="h-3.5 w-3.5" />
                </span>
              </summary>
              <p className="pb-5 leading-relaxed text-soft">{item.body}</p>
            </details>
          ))}
        </div>
        <ul className="mt-6 hidden gap-x-10 gap-y-7 md:grid md:grid-cols-2 xl:grid-cols-3">
          {iam.delivers.map((item) => (
            <li key={item.title} className="flex gap-3">
              <span className="tick mt-0.5">
                <Check className="h-3 w-3" />
              </span>
              <div>
                <p className="font-semibold">{item.title}</p>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed text-soft">{item.body}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-5 rounded-2xl border border-line-mid bg-ground/60 p-6 sm:flex-row sm:items-center sm:gap-8 md:p-7">
          <p className="flex-none">
            <span className="display block text-6xl text-coral md:text-7xl">{iam.proof.figure}</span>
            <span className="mt-1 block max-w-[11rem] text-sm text-soft">{iam.proof.figureLabel}</span>
          </p>
          <div className="sm:border-l sm:border-line sm:pl-8">
            <p className="text-lg leading-relaxed">{iam.proof.line}</p>
            <Link href={`/work/${iam.proof.slug}`} className="link-line mt-3 inline-flex items-center gap-2 text-sm">
              Read the IAM case study
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
