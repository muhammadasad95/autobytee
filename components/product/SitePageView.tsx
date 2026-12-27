import Link from "next/link";
import { ProductFaq } from "./ProductFaq";
import { Panel } from "./AppWindow";
import { Reveal } from "../Reveal";
import { ArrowRight, Container } from "../ui";
import { allPages, kindData, NOT_OPEN, pagePath, type SitePage } from "@/data/sitePages";
import { FollowUpsArt, ReviewsArt } from "./FeatureArt";
import { ProductIcon } from "./icons";
import { site, waitlistCta } from "@/data/site";
import { Clip } from "./Clip";

const photoFor: Record<string, { name: string; alt: string; pos: string }> = {
  shops: { name: "shop", alt: "A shop owner smiling as she hands a customer a paper bag", pos: "50% 40%" },
  salons: { name: "salon", alt: "A hairdresser styling a client's hair in a salon", pos: "50% 40%" },
  clinics: { name: "clinic", alt: "A doctor in a white coat talking with a patient at a table", pos: "50% 25%" },
  restaurants: { name: "restaurant", alt: "A chef placing a plate of food on the kitchen counter", pos: "50% 45%" },
  "clothing-brands": { name: "clothing", alt: "A designer adjusting an orange garment on a stand in her studio", pos: "50% 35%" },
  agencies: { name: "agency", alt: "Three colleagues talking at a table with two laptops", pos: "50% 40%" },
};

const clipFor: Record<string, { name: string; w: number; h: number; alt: string; narrow?: boolean }> = {
  shops: { name: "shop", w: 1280, h: 720, alt: "A shop owner smiling as she hands a customer a paper bag" },
  "clothing-brands": { name: "walk", w: 720, h: 1280, alt: "A woman in an orange linen dress walking along a sunlit wall", narrow: true },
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
  const img = (n: string, alt: string) => (
    <picture>
      <source type="image/avif" srcSet={`/photos/${n}-320.avif 320w, /photos/${n}-640.avif 640w`} sizes="(min-width: 1024px) 18vw, 40vw" />
      <source type="image/webp" srcSet={`/photos/${n}-320.webp 320w, /photos/${n}-640.webp 640w`} sizes="(min-width: 1024px) 18vw, 40vw" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/photos/${n}-640.webp`} alt={alt} width={640} height={640} loading="eager" decoding="async" className="aspect-square w-full rounded-xl object-cover" />
    </picture>
  );
  return (
    <div className="grid grid-cols-2 gap-2">
      <Clip name="walk" width={720} height={1280} alt="A woman in an orange linen dress walking along a sunlit wall" className="row-span-2 h-full rounded-xl" />
      {img("food", "A steaming lunch bowl with vegetables and egg on an orange cloth")}
      {img("salon-card", "An offer card for a hair salon: Bring a friend, you both get a treatment")}
    </div>
  );
}

function DayCard({ kind }: { kind: (typeof kindData)[number] }) {
  return (
    <div className="card p-4">
      <p className="text-sm font-semibold uppercase tracking-wide text-faint">A day, with made-up messages</p>
      <p className="mt-2 w-fit max-w-[90%] rounded-2xl rounded-bl-md bg-raised px-3.5 py-2.5 text-base">{kind.day.ask}</p>
      <p className="ml-auto mt-2 w-fit max-w-[90%] rounded-2xl rounded-br-md bg-accent px-3.5 py-2.5 text-base text-on-accent">{kind.day.reply}</p>
      <p className="mt-3 rounded-xl bg-[var(--ember-tint)] px-3.5 py-2.5 font-display text-[1.1rem] font-bold">{kind.day.book}</p>
      <p className="mt-2 rounded-xl bg-raised px-3.5 py-2.5 text-base">{kind.day.offer}</p>
    </div>
  );
}

function Picture({ p }: { p: SitePage }) {
  const kind = p.group === "for" ? kindData.find((k) => k.slug === p.slug) : undefined;
  const photo = photoFor[p.slug];
  if (p.slug === "ai-studio") return <div className="pl-backdrop p-4 sm:p-6"><div className="pl-window p-3"><StudioPictures /><p className="mt-2 text-sm text-fg/70">Examples made with AI.</p></div></div>;
  if (p.view) return <div className="pl-backdrop p-4 sm:p-6"><div className="pl-window overflow-hidden p-3 sm:p-5" aria-hidden="true"><Panel view={p.view} /></div><p className="sr-only">A picture of the {p.name} screen, with made-up names.</p></div>;
  if (p.slug === "follow-ups-and-offers") return <div className="pl-backdrop p-4 sm:p-6"><div className="pl-window p-3"><FollowUpsArt /></div></div>;
  if (p.slug === "reviews") return <div className="pl-backdrop p-4 sm:p-6"><div className="pl-window p-3"><ReviewsArt /><p className="mt-2 text-sm text-faint">Drawn example with made-up names.</p></div></div>;
  if (p.sample) return (
    <div className="pl-backdrop p-4 sm:p-8">
      <div className="pl-window p-5 sm:p-7">
        <p className="font-display text-[1.4rem] font-bold sm:text-[1.55rem]">{p.sample.title}</p>
        <ul className="mt-4 space-y-3">{p.sample.lines.map((l) => (<li key={l} className="rounded-xl border border-line-mid bg-white px-4 py-3.5 text-[1.05rem] sm:py-4 sm:text-[1.15rem]">{l}</li>))}</ul>
        <p className="mt-4 text-[0.95rem] text-faint">{p.sample.note}</p>
      </div>
    </div>
  );
  const clip = clipFor[p.slug];
  if (kind && photo && clip) return (
    <div className="grid gap-3">
      <Clip name={clip.name} width={clip.w} height={clip.h} alt={clip.alt} className={clip.narrow ? "mx-auto w-full max-w-[17rem] rounded-3xl" : "rounded-3xl"} />
      <DayCard kind={kind} />
    </div>
  );
  if (kind && photo) return (
    <div className="grid gap-3">
      <figure className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-raised">
        <picture>
          <source type="image/avif" srcSet={`/photos/${photo.name}-640.avif 640w, /photos/${photo.name}-1000.avif 1000w`} sizes="(min-width: 1024px) 45vw, 92vw" />
          <source type="image/webp" srcSet={`/photos/${photo.name}-640.webp 640w, /photos/${photo.name}-1000.webp 1000w`} sizes="(min-width: 1024px) 45vw, 92vw" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/photos/${photo.name}-640.webp`} alt={photo.alt} width={640} height={480} loading="eager" decoding="async" className="h-full w-full object-cover" style={{ objectPosition: photo.pos }} />
        </picture>
      </figure>
      <DayCard kind={kind} />
    </div>
  );
  return null;
}

