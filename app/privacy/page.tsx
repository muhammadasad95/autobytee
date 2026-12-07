import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What personal information Autobytee collects through this website, why, and the choices you have.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <LegalPage
      title={
        <>
          Privacy <em>Policy</em>
        </>
      }
      updated="8 December 2026"
    >
      <p>
        This policy explains what personal information {site.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) collects through {site.url.replace("https://", "")}, why we collect it and what you can ask us to do with it. {site.name} is a business registered in {site.country}.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>What you send us.</strong> When you use the scope request form we receive your name, email address, company (if you give it), the kind of work you need, your budget range and timeline (if you choose them) and the description you write.
        </li>
        <li>
          <strong>Messages.</strong> If you contact us on WhatsApp or by email, we receive your number or address and whatever you write.
        </li>
        <li>
          <strong>Technical data.</strong> Our hosting provider processes basic request data, such as your IP address and browser type, to deliver the site and protect it from abuse.
        </li>
      </ul>

      <h2>What we do not do</h2>
      <ul>
        <li>We do not sell personal information.</li>
        <li>We do not use advertising cookies or third-party advertising trackers on this site.</li>
        <li>We do not ask for passwords, payment card numbers or identity documents through this site.</li>
      </ul>

      <h2>Why we use it</h2>
      <ul>
        <li>To reply to your request and prepare a scope, timeline and quote.</li>
        <li>To deliver the work and keep ordinary business records if you become a client.</li>
        <li>To keep the website secure and working.</li>
      </ul>

      <h2>Who helps us process it</h2>
      <p>We use a small number of service providers, who process information on our behalf:</p>
      <ul>
        <li>Cloudflare, which hosts the website and runs the form handler.</li>
        <li>Resend, which delivers scope requests to our inbox.</li>
        <li>Our email provider, and WhatsApp if you choose to message us there.</li>
      </ul>
      <p>These providers may process information in countries other than your own.</p>

      <h2>Cookies</h2>
      <p>
        This site does not set cookies for advertising or analytics. Our hosting provider may set a strictly necessary cookie to tell people from automated traffic.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep enquiries for as long as we need them to respond and to maintain our business records. If you would like an enquiry deleted sooner, ask us.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask us for a copy of the personal information we hold about you, ask us to correct it, or ask us to delete it. Write to <a href={`mailto:${site.email}`}>{site.email}</a> and we will respond.
      </p>

      <h2>Children</h2>
      <p>This website is for businesses. It is not directed at children and we do not knowingly collect their information.</p>

      <h2>Changes to this policy</h2>
      <p>If we change this policy we will post the new version here and update the date at the top.</p>

      <h2>Contact</h2>
      <p>
        Questions about this policy: <a href={`mailto:${site.email}`}>{site.email}</a> or WhatsApp {site.whatsapp.display}.
      </p>
    </LegalPage>
  );
}
