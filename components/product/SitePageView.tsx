import Link from "next/link";
import { ProductFaq } from "./ProductFaq";
import { Panel } from "./AppWindow";
import { Reveal } from "../Reveal";
import { ArrowRight, Container } from "../ui";
import { allPages, kindData, NOT_OPEN, pagePath, type SitePage } from "@/data/sitePages";
import { site, waitlistCta } from "@/data/site";
import { ConsentStep, DishPoster, SalonCard, VideoFrame, VoiceWave } from "./StudioArt";

const photoFor: Record<string, { name: string; alt: string; pos: string }> = {
  shops: { name: "shop", alt: "A boutique owner holding a tablet beside clothing rails", pos: "50% 30%" },
  salons: { name: "salon", alt: "A hair stylist cutting a client's hair", pos: "50% 35%" },
  clinics: { name: "clinic", alt: "A doctor listening to a patient at her desk", pos: "50% 30%" },
  restaurants: { name: "restaurant", alt: "A chef cooking vegetables in a pan in a restaurant kitchen", pos: "50% 30%" },
  "clothing-brands": { name: "clothing", alt: "A model in a blue embroidered outfit and shawl", pos: "50% 25%" },
  agencies: { name: "agency", alt: "Three colleagues reviewing a printout beside their laptops", pos: "50% 25%" },
};

export function ldFor(p: SitePage) {
  const url = `${site.url}${pagePath(p)}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": `${url}#page`, url, name: p.title, description: p.description, dateModified: p.updated, isPartOf: { "@id": `${site.url}/#website` }, about: { "@id": `${site.url}/#product` } },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Autobytee", item: site.url },
          { "@type": "ListItem", position: 2, name: p.group === "features" ? "Features" : "For your business", item: `${site.url}/${p.group === "features" ? "#features" : "#who"}` },
          { "@type": "ListItem", position: 3, name: p.name, item: url },
        ],
      },
      { "@type": "FAQPage", mainEntity: p.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
}

function StudioPictures() {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
      <DishPoster className="aspect-square w-full rounded-xl" />
      <SalonCard className="aspect-square w-full rounded-xl" />
      <VideoFrame className="aspect-square w-full rounded-xl" />
      <VoiceWave className="aspect-square w-full rounded-xl" />
      <ConsentStep className="aspect-square w-full rounded-xl" />
    </div>
  );
}

