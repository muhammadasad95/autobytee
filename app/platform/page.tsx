import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "The Autobytee platform",
  description: "What the Autobytee platform does for a small business, and how it uses Google data, in plain words.",
  alternates: { canonical: "/platform" },
};

export default function Platform() {
  return (
    <LegalPage
      title={
        <>
          The Autobytee <em>platform</em>
        </>
      }
      updated="27 December 2026"
    >
      <p>
        One simple place for a small business to be found, to take enquiries, bookings and payments, and to talk to customers. It is built for people who run a business from their phone, not for IT teams. Businesses sign in at <a href="https://admin.autobytee.com">admin.autobytee.com</a>.
      </p>

      <h2>What it does</h2>
      <ul>
        <li>Your own website pages, bookings, forms and a chat button, all in one place.</li>
        <li>WhatsApp, Facebook and Instagram messages in one inbox, with ready replies.</li>
        <li>Emails and offers to customers who agreed to receive them.</li>
        <li>Simple posts, pictures and short videos made for you, using credits that come with your plan.</li>
        <li>Plain monthly plans, with a 7-day free trial and no card needed. See <Link href="/pricing">pricing</Link>.</li>
      </ul>

      <h2 id="google">How the platform uses Google</h2>
      <ul>
        <li><strong>Sign in with Google.</strong> If you choose it, we receive your Google email address and name, only to know who you are. We read nothing else from your Google account.</li>
        <li><strong>Google Search Console (optional, only when you press Connect).</strong> With your permission we add your own website to Search Console, prove you own it, send your sitemap, and show you in plain words how your website appears in Google Search. We do this only for the website you pick and only when you ask.</li>
        <li><strong>Disconnect any time.</strong> Press Disconnect on the Connections page: we revoke our access with Google and delete the stored key. You can also remove access at <a href="https://myaccount.google.com/permissions">myaccount.google.com/permissions</a>.</li>
      </ul>
      <p>
        Autobytee&rsquo;s use and transfer to any other app of information received from Google APIs will adhere to the <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a>, including the Limited Use requirements.
      </p>

      <h2>More</h2>
      <p>
        Read the <Link href="/privacy#platform">privacy policy</Link> and the <Link href="/terms">terms of service</Link>. Questions: <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  );
}
