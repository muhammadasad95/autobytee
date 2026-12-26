import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { pricing } from "@/data/product";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "How refunds, cancelling and free trials work for the Autobytee product, in plain words.",
  alternates: { canonical: "/refund" },
};

/*
 * DRAFT TO CONFIRM WITH THE OWNER: the 14-day window and the other terms below
 * are a sensible starting point, not an approved policy. Change the words here
 * before the payment provider is asked to review this page.
 */
export default function Refund() {
  return (
    <LegalPage
      title={
        <>
          Refund <em>policy</em>
        </>
      }
      updated="26 December 2026"
    >
      <p>
        This page explains how cancelling, free trials and refunds work for the {site.name} product. It does not cover custom software projects, which are governed by their own written agreement.
      </p>

      <h2>Free trial</h2>
      <p>
        Every plan starts with a {pricing.trialDays}-day free trial. No card is needed to start. If you do nothing at the end of the trial, you are not charged.
      </p>

      <h2>Cancelling</h2>
      <p>
        You can cancel at any time from your account, or by writing to <a href={`mailto:${site.email}`}>{site.email}</a>. Your plan stays active until the end of the period you have paid for, and we do not charge you again after that.
      </p>

      <h2>Refunds</h2>
      <ul>
        <li>If you were charged and are not happy, write to us within 14 days of the charge and we will refund that payment in full.</li>
        <li>After 14 days we do not refund the current period, but you keep using the product until it ends.</li>
        <li>If we charged you by mistake, or charged you twice, we refund it in full whenever you tell us.</li>
        <li>If a payment provider or the law requires a refund, we follow that.</li>
      </ul>

      <h2>AI credits</h2>
      <p>
        Credits that were used to make something are not refunded. If something fails and we could not make it, the credits are returned to you automatically. Unused monthly credits end with the period they were given for.
      </p>

      <h2>How a refund is paid</h2>
      <p>
        We refund to the same payment method that paid. It usually reaches you within 5 to 10 working days, depending on your bank.
      </p>

      <h2>How to ask</h2>
      <p>
        Email <a href={`mailto:${site.email}`}>{site.email}</a> from the address you signed up with, or use our <Link href="/contact">contact page</Link>. Tell us which payment you mean. A real person will reply.
      </p>
    </LegalPage>
  );
}