export function SitePageView({ page: p }: { page: SitePage }) {
  const kind = p.group === "for" ? kindData.find((k) => k.slug === p.slug) : undefined;
  const photo = photoFor[p.slug];
  const related = p.related.map((s) => allPages.find((x) => x.slug === s)).filter(Boolean) as SitePage[];
  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ldFor(p)) }} />
      <header className="hero pb-8 pt-32 md:pt-40">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-4 text-sm text-soft">
            <Link href="/" className="hover:text-fg">Autobytee</Link> <span aria-hidden="true">/</span> <span>{p.group === "features" ? "Features" : "For your business"}</span> <span aria-hidden="true">/</span> <span className="text-fg">{p.name}</span>
          </nav>
          <p className="kicker">{p.question}</p>
          <h1 className="display mt-5 max-w-4xl text-[clamp(2.2rem,5vw,4rem)]">{p.h1}</h1>
          <p className="mt-6 max-w-3xl text-xl leading-relaxed text-soft">{p.answer}</p>
          {p.notOpen && <p className="mt-4 max-w-3xl rounded-xl bg-[var(--ember-tint)] px-4 py-3 text-base text-fg">{NOT_OPEN}</p>}
          <p className="mt-7 flex flex-wrap gap-3">
            <a href={waitlistCta.href} className="btn btn-primary">{waitlistCta.label}<ArrowRight /></a>
            <Link href="/pricing" className="btn btn-ghost">See prices</Link>
          </p>
        </Container>
      </header>

      <section className="py-10 md:py-16">
        <Container>
          <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-14">
            <Reveal>
              <h2 className="display text-[clamp(1.6rem,3vw,2.3rem)]">{p.group === "features" ? "How it works" : "What helps"}</h2>
              <ol className="mt-5 space-y-4">
                {p.steps.map((s, i) => (
                  <li key={s.t} className="flex gap-4">
                    <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-accent font-display font-bold text-on-accent" aria-hidden="true">{i + 1}</span>
                    <span className="text-[1.05rem] leading-snug">
                      <strong className="font-semibold">{s.t}</strong>
                      <span className="mt-0.5 block text-soft">{s.d}</span>
                      {kind && (() => { const u = kind.uses[i]; return u ? <Link href={`/features/${u.to}`} className="mt-1 inline-block font-semibold text-coral">Read about it</Link> : null; })()}
                    </span>
                  </li>
                ))}
              </ol>
            </Reveal>
            <Reveal>
              {p.slug === "ai-studio" ? (
                <div className="pl-backdrop p-4 sm:p-6"><div className="pl-window p-3"><StudioPictures /><p className="mt-2 text-xs text-faint">Drawn examples, not results from the studio.</p></div></div>
              ) : p.view ? (
                <div className="pl-backdrop p-4 sm:p-6">
                  <div className="pl-window overflow-hidden p-3 text-[0.8rem]" aria-hidden="true"><Panel view={p.view} /></div>
                  <p className="sr-only">A picture of the {p.name} screen, with made-up names.</p>
                </div>
              ) : p.sample ? (
                <div className="pl-backdrop p-4 sm:p-6">
                  <div className="pl-window p-4">
                    <p className="font-display text-[1.1rem] font-bold">{p.sample.title}</p>
                    <ul className="mt-3 space-y-2">
                      {p.sample.lines.map((l) => (<li key={l} className="rounded-lg border border-line-mid bg-white px-3 py-2.5 text-base">{l}</li>))}
                    </ul>
                    <p className="mt-3 text-xs text-faint">{p.sample.note}</p>
                  </div>
                </div>
              ) : kind && photo ? (
                <div className="grid gap-3">
                  <figure className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-raised">
                    <picture>
                      <source type="image/avif" srcSet={`/photos/${photo.name}-400.avif 400w, /photos/${photo.name}-640.avif 640w`} sizes="(min-width: 1024px) 45vw, 92vw" />
                      <source type="image/webp" srcSet={`/photos/${photo.name}-400.webp 400w, /photos/${photo.name}-640.webp 640w`} sizes="(min-width: 1024px) 45vw, 92vw" />
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={`/photos/${photo.name}-640.webp`} alt={photo.alt} width={640} height={800} loading="lazy" decoding="async" className="h-full w-full object-cover" style={{ objectPosition: photo.pos }} />
                    </picture>
                    <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-fg">Example photo, not a customer</figcaption>
                  </figure>
                  <div className="card p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-faint">A day, with made-up messages</p>
                    <p className="mt-2 w-fit max-w-[90%] rounded-2xl rounded-bl-md bg-raised px-3.5 py-2.5">{kind.day.ask}</p>
                    <p className="ml-auto mt-2 w-fit max-w-[90%] rounded-2xl rounded-br-md bg-accent px-3.5 py-2.5 text-on-accent">{kind.day.reply}</p>
                    <p className="mt-3 rounded-xl bg-[var(--ember-tint)] px-3.5 py-2.5 font-display font-bold">{kind.day.book}</p>
                    <p className="mt-2 rounded-xl bg-raised px-3.5 py-2.5">{kind.day.offer}</p>
                  </div>
                </div>
              ) : null}
            </Reveal>
          </div>
        </Container>
      </section>

      {p.good.length > 0 && (
        <section className="bg-surface py-10 md:py-16">
          <Container>
            <h2 className="display text-[clamp(1.6rem,3vw,2.3rem)]">Good to know</h2>
            <ul className="mt-5 grid gap-3 md:grid-cols-2">
              {p.good.map((g) => (
                <li key={g} className="card p-4 text-[1.02rem] leading-snug text-soft">{g}</li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <ProductFaq id="page-faq" kicker="Questions" title={<>Questions, <em>answered.</em></>} intro="Anything else? Write to contact@autobytee.com." items={p.faqs} />

      <section className="py-10 md:py-14">
        <Container>
          <h2 className="display text-[1.5rem]">Keep reading</h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {related.map((r) => (
              <li key={r.slug}><Link href={pagePath(r)} className="btn btn-ghost">{r.name}</Link></li>
            ))}
            <li><Link href="/pricing" className="btn btn-ghost">Prices</Link></li>
            <li><Link href="/" className="btn btn-ghost">What is Autobytee?</Link></li>
          </ul>
        </Container>
      </section>
    </article>
  );
}
