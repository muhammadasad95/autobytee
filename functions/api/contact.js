/**
 * POST /api/contact
 *
 * The message form on /contact (components/product/ContactForm.tsx). Emails it
 * to us through the same Resend setup as /api/scope.
 * See functions/_shared/lead.js for the variables and the spam protection.
 */
import { oneLine } from "../_shared/guard.js";
import { EMAIL, clean, handle, methodNotAllowed } from "../_shared/lead.js";

function validate(input) {
  const name = oneLine(input.name, 120); // goes into the email subject
  const email = oneLine(input.email, 200);
  const message = clean(input.message, 5000);

  const errors = {};
  if (name.length < 2) errors.name = "Enter your name.";
  if (!EMAIL.test(email)) errors.email = "Enter a valid email address.";
  if (message.length < 10) errors.message = "Write a short message so we know how to help.";

  return { errors, lead: { replyTo: email, rows: { Name: name, Email: email }, message, name } };
}

export const onRequestPost = (context) =>
  handle(context, {
    validate,
    subject: (lead) => `Website message: ${lead.name}`,
    doneMessage: "Thank you. We will reply by email.",
  });

export const onRequest = () => methodNotAllowed();
