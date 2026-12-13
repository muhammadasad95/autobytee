import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectGallery } from "@/components/ProjectVisual";
import { BackToWork } from "@/components/ReturnScroll";
import { ArrowLeft, ArrowRight, ArrowUpRight, Calendar, Container } from "@/components/ui";
import { projects } from "@/data/projects";
import { servicePages, servicePath } from "@/data/servicePages";
import { booking, cta, iam } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  const first = project.media?.[0];
  const image = first ? (first.type === "video" ? first.poster : first.src) : "/og.jpg";
  return {
    // Search results cut titles near 60 characters, so long names drop the suffix.
    title: project.title.length > 40 ? project.title : `${project.title} case study`,
    description: project.tagline,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { title: project.title, description: project.tagline, type: "article", images: [image] },
  };
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  if (!project) notFound();
  const next = projects[(index + 1) % projects.length];
  const live = project.links.live;
  const isIam = project.categories.includes("Identity & Access");
  const related = servicePages.filter((page) => page.work.includes(project.slug));

  return (
    <article>
      <header className="hero pb-14 pt-32 md:pt-40">
        <Container>
          <BackToWork className="link-line text-sm">
            <ArrowLeft className="h-3.5 w-3.5" />
            All work
          </BackToWork>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {project.categories.map((category) => (
              <span key={category} className="tag">
                {category}
              </span>
            ))}
            {project.status && (
              <span className="flex items-center gap-2 text-sm text-soft">
                <span className={`h-2 w-2 rounded-full ${project.status.tone === "live" ? "bg-mint" : "bg-coral"}`} />
                {project.status.label}
              </span>
            )}
          </div>

          <h1 className="display mt-6 max-w-5xl text-[clamp(2.4rem,5.6vw,4.6rem)]">{project.title}</h1>
          <p className="mt-6 max-w-3xl text-xl leading-relaxed text-soft md:text-2xl">{project.tagline}</p>
          {project.context && <p className="mt-5 max-w-3xl border-l-2 border-accent pl-4 text-soft">{project.context}</p>}

          <div className="mt-9 flex flex-wrap gap-3">
            {live && (
              <a href={live} target="_blank" rel="noreferrer" className="btn btn-primary">
                Open the live build
                <ArrowUpRight className="h-4 w-4" />
                <span className="sr-only">(opens {new URL(live).hostname} in a new tab)</span>
              </a>
            )}
            <a href={isIam ? `/?need=${encodeURIComponent(iam.need)}#contact` : cta.href} className={`btn ${live ? "btn-ghost" : "btn-primary"}`}>
              {isIam ? iam.cta : "Request a demo"}
            </a>
          </div>

          {project.facts.length > 0 && (
            <dl className="mt-12 flex flex-wrap gap-x-14 gap-y-6 border-t border-line pt-8">
              {project.facts.map((fact) => (
                <div key={fact.label} className="flex flex-col">
                  <dt className="order-2 mt-1 max-w-[14rem] text-soft">{fact.label}</dt>
                  <dd className="display text-5xl text-coral">{fact.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </Container>
      </header>

      <section className="border-t border-line bg-surface py-12 md:py-16">
        <Container>
          <ProjectGallery project={project} />
          {project.note && <p className="mt-5 text-sm text-soft">{project.note}</p>}
        </Container>
      </section>

      <section className="border-t border-line py-14 md:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div>
              <h2 className="display text-[clamp(1.8rem,3.4vw,2.6rem)]">
                The <em>problem</em>
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-soft">{project.problem}</p>

              <h2 className="display mt-14 text-2xl">Built with</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <li key={item} className="tag">
                    {item}
                  </li>
                ))}
              </ul>

              {related.length > 0 && (
                <>
                  <h2 className="display mt-14 text-2xl">Related services</h2>
                  <ul className="mt-5 space-y-3">
                    {related.map((page) => (
                      <li key={page.slug}>
                        <Link href={servicePath(page.slug)} className="link-line inline-flex items-center gap-2">
                          {page.name}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            <div>
              <h2 className="display text-[clamp(1.8rem,3.4vw,2.6rem)]">
                How it <em>works</em>
              </h2>
              <ol className="mt-7">
                {project.architecture.map((step, i) => (
                  <li key={step.step} className="flex gap-5 border-t border-line py-6 first:border-t-0 first:pt-0">
                    <span className="grid h-10 w-10 flex-none place-items-center rounded-xl border border-accent/50 font-mono text-sm text-coral">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="display text-xl">{step.step}</h3>
                      <p className="mt-2 leading-relaxed text-soft">{step.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {project.highlights.length > 0 && (
            <>
              <h2 className="display mt-16 text-[clamp(1.8rem,3.4vw,2.6rem)]">
                What makes it <em>hold up</em>
              </h2>
              <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {project.highlights.map((item) => (
                  <li key={item.title} className="lift card p-7">
                    <h3 className="display text-xl">{item.title}</h3>
                    <p className="mt-3 leading-relaxed text-soft">{item.body}</p>
                  </li>
                ))}
              </ul>
            </>
          )}
        </Container>
      </section>

      <section className="contact-band relative isolate overflow-clip border-t border-line py-14 md:py-20">
        <div aria-hidden="true" className="contact-rings" />
        <Container>
          <div className="grid items-end gap-10 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <h2 className="display text-[clamp(2.2rem,4.6vw,3.8rem)]">
                Want to see it <em>in action?</em>
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-soft">
                Book a demo and we will walk you through it, then reply with a clear plan, a timeline and a fixed price.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={cta.href} className="btn btn-primary">
                  {cta.label}
                </a>
                <a href={booking.url} target="_blank" rel="noreferrer" className="btn btn-ghost">
                  <Calendar />
                  {booking.label}
                </a>
              </div>
            </div>
            <Link href={`/work/${next.slug}`} className="lift group card block p-7">
              <span className="text-sm text-soft">Next case study</span>
              <span className="display mt-2 flex items-center justify-between gap-4 text-2xl">
                {next.title}
                <span className="icon-btn group-hover:border-fg group-hover:bg-fg/10">
                  <ArrowRight />
                </span>
              </span>
            </Link>
          </div>
        </Container>
      </section>
    </article>
  );
}
