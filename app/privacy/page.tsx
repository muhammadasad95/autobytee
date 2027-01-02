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
      updated="27 December 2026"
    >
      <p>
        This policy explains what personal information {site.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) collects through {site.url.replace("https://", "")}, why we collect it and what you can ask us to do with it.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>What you send us.</strong> When you use the scope request form we receive your name, email address, company (if you give it), the kind of work you need, your budget range and timeline (if you choose them) and the description you write.
        </li>
        <li>
          <strong>Signing up for Autobytee.</strong> When you start a free trial we receive your name, email address, the name and kind of your business and, if you give them, your country and website. We use them to create your account and business and to answer you. Details of what the Autobytee app keeps are in the section below. You can ask us to delete your account at any time.
        </li>
        <li>
          <strong>Messages.</strong> If you email us, use the contact form or book a call, we receive your name, email address and whatever you write.
        </li>
        <li>
          <strong>Technical data.</strong> Our hosting provider processes basic request data, such as your IP address and browser type, to deliver the site and protect it from abuse.
        </li>
      </ul>

      <h2>Sara, our AI voice assistant</h2>
      <p>
        We run Sara, an AI voice assistant, for insurers. When you talk to Sara on an insurer&rsquo;s website, that insurer decides how your information is used and we operate the service on its behalf. Sara is an AI, not a person.
      </p>
      <ul>
        <li>Your voice is processed live. We do not record or store call audio.</li>
        <li>A text transcript of the call and any details you give Sara, such as your name, phone number and vehicle details, are stored. Transcripts are deleted automatically after 90 days.</li>
        <li>Providers that process this information for us: LiveKit (live voice), Deepgram (speech to text), Anthropic (language model), Cartesia (text to speech), HeyGen LiveAvatar (video avatar, only when switched on), Neon (database), Vercel (hosting) and Brevo (email to the insurer&rsquo;s advisors).</li>
        <li>The full notice for the call screen is at <a href="https://ubl.autobytee.com/privacy">ubl.autobytee.com/privacy</a>.</li>
      </ul>

      <h2>What we do not do</h2>
      <ul>
        <li>We do not sell personal information.</li>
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
        <li>Our email provider, and Calendly if you book a call.</li>
      </ul>
      <p>These providers may process information in countries other than your own.</p>

      <h2>How long we keep it</h2>
      <p>
        We keep enquiries for as long as we need them to respond and to maintain our business records. If you would like an enquiry deleted sooner, ask us.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask us for a copy of the personal information we hold about you, ask us to correct it, or ask us to delete it. Write to <a href={`mailto:${site.email}`}>{site.email}</a> and we will respond.
      </p>

      <h2 id="platform">The Autobytee platform</h2>
      <p>
        Businesses use the Autobytee platform (admin.autobytee.com) to manage their website enquiries, social posts, ads and messages. Each business decides how its customers&rsquo; information is used. We run the platform on its behalf.
      </p>
      <p>
        <strong>What we receive when a business connects an account.</strong> The business chooses what to connect, and signs in at Facebook, Google or GitHub itself. We never see those passwords. A WordPress website is connected with an application password, described below.
      </p>
      <ul>
        <li>Facebook and Instagram: the name and ID of the Pages, Instagram accounts, ad accounts and Pixels the business chooses, and an access key that lets us publish posts and prepare ads when the business asks.</li>
        <li>WhatsApp: the business&rsquo;s WhatsApp account ID, phone number, display name and message templates, an access key, and whether a message was delivered. We use these to send the messages the business asks us to send.</li>
        <li>Google Search Console: how the business&rsquo;s website appears in Google Search.</li>
        <li>GitHub: access to the website code the business chooses, used only to propose the change it asked for. We do not store the code.</li>
        <li>WordPress: the website address, a username and an application password that the business creates in WordPress for Autobytee. It is not the account&rsquo;s own password, it is stored encrypted, and the business can delete it in WordPress at any time. We use it only to make the changes the business asks for.</li>
      </ul>
      <p>
        <strong>What we receive about a business&rsquo;s customers.</strong> Enquiries sent through the business&rsquo;s website, such as a name, email address, phone number and message, orders if the business has a store, and page visits on its website.
      </p>
      <p>
        <strong>How we protect and use it.</strong> Access keys are stored encrypted. Each business sees only its own information. We use the information only to provide the platform. We do not sell it or use it for our own advertising.
      </p>
      <p id="google-user-data">
        <strong>Google user data.</strong> The Autobytee platform uses Google in two ways. (1) Sign in: people who run a business on Autobytee can sign in with their Google account, and we receive their Google email address and name to identify them. (2) Google Search Console: if a business owner chooses to connect it, we ask Google for permission to manage that business&rsquo;s website in Search Console and to verify ownership of it. We use this only to add the website, send its sitemap and show the owner how their website appears in Google Search, when the owner asks us to. We do not use Google user data for advertising, we do not sell it, and we do not let people read it except as needed to provide these features, for security, or to follow the law. We store the access key for the connection encrypted, and we do not copy the owner&rsquo;s Search Console data into other products. The owner can disconnect at any time on the Connections page: we then revoke the key with Google and delete it. You can also remove Autobytee&rsquo;s access at <a href="https://myaccount.google.com/permissions">myaccount.google.com/permissions</a>. To ask us to delete data, write to <a href={`mailto:${site.email}`}>{site.email}</a>; we answer within 30 days.
      </p>
      <p>
        Autobytee&rsquo;s use and transfer to any other app of information received from Google APIs will adhere to the <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a>, including the Limited Use requirements.
      </p>
      <p>
        <strong>Who helps us process it.</strong> Vercel (hosting), Neon (database), Cloudflare (files and network) and Brevo (email). Meta, Google and GitHub process information under their own terms when a business connects them.
      </p>
      <p id="delete-data">
        <strong>How to disconnect or delete your information.</strong> A business can press Disconnect on the Connections page at any time, and we delete the access key. To delete an account and its information, or to ask about information a business holds about you, write to <a href={`mailto:${site.email}`}>{site.email}</a>. We may need to check who you are first. We answer within 30 days.
      </p>

      <h2>Children</h2>
      <p>This website is for businesses. It is not directed at children and we do not knowingly collect their information.</p>

      <h2>Changes to this policy</h2>
      <p>If we change this policy we will post the new version here and update the date at the top.</p>

      <h2>Contact</h2>
      <p>
        Questions about this policy: <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  );
}
