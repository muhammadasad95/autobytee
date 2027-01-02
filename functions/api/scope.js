/**
 * POST /api/scope
 *
 * A Cloudflare Pages Function. It checks a scope request from the website form
 * and emails it to us through Resend (https://resend.com).
 *
 * Set these in Cloudflare: Pages project > Settings > Variables and Secrets
 *   RESEND_API_KEY  (secret, required)  API key from resend.com
 *   LEADS_TO        (optional)          where requests go; default contact@autobytee.com
 *   LEADS_FROM      (optional)          sender; default "Autobytee website <onboarding@resend.dev>"
 *
 * With the default sender, Resend only delivers to the address the Resend
 * account was created with. Verify autobytee.com in Resend and set LEADS_FROM
 * to an address on it to remove that limit.
 *
 * Spam protection: a hidden field people never fill, a minimum time on the
 * form, a same-site check, and length limits. Suspected bots get a normal
 * "sent" reply so they learn nothing.
 */

import { fromOurSite, oneLine, overLimit, passedRobotCheck } from "../_shared/guard.js";

const NEEDS = [
  "Identity & access",
  "AI agent",
  "Automation or internal tool",
  "Web or mobile app",
  "SaaS or portal",
  "Website",
  "Something else",
];
const BUDGETS = ["Under $5k", "$5k to $15k", "$15k to $40k", "Over $40k", "Not sure yet"];
const TIMELINES = ["As soon as possible", "In 1 to 3 months", "In 3 months or more", "Flexible"];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const clean = (value, max) =>
  String(value ?? "")
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "")
    .trim()
    .slice(0, max);

const escapeHtml = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export async function onRequestPost({ request, env }) {
  const type = request.headers.get("content-type") || "";
  const wantsJson = type.includes("application/json");

  const reply = (status, body, message) =>
    wantsJson
      ? new Response(JSON.stringify(body), {
          status,
          headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
        })
      : new Response(page(message, status < 400), {
          status,
          headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" },
        });

  // Only accept posts that come from our own pages.
  if (!fromOurSite(request)) {
    return reply(403, { ok: false, error: "forbidden" }, "This form can only be sent from our website.");
  }

  let input;
  try {
    if (wantsJson) {
      input = await request.json();
    } else {
      const form = await request.formData();
      input = Object.fromEntries(form.entries());
      input.needs = form.getAll("needs");
    }
  } catch {
    return reply(400, { ok: false, error: "bad_request" }, "We could not read that request.");
  }
  if (!input || typeof input !== "object") {
    return reply(400, { ok: false, error: "bad_request" }, "We could not read that request.");
  }

  const lead = {
    name: oneLine(input.name, 120),
    email: oneLine(input.email, 200),
    company: oneLine(input.company, 160),
    needs: (Array.isArray(input.needs) ? input.needs : []).filter((n) => NEEDS.includes(n)),
    budget: BUDGETS.includes(input.budget) ? input.budget : "",
    timeline: TIMELINES.includes(input.timeline) ? input.timeline : "",
    details: clean(input.details, 5000),
  };

  // Bots: the hidden field is filled, or the form came back faster than a person could type it.
  const elapsed = Number(input.elapsed);
  if (clean(input.website, 200) || (wantsJson && Number.isFinite(elapsed) && elapsed < 2500)) {
    return reply(200, { ok: true }, "We will reply by email.");
  }

  const errors = {};
  if (lead.name.length < 2) errors.name = "Enter your name.";
  if (!EMAIL.test(lead.email)) errors.email = "Enter a valid email address.";
  if (lead.details.length < 20) errors.details = "Tell us a little more about what you need built.";
  if (Object.keys(errors).length) {
    return reply(422, { ok: false, error: "invalid", fields: errors }, Object.values(errors).join(" "));
  }

  if (await overLimit(request, "lead")) {
    return reply(429, { ok: false, error: "too_many" }, "Too many requests from this connection. Please wait ten minutes, or email us.");
  }
  if (!(await passedRobotCheck(request, env, input["cf-turnstile-response"]))) {
    return reply(400, { ok: false, error: "robot_check" }, "Please tick the box that says you are a person, then send again.");
  }

  if (!env.RESEND_API_KEY) {
    return reply(503, { ok: false, error: "not_configured" }, "The form is not switched on yet. Please email us or book a call.");
  }

  const rows = [
    ["Name", lead.name],
    ["Email", lead.email],
    ["Company", lead.company],
    ["Needs", lead.needs.join(", ")],
    ["Budget", lead.budget],
    ["Timeline", lead.timeline],
  ].filter(([, value]) => value);

  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${lead.details}\n`;
  const html = `<table cellpadding="6" style="font:15px/1.5 system-ui,sans-serif;border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="color:#666;vertical-align:top">${k}</td><td><strong>${escapeHtml(v)}</strong></td></tr>`)
    .join("")}</table><p style="font:15px/1.6 system-ui,sans-serif;white-space:pre-wrap;max-width:640px">${escapeHtml(lead.details)}</p>`;

  let sent;
  try {
    sent = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, "content-type": "application/json" },
      body: JSON.stringify({
        from: env.LEADS_FROM || "Autobytee website <onboarding@resend.dev>",
        to: [env.LEADS_TO || "contact@autobytee.com"],
        reply_to: lead.email,
        subject: `Scope request: ${lead.name}${lead.company ? ` (${lead.company})` : ""}`,
        text,
        html,
      }),
    });
  } catch {
    sent = null;
  }

  if (!sent || !sent.ok) {
    console.error("scope: email provider refused the message", sent ? sent.status : "network error");
    return reply(502, { ok: false, error: "send_failed" }, "We could not send your request. Please email us or book a call.");
  }

  return reply(200, { ok: true }, "We will reply by email with a plan, a timeline and a fixed price.");
}

/** Any other method. */
export function onRequest() {
  return new Response(JSON.stringify({ ok: false, error: "method_not_allowed" }), {
    status: 405,
    headers: { "content-type": "application/json; charset=utf-8", allow: "POST" },
  });
}

/** Shown only when the form is posted without JavaScript. */
function page(message, ok) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${
    ok ? "Request sent" : "Request not sent"
  } | Autobytee</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#07080a;color:#f6f4f0;font:18px/1.6 system-ui,sans-serif}main{max-width:32rem;padding:2rem}h1{font-size:2rem;letter-spacing:-.03em;margin:0 0 .5rem}p{color:#b7bcc5}a{color:#ff9b7a}</style></head><body><main><h1>${
    ok ? "Request sent." : "Request not sent."
  }</h1><p>${escapeHtml(message)}</p><p><a href="/">Back to autobytee.com</a></p></main></body></html>`;
}
