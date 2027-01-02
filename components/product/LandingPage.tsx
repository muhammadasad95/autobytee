import Link from "next/link";
import { ProductFaq } from "./ProductFaq";
import { ArrowRight, Container } from "../ui";
import { site, signInLink, startCta } from "@/data/site";
import { pricing } from "@/data/product";
import { landings, launchOffer, signupKindInLink, type Landing, type LandingShot } from "@/data/landing";

function Shot({ shot, priority = false }: { shot: LandingShot; priority?: boolean }) {
  return (
    <figure className="m-0 min-w-0">
      <div className={`rounded-2xl border border-line-mid bg-[#0b0c0f] shadow-[0_40px_80px_-40px_rgb(60_20_5/0.55)] ${shot.wide ? "overflow-x-auto" : "overflow-hidden"}`} tabIndex={shot.wide ? 0 : undefined}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} loading={priority ? "eager" : "lazy"} decoding="async" className={`block h-auto ${shot.wide ? "w-[46rem] max-w-none md:w-full" : "w-full"}`} />
      </div>
      <figcaption className="mt-2 text-sm text-faint">A real Autobytee screen with sample data.{shot.wide && <span className="md:hidden"> Swipe to see all of it.</span>}</figcaption>
    </figure>
  );
}

export function landingLd(l: Landing) {
  const url = `${site.url}/${l.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": `${url}#page`, url, name: l.title, description: l.description, dateModified: l.updated, isPartOf: { "@id": `${site.url}/#website` }, about: { "@id": `${site.url}/#product` } },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Autobytee", item: site.url }, { "@type": "ListItem", position: 2, name: l.kicker, item: url }] },
      { "@type": "FAQPage", mainEntity: l.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
}

export function LandingPage({ l }: { l: Landing }) {
  const start = signupKindInLink && l.signupKind ? `${startCta.href}?kind=${l.signupKind}` : startCta.href;
  const others = landings.filter((x) => x.slug !== l.slug);
  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(landingLd(l)) }} />
      <header className="hero pb-12 pt-28 md:pt-36">
        <Container>
          <div className={l.hero?.wide ? "grid gap-10" : "grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14"}>
            <div className="min-w-0 max-w-3xl">
              <p className="kicker">{l.kicker}</p>
              <h1 className="display mt-4 text-[clamp(2.3rem,5vw,4rem)]">{l.h1}</h1>
              <p className="mt-5 max-w-xl text-[1.15rem] leading-relaxed text-soft md:text-xl">{l.intro}</p>
              {l.hero && <ul className="mt-5 space-y-2">
                {l.rows[0].points.map((p) => (
                  <li key={p} className="flex gap-3 text-[1.05rem] leading-snug"><span aria-hidden="true" className="mt-2 h-2 w-2 flex-none rounded-full bg-accent" /><span>{p}</span></li>
                ))}
              </ul>}
              <p className="mt-7 flex flex-wrap items-center gap-3">
                <a href={start} className="btn btn-primary">{startCta.label}<ArrowRight /></a>
                <Link href="/pricing" className="btn btn-ghost">See prices</Link>
              </p>
              <p className="mt-3 text-base text-soft">{pricing.trialDays} days free. No card needed.</p>
              {launchOffer.show && <p className="mt-2 text-base font-semibold text-coral">{launchOffer.line}</p>}
            </div>
            {l.hero ? <Shot shot={l.hero} priority /> : l.day && (
              <div className="card p-6 md:p-8">
                <p className="font-display text-[1.3rem] font-bold">{l.day.title}</p>
                <ol className="mt-4 space-y-3">
                  {l.day.steps.map((t, i) => (
                    <li key={t} className="flex gap-3 text-[1.05rem] leading-snug">
                      <span aria-hidden="true" className="grid h-7 w-7 flex-none place-items-center rounded-full bg-accent font-display text-base font-bold text-on-accent">{i + 1}</span>
                      <span className="pt-0.5">{t}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </Container>
      </header>

      {(l.hero ? l.rows.slice(1) : []).map((r, i) => (
        <section key={r.title} className={`${i % 2 === 0 ? "bg-surface" : ""} py-12 md:py-20`} aria-labelledby={`row-${i}`}>
          <Container>
            <div className={r.shot?.wide ? "grid gap-8" : "grid items-center gap-8 lg:grid-cols-2 lg:gap-14"}>
              <div className={r.shot?.wide ? "max-w-3xl" : i % 2 === 1 ? "lg:order-2" : ""}>
                <p className="kicker">{r.kicker}</p>
                <h2 id={`row-${i}`} className="display mt-3 text-[clamp(1.7rem,3.2vw,2.5rem)]">{r.title}</h2>
                <p className="mt-4 text-[1.1rem] leading-relaxed text-soft">{r.body}</p>
                <ul className="mt-5 space-y-2.5">
                  {r.points.map((p) => (
                    <li key={p} className="flex gap-3 text-[1.05rem] leading-snug">
                      <span aria-hidden="true" className="mt-2 h-2 w-2 flex-none rounded-full bg-accent" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {r.shot && <div className={`min-w-0 ${!r.shot.wide && i % 2 === 1 ? "lg:order-1" : ""}`}><Shot shot={r.shot} /></div>}
            </div>
          </Container>
        </section>
      ))}

      {!l.hero && (
        <section className="bg-surface py-12 md:py-20">
          <Container>
            <h2 className="display text-[clamp(1.7rem,3.2vw,2.5rem)]">What {l.plural} can do with it</h2>
            <ul className="mt-6 grid gap-4 md:grid-cols-2">
              {l.rows.map((r) => (
                <li key={r.title} className="card p-6">
                  <p className="kicker">{r.kicker}</p>
                  <h3 className="mt-2 font-display text-[1.4rem] font-bold leading-snug">{r.title}</h3>
                  <p className="mt-2 text-[1.05rem] leading-relaxed text-soft">{r.body}</p>
                  <ul className="mt-4 space-y-2">
                    {r.points.map((p) => (
                      <li key={p} className="flex gap-3 text-base leading-snug"><span aria-hidden="true" className="mt-2 h-2 w-2 flex-none rounded-full bg-accent" /><span>{p}</span></li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <section className="py-12 md:py-20">
        <Container>
          <h2 className="display text-[clamp(1.7rem,3.2vw,2.5rem)]">Also made for {l.plural}</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {l.also.map((a) => (
              <li key={a.t} className="card p-5">
                <strong className="block font-display text-[1.15rem] font-bold leading-snug">{a.t}</strong>
                <span className="mt-1 block text-[1.02rem] leading-snug text-soft">{a.d}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-surface py-12 md:py-20">
        <Container>
          <h2 className="display text-[clamp(1.7rem,3.2vw,2.5rem)]">And everything every business gets</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {l.shared.map((a) => (
              <li key={a.t}>
                <Link href={`/features/${a.to}`} className="card block h-full p-5">
                  <strong className="block font-display text-[1.15rem] font-bold leading-snug">{a.t}</strong>
                  <span className="mt-1 block text-[1.02rem] leading-snug text-soft">{a.d}</span>
                  <span className="mt-3 block text-base font-semibold text-coral">Read about it →</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <ProductFaq id="page-faq" kicker="Questions" title={<>Questions, <em>answered.</em></>} intro={<>Anything else? Write to {site.email}.</>} items={l.faqs} tone="ground" />

      <section className="py-10 md:py-14">
        <Container>
          <h2 className="display text-[1.6rem]">Another kind of business?</h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {others.map((o) => (
              <li key={o.slug}><Link href={`/${o.slug}`} className="btn btn-ghost">{o.kicker}</Link></li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="pl-final relative isolate overflow-clip py-16 md:py-24">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="display text-[clamp(2.2rem,5.4vw,4rem)] leading-[1.04]">Start your <em>free trial.</em></h2>
            <p className="mx-auto mt-5 max-w-lg text-balance text-lg text-fg/80 md:text-xl">{pricing.trialDays} days free, no card needed. You are not charged when it ends.</p>
            {launchOffer.show && <p className="mt-3 text-lg font-semibold">{launchOffer.line}</p>}
            <div className="mt-8 flex flex-col items-center gap-4">
              <a href={start} className="btn btn-primary">{startCta.label}<ArrowRight /></a>
              <p className="text-sm text-fg/70">
                Already have a business? <a href={signInLink.href} className="underline underline-offset-2 hover:text-fg">{signInLink.label}</a>.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </article>
  );
}
