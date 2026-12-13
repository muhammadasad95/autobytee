import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Container } from "@/components/ui";
import { author, blogPath, blogPosts, formatDate } from "@/data/blogPosts";
import { booking, cta, site } from "@/data/site";

const description =
  "Practical guides on Keycloak, single sign-on, identity migrations, performance at scale and AI agents, written by the Autobytee team.";

export const metadata: Metadata = {
  title: "Guides: Keycloak, SSO, IAM and AI Agents",
  description,
  alternates: { canonical: "/blog" },
  openGraph: { title: `Guides | ${site.name}`, description, type: "website", url: "/blog", images: ["/og.jpg"] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      name: `${site.name} guides`,
      url: `${site.url}/blog`,
      description,
      publisher: { "@id": `${site.url}/#organization` },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: blogPosts.map((post, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: post.title,
          url: `${site.url}${blogPath(post.slug)}`,
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Guides", item: `${site.url}/blog` },
      ],
    },
  ],
};

export default function BlogIndex() {
  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="hero pb-14 pt-32 md:pt-40">
        <Container>
          <p className="kicker">Guides</p>
          <h1 className="display mt-5 max-w-5xl text-[clamp(2.4rem,5.4vw,4.4rem)]">
            Practical guides on identity, SSO and <em>AI agents.</em>
          </h1>
          <p className="mt-6 max-w-3xl text-xl leading-relaxed text-soft">
            Short, direct answers from the team that builds and runs this software, each with its sources.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={cta.href} className="btn btn-primary">
              {cta.label}
            </a>
            <a href={booking.url} target="_blank" rel="noreferrer" className="btn btn-ghost">
              <Calendar />
              {booking.label}
            </a>
          </div>
        </Container>
      </header>

      <section className="border-t border-line bg-surface py-14 md:py-20">
        <Container>
          <ul className="grid gap-6 md:grid-cols-2">
            {blogPosts.map((post) => (
              <li key={post.slug}>
                <Link href={blogPath(post.slug)} className="lift group card flex h-full flex-col p-7 md:p-8">
                  <span className="text-sm text-soft">
                    {formatDate(post.published)} · {post.readMinutes} min read · {author}
                  </span>
                  <h2 className="display mt-4 text-[1.45rem]">{post.title}</h2>
                  <p className="mt-3 leading-relaxed text-soft">{post.answer}</p>
                  <span className="mt-auto flex items-center gap-2 pt-6 text-sm font-semibold text-coral">
                    Read the guide
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </article>
  );
}