export function SitePageView({ page: p }: { page: SitePage }) {
  const kind = p.group === "for" ? kindData.find((k) => k.slug === p.slug) : undefined;
  const related = p.related.map((s) => allPages.find((x) => x.slug === s)).filter(Boolean) as SitePage[];
  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ldFor(p)) }} />
      <header className="hero pb-10 pt-28 md:pt-36">
        <Container>
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
            <div>
              <nav aria-label="Breadcrumb" className="mb-4 text-base text-soft">
                <Link href="/" className="hover:text-fg">Autobytee</Link> <span aria-hidden="true">/</span> <span>{p.group === "features" ? "Features" : "For your business"}</span> <span aria-hidden="true">/</span> <span className="text-fg">{p.name}</span>
              </nav>
              <p className="kicker">{p.question}</p>
              <h1 className="display mt-4 text-[clamp(2.2rem,4.6vw,3.8rem)]">{p.h1}</h1>
              <p className="mt-5 text-[1.15rem] leading-relaxed text-soft md:text-xl">{p.answer}</p>
              <p className="mt-6 flex flex-wrap gap-3">
                <a href={waitlistCta.href} className="btn btn-primary">{waitlistCta.label}<ArrowRight /></a>
                <Link href="/pricing" className="btn btn-ghost">See prices</Link>
              </p>
              {p.notOpen && <p className="mt-4 text-base text-soft">{NOT_OPEN}</p>}
            </div>
            <Picture p={p} />
          </div>
        </Container>
      </header>

      <section className="py-10 md:py-16">
        <Container>
          <h2 className="display text-[clamp(1.7rem,3.2vw,2.5rem)]">{p.group === "features" ? "How it works" : "What helps"}</h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-3">
            {p.steps.map((s, i) => {
              const u = kind?.uses[i];
              return (
                <li key={s.t} className="card p-5 md:p-6">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-accent font-display text-lg font-bold text-on-accent" aria-hidden="true">{i + 1}</span>
                  <p className="mt-3 font-display text-[1.25rem] font-bold leading-snug">{s.t}</p>
                  <p className="mt-1.5 text-[1.02rem] leading-snug text-soft">{s.d}</p>
                  {u && <Link href={`/features/${u.to}`} className="mt-3 inline-block text-base font-semibold text-coral">Read about it →</Link>}
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      {p.good.length > 0 && (
        <section className="bg-surface py-10 md:py-16">
          <Container>
            <h2 className="display text-[clamp(1.7rem,3.2vw,2.5rem)]">Good to know</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {p.good.slice(0, 4).map((g) => (
                <li key={g.t} className="card flex items-start gap-4 p-5">
                  <span className="grid h-11 w-11 flex-none place-items-center rounded-xl bg-[var(--ember-tint)] text-coral"><ProductIcon name={g.icon} className="h-5 w-5" /></span>
                  <span>
                    <strong className="block font-display text-[1.15rem] font-bold leading-snug">{g.t}</strong>
                    <span className="mt-1 block text-[1.02rem] leading-snug text-soft">{g.d}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <ProductFaq id="page-faq" kicker="Questions" title={<>Questions, <em>answered.</em></>} intro="Anything else? Write to contact@autobytee.com." items={p.faqs} />

      <section className="py-10 md:py-14">
        <Container>
          <h2 className="display text-[1.6rem]">Keep reading</h2>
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
