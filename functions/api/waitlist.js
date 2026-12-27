/**
 * POST /api/waitlist
 *
 * The product waitlist form (components/product/WaitlistForm.tsx). Checks the
 * request and emails it to us through the same Resend setup as /api/scope.
 * See functions/_shared/lead.js for the variables and the spam protection.
 */
import { EMAIL, clean, handle, methodNotAllowed } from "../_shared/lead.js";

// Keep in step with `waitlistForm.businessTypes` in data/product.ts.
const BUSINESS_TYPES = ["Shop or store", "Clinic or health", "Salon or spa", "Restaurant or cafe", "Clothing brand", "Agency", "Something else"];

function validate(input) {
  // First step of the form: only the email, so a sign-up is never lost if the visitor stops there.
  if (input.step === "email") {
    const only = clean(input.email, 200);
    const errors = EMAIL.test(only) ? {} : { email: "Enter a valid email address." };
    return { errors, lead: { replyTo: only, rows: { Email: only, Step: "Email only. The other details may follow in a second message." }, name: only, emailOnly: true } };
  }
  const name = clean(input.name, 120);
  const email = clean(input.email, 200);
  const whatsapp = clean(input.whatsapp, 40);
  const type = BUSINESS_TYPES.includes(input.businessType) ? input.businessType : "";
  const country = clean(input.country, 80);

  const errors = {};
  if (name.length < 2) errors.name = "Enter your name.";
  if (!EMAIL.test(email)) errors.email = "Enter a valid email address.";
  if (whatsapp && !/^\+?[0-9 ()\-.]{7,25}$/.test(whatsapp)) errors.whatsapp = "Enter a phone number, or leave it empty.";
  if (!type) errors.businessType = "Choose the kind of business you run.";
  if (country.length < 2) errors.country = "Enter your country.";

  return {
    errors,
    lead: {
      replyTo: email,
      rows: { Name: name, Email: email, "WhatsApp (optional)": whatsapp, "Business type": type, Country: country },
      name,
    },
  };
}

export const onRequestPost = (context) =>
  handle(context, {
    validate,
    subject: (lead) => (lead.emailOnly ? `Waitlist (email only): ${lead.name}` : `Waitlist: ${lead.name}`),
    doneMessage: "You are on the list. We will email you when your place opens.",
  });

export const onRequest = () => methodNotAllowed();
