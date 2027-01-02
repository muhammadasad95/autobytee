/**
 * Shared by /api/contact (Cloudflare Pages Functions).
 * This file has no onRequest export, so it is not a route.
 *
 * It does what functions/api/scope.js does for the scope form: check the post,
 * then email it through Resend to LEADS_TO (default contact@autobytee.com).
 * Same environment variables, nothing new to set up:
 *   RESEND_API_KEY  (secret, required)
 *   LEADS_TO        (optional) default contact@autobytee.com
 *   LEADS_FROM      (optional) default "Autobytee website <onboarding@resend.dev>"
 *   RESEND_API_URL  (optional, for tests only) default https://api.resend.com/emails
 */

import { fromOurSite, overLimit, passedRobotCheck } from "./guard.js";

export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const clean = (value, max) =>
  String(value ?? "")
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "")
    .trim()
    .slice(0, max);

export const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

const notice = (status, message) =>
  new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${
      status < 400 ? "Thank you" : "Not sent"
    } | Autobytee</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#07080a;color:#f6f4f0;font:18px/1.6 system-ui,sans-serif}main{max-width:32rem;padding:2rem}h1{font-size:2rem;letter-spacing:-.03em;margin:0 0 .5rem}p{color:#b7bcc5}a{color:#ff9b7a}</style></head><body><main><h1>${
      status < 400 ? "Thank you." : "Not sent."
    }</h1><p>${escapeHtml(message)}</p><p><a href="/">Back to autobytee.com</a></p></main></body></html>`,
    { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } },
  );

/**
 * Handles one POST end to end.
 *  - `validate(input)` returns { lead, errors } where lead is an object of
 *    labelled fields to email.
 *  - `subject(lead)` and `done` (message) finish the job.
 */
export async function handle({ request, env }, { validate, subject, doneMessage }) {
  const wantsJson = (request.headers.get("content-type") || "").includes("application/json");
  const reply = (status, body, message) => (wantsJson ? json(status, body) : notice(status, message));

  // Only accept posts that come from our own pages.
  if (!fromOurSite(request)) {
    return reply(403, { ok: false, error: "forbidden" }, "This form can only be sent from our website.");
  }

  let input;
  try {
    input = wantsJson ? await request.json() : Object.fromEntries((await request.formData()).entries());
  } catch {
    return reply(400, { ok: false, error: "bad_request" }, "We could not read that request.");
  }
  if (!input || typeof input !== "object") {
    return reply(400, { ok: false, error: "bad_request" }, "We could not read that request.");
  }

  // Bots: the hidden field is filled, or the form came back faster than a person could type it.
  const elapsed = Number(input.elapsed);
  if (clean(input.website, 200) || (wantsJson && Number.isFinite(elapsed) && elapsed < 2500)) {
    return reply(200, { ok: true }, doneMessage);
  }

  const { lead, errors } = validate(input);
  if (Object.keys(errors).length) {
    return reply(422, { ok: false, error: "invalid", fields: errors }, Object.values(errors).join(" "));
  }

  if (await overLimit(request, "lead")) {
    return reply(429, { ok: false, error: "too_many" }, "Too many messages from this connection. Please wait ten minutes, or email contact@autobytee.com.");
  }
  if (!(await passedRobotCheck(request, env, input["cf-turnstile-response"]))) {
    return reply(400, { ok: false, error: "robot_check" }, "Please tick the box that says you are a person, then send again.");
  }

  if (!env.RESEND_API_KEY) {
    return reply(503, { ok: false, error: "not_configured" }, "The form is not switched on yet. Please email contact@autobytee.com.");
  }

  const rows = Object.entries(lead.rows).filter(([, value]) => value);
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}${lead.message ? `\n\n${lead.message}` : ""}\n`;
  const html = `<table cellpadding="6" style="font:15px/1.5 system-ui,sans-serif;border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="color:#666;vertical-align:top">${escapeHtml(k)}</td><td><strong>${escapeHtml(v)}</strong></td></tr>`)
    .join("")}</table>${
    lead.message
      ? `<p style="font:15px/1.6 system-ui,sans-serif;white-space:pre-wrap;max-width:640px">${escapeHtml(lead.message)}</p>`
      : ""
  }`;

  let sent;
  try {
    sent = await fetch(env.RESEND_API_URL || "https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, "content-type": "application/json" },
      body: JSON.stringify({
        from: env.LEADS_FROM || "Autobytee website <onboarding@resend.dev>",
        to: [env.LEADS_TO || "contact@autobytee.com"],
        reply_to: lead.replyTo,
        subject: subject(lead),
        text,
        html,
      }),
    });
  } catch {
    sent = null;
  }

  if (!sent || !sent.ok) {
    console.error("lead: email provider refused the message", sent ? sent.status : "network error");
    return reply(502, { ok: false, error: "send_failed" }, "We could not send that. Please email contact@autobytee.com.");
  }
  return reply(200, { ok: true }, doneMessage);
}

/** Any method other than POST. */
export function methodNotAllowed() {
  return new Response(JSON.stringify({ ok: false, error: "method_not_allowed" }), {
    status: 405,
    headers: { "content-type": "application/json; charset=utf-8", allow: "POST" },
  });
}
