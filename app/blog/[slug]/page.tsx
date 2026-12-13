import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Container, Plus } from "@/components/ui";
import { author, blogPath, blogPost, blogPosts, formatDate, type Block } from "@/data/blogPosts";
import { servicePage, servicePath } from "@/data/servicePages";
import { booking, site } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPost(slug);
  if (!post) return {};
  return {
    title: post.metaTitle,
    description: post.description,
    authors: [{ name: author }],
    alternates: { canonical: blogPath(post.slug) },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      url: blogPath(post.slug),
      publishedTime: post.published,
      modifiedTime: post.updated,
      authors: [author],
      images: ["/og.jpg"],
    },
  };
}

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, i) => {
        if ("p" in block) {
          return (
            <p key={i} className="mt-5 text-lg leading-relaxed text-soft">
              {block.p}
            </p>
          );
        }
        if ("ul" in block) {
          return (
            <ul key={i} className="mt-5 list-disc space-y-3 pl-6 text-lg leading-relaxed text-soft marker:text-coral">
              {block.ul.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }
        return (
          <ol key={i} className="mt-5 list-decimal space-y-3 pl-6 text-lg leading-relaxed text-soft marker:text-coral">
            {block.ol.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        );
      })}
    </>
  );
}

export default async function BlogPostView({ params }: Props) {
  const { slug } = await params;
  const post = blogPost(slug);
  if (!post) notFound();

  const url = `${site.url}${blogPath(post.slug)}`;
  const service = servicePage(post.service);
  const more = blogPosts.filter((p) => p.slug !== post.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: post.title,
        description: post.description,
        url,
        mainEntityOfPage: url,
        datePublished: post.published,
        dateModified: post.updated,
        inLanguage: "en",
        image: `${site.url}/og.jpg`,
        author: { "@type": "Organization", name: author, url: site.url },
        publisher: { "@id": `${site.url}/#organization` },
        citation: post.sources.map((s) => s.url),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Guides", item: `${site.url}/blog` },
          { "@type": "ListItem", position: 3, name: post.metaTitle, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: post.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="hero pb-12 pt-32 md:pt-40">
        <Container>
          <nav aria-label="Breadcrumb" className="text-sm text-soft">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="link-line">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/blog" className="link-line">
                  Guides
                </Link>
              </li>
            </ol>
          </nav>
          <h1 className="display mt-8 max-w-4xl text-[clamp(2rem,4.4vw,3.6rem)]">{post.title}</h1>
          <p className="mt-6 text-sm text-soft">
            By {author} · Published <time dateTime={post.published}>{formatDate(post.published)}</time>
            {post.updated !== post.published && (
              <>
                {" "}
                · Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
              </>
            )}{" "}
            · {post.readMinutes} min read
          </p>
        </Container>
      </header>

      <section className="border-t border-line py-12 md:py-16">
        <Container>
          <div className="max-w-3xl">
            <div className="rounded-2xl border border-line-mid bg-surface p-6 md:p-7">
              <p className="kicker">Short answer</p>
              <p className="mt-3 text-xl leading-relaxed">{post.answer}</p>
            </div>

            {post.sections.map((section) => (
              <section key={section.h} className="mt-12">
                <h2 className="display text-[clamp(1.5rem,2.6vw,2rem)]">{section.h}</h2>
                <Blocks blocks={section.blocks} />
              </section>
            ))}

            <section className="mt-14">
              <h2 className="display text-[clamp(1.5rem,2.6vw,2rem)]">Common questions</h2>
              <div className="mt-6 space-y-3">
                {post.faqs.map((item, i) => (
                  <details key={item.q} name="faq" open={i === 0} className="faq faq-card">
                    <summary className="flex items-center justify-between gap-6 px-5 py-5 md:px-7">
                      <h3 className="display text-lg md:text-[1.25rem]">{item.q}</h3>
                      <span className="mark grid h-10 w-10 flex-none place-items-center rounded-xl border border-line-strong">
                        <Plus />
                      </span>
                    </summary>
                    <p className="px-5 pb-6 text-lg leading-relaxed text-soft md:px-7">{item.a}</p>
                  </details>
                ))}
              </div>
            </section>

            <section className="mt-14">
              <h2 className="display text-2xl">Sources</h2>
              <ul className="mt-4 list-disc space-y-2 pl-6 text-soft marker:text-coral">
                {post.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noreferrer" className="link-line">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            {service && (
              <aside className="mt-14 rounded-2xl border border-line-mid bg-ground/60 p-6 md:p-7">
                <p className="kicker">Need this built?</p>
                <p className="mt-3 text-lg leading-relaxed">
                  Autobytee is an AI-first software studio with a deep identity practice (Keycloak, SSO). We offer{" "}
                  <Link href={servicePath(service.slug)} className="link-line">
                    {service.name.toLowerCase()}
                  </Link>{" "}
                  on a fixed scope, billed by milestone, and you own the code.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={`/?need=${encodeURIComponent(service.need)}#contact`} className="btn btn-primary">
                    {service.ctaLabel}
                  </a>
                  <a href={booking.url} target="_blank" rel="noreferrer" className="btn btn-ghost">
                    <Calendar />
                    {booking.label}
                  </a>
                </div>
              </aside>
            )}
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-surface py-12 md:py-16">
        <Container>
          <h2 className="display text-2xl">More guides</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {more.map((p) => (
              <li key={p.slug}>
                <Link href={blogPath(p.slug)} className="lift group card flex h-full items-center justify-between gap-4 p-5">
                  <span className="display text-lg">{p.title}</span>
                  <ArrowRight className="h-4 w-4 flex-none text-coral" />
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/blog" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-coral">
            <ArrowLeft className="h-3.5 w-3.5" />
            All guides
          </Link>
        </Container>
      </section>
    </article>
  );
}
