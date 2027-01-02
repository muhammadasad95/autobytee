import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms",
  description: "The terms that apply to using the Autobytee website.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <LegalPage
      title={
        <>
          Terms <em>of use</em>
        </>
      }
      updated="26 December 2026"
    >
      <p>
        These terms apply to your use of {site.url.replace("https://", "")}, the website of {site.name}. By using the site you agree to them.
      </p>

      <h2>What this website is</h2>
      <p>
        The site describes our services and past work. It is general information, not an offer or a contract. Nothing here is professional advice for your particular situation.
      </p>

      <h2>The Autobytee product</h2>
      <p>
        {site.name} also offers a software product for businesses (website connection, inbox, emails, bookings and more). Starting a free trial creates an account for you and your business. It is not a purchase, and no card is asked for.
      </p>
      <ul>
        <li>Plans are priced in US dollars per month and start with a free trial. The price and trial shown on our <Link href="/pricing">pricing page</Link> apply when you sign up.</li>
        <li>When the free trial ends, nothing is charged and nothing is deleted. You can still see and download your information, and adding, sending and uploading pause until you choose a plan.</li>
        <li>We do not promise any sales, search rankings or advertising results.</li>
        <li>Money you have paid is handled as set out in our <Link href="/refund">Refund Policy</Link>.</li>
        <li>You keep ownership of your own information and can export it.</li>
      </ul>

      <h2>Quotes and project work</h2>
      <ul>
        <li>Sending a scope request does not commit you or us to anything.</li>
        <li>A price is binding only when it is set out in a written proposal or agreement that both sides accept.</li>
        <li>
          Project work is governed by that agreement, which sets the scope, milestones, price, payment terms and the transfer of code, accounts and intellectual property to you.
        </li>
      </ul>

      <h2>Case studies and live builds</h2>
      <p>
        Case studies describe work accurately to the best of our knowledge. Some builds are shown with sample data, and some pictures are illustrations; where that is so, the page says so. Live builds we link to are provided as they are, and some are operated under their own terms.
      </p>

      <h2>Content on this site</h2>
      <p>
        The text, design and code of this website belong to {site.name} unless stated otherwise. You may link to the site and quote short passages with credit. Please do not copy the site or pass off its content as your own. Product and company names mentioned here belong to their owners; naming a technology does not mean we are its partner or reseller.
      </p>

      <h2>Acceptable use</h2>
      <p>
        Do not misuse the site: do not try to break or overload it, send spam through the form, or submit information that is unlawful or that you have no right to share.
      </p>

      <h2>Links to other sites</h2>
      <p>We link to websites we do not control. We are not responsible for their content or their practices.</p>

      <h2>Liability</h2>
      <p>
        We work to keep this website accurate and available, but we provide it without warranties. To the extent the law allows, {site.name} is not liable for loss arising from your use of the website. Nothing in these terms limits any liability that cannot be limited by law.
      </p>

      <h2>Privacy</h2>
      <p>
        Our <Link href="/privacy">Privacy Policy</Link> explains how we handle personal information.
      </p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of {site.country}.</p>

      <h2>Changes and contact</h2>
      <p>
        We may update these terms; the date at the top shows the latest version. Questions: <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  );
}
