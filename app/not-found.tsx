import Link from "next/link";
import { Container } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="hero flex min-h-[80dvh] items-center pb-20 pt-36">
      <Container>
        <p className="kicker">Page not found</p>
        <h1 className="display mt-5 text-[clamp(2.5rem,6vw,4.5rem)]">
          That page is <em>not here.</em>
        </h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-soft">
          The link may be old, or the page may have moved. The home page has everything we do.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-primary">
            Go to the home page
          </Link>
          <a href="/studio#work" className="btn btn-ghost">
            See the work
          </a>
        </div>
      </Container>
    </section>
  );
}
