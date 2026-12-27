"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { pricing, waitlistForm } from "@/data/product";
import { site } from "@/data/site";
import { Alert, ArrowRight, Check } from "../ui";

/**
 * The waitlist form. It posts JSON to /api/waitlist (functions/api/waitlist.js,
 * a Cloudflare Pages Function) which emails the details to us, the same way the
 * scope form does.
 *
 *  - Errors appear when a field is left, or on submit, never while typing.
 *    On a failed submit, focus moves to the first field that needs fixing.
 *  - A hidden field and a minimum time on the form keep bots out.
 *  - If sending fails, the same details can be emailed in one tap, so a
 *    sign-up is never lost, and nothing pretends it was sent.
 */

type Field = "name" | "email" | "whatsapp" | "businessType" | "country";
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "sending" | "sent" | "failed";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[0-9 ()\-.]{7,25}$/;

function check(field: Field, raw: string): string | undefined {
  const v = raw.trim();
  switch (field) {
    case "name":
      return v.length < 2 ? "Enter your name." : undefined;
    case "email":
      return !EMAIL.test(v) ? "Enter an email address we can reach you on, like name@company.com." : undefined;
    case "whatsapp":
      return v && !PHONE.test(v) ? "Enter a phone number with the country code, like +92 300 1234567, or leave it empty." : undefined;
    case "businessType":
      return !v ? "Choose the kind of business you run." : undefined;
    case "country":
      return v.length < 2 ? "Enter your country." : undefined;
  }
}

/**
 * `quick` is the short first step used in the hero and at the end of the page:
 * one email box and one button. After a valid email, the other questions open
 * in place and the same button finishes the sign-up.
 */
export function WaitlistForm({ id = "waitlist", compact = false, quick = false }: { id?: string; compact?: boolean; quick?: boolean }) {
  const form = useRef<HTMLFormElement>(null);
  const result = useRef<HTMLDivElement>(null);
  const opened = useRef(0);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [fallback, setFallback] = useState("");
  const [sentTo, setSentTo] = useState("");
  const [open, setOpen] = useState(!quick);

  useEffect(() => {
    opened.current = Date.now();
  }, []);
  useEffect(() => {
    if (status === "sent" || status === "failed") result.current?.focus();
  }, [status]);

  const onBlur = (field: Field) => (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    if (!e.target.value) return; // judge only what the visitor has typed
    setErrors((prev) => ({ ...prev, [field]: check(field, e.target.value) }));
  };
  const onInput = (field: Field) => () => {
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const data = new FormData(e.currentTarget);
    const text = (key: string) => String(data.get(key) ?? "").trim();

    // Quick form, first step: only the email is asked, then the rest opens.
    if (!open) {
      const message = check("email", text("email"));
      setErrors({ email: message });
      if (message) return form.current?.querySelector<HTMLElement>('[name="email"]')?.focus();
      setOpen(true);
      window.setTimeout(() => form.current?.querySelector<HTMLElement>('[name="name"]')?.focus(), 60);
      // Save the email at once, so it is kept even if the visitor stops here. Nothing is shown if it fails.
      fetch("/api/waitlist", { method: "POST", headers: { "content-type": "application/json", accept: "application/json" }, body: JSON.stringify({ step: "email", email: text("email"), website: text("website"), elapsed: Date.now() - opened.current }) }).catch(() => undefined);
      return;
    }

    const found: Errors = {};
    (["name", "email", "whatsapp", "businessType", "country"] as Field[]).forEach((field) => {
      const message = check(field, text(field));
      if (message) found[field] = message;
    });
    setErrors(found);
    const first = (Object.keys(found) as Field[])[0];
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    const payload = {
      name: text("name"),
      email: text("email"),
      whatsapp: text("whatsapp"),
      businessType: text("businessType"),
      country: text("country"),
      website: text("website"), // spam trap: people never see or fill this
      elapsed: Date.now() - opened.current,
    };

    setFallback(
      [
        "Please add me to the Autobytee waitlist.",
        `Name: ${payload.name}`,
        `Email: ${payload.email}`,
        payload.whatsapp ? `WhatsApp: ${payload.whatsapp}` : "",
        `Business type: ${payload.businessType}`,
        `Country: ${payload.country}`,
      ]
        .filter(Boolean)
        .join("\n"),
    );

    setStatus("sending");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const body = (await res.json().catch(() => null)) as { ok?: boolean; fields?: Errors } | null;
      if (res.ok && body?.ok) {
        setSentTo(payload.email);
        setStatus("sent");
        return;
      }
      if (res.status === 422 && body?.fields) {
        setErrors(body.fields);
        setStatus("idle");
        return;
      }
      setStatus("failed");
    } catch {
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <div id={id} ref={result} tabIndex={-1} role="status" className="form-card card scroll-mt-28 p-7 outline-none md:p-9">
        <span className="sent-mark grid h-14 w-14 place-items-center rounded-2xl bg-mint/15 text-mint">
          <Check className="h-7 w-7" />
        </span>
        <h3 className="display mt-5 text-[2rem]">
          You are on <em>the list.</em>
        </h3>
        <p className="mt-3 text-lg leading-relaxed text-soft">
          Thank you. We will email <strong className="break-all font-semibold text-fg">{sentTo}</strong> when your place opens.
        </p>
        <h4 className="mt-6 font-semibold">What happens next</h4>
        <ol className="mt-3 space-y-2.5">
          {["We open places a few at a time.", `You get an email with your link. Your ${pricing.trialDays}-day free trial starts then.`, "You do not need a card."].map((step, i) => (
            <li key={step} className="flex items-start gap-3.5">
              <span className="grid h-7 w-7 flex-none place-items-center rounded-lg border border-accent/50 font-mono text-xs text-coral">{i + 1}</span>
              <span className="pt-0.5 text-soft">{step}</span>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-sm text-faint">Wrong email? Write to {site.email} and we will fix it.</p>
      </div>
    );
  }

  const describe = (field: Field) => (errors[field] ? `wl-${id}-${field}-error` : undefined);
  const Problem = ({ field }: { field: Field }) =>
    errors[field] ? (
      <p id={`wl-${id}-${field}-error`} className="field-error">
        <Alert className="h-4 w-4 flex-none" />
        {errors[field]}
      </p>
    ) : null;

  return (
    <form
      id={id}
      ref={form}
      onSubmit={submit}
      action="/api/waitlist"
      method="post"
      noValidate
      aria-labelledby={`${id}-title`}
      className={quick ? (open ? "form-card card scroll-mt-28 grid gap-4 p-5 text-left md:p-6" : "scroll-mt-28 grid gap-3 text-left sm:grid-cols-[1fr_auto]") : `form-card card scroll-mt-28 grid gap-5 ${compact ? "p-5 md:p-6" : "p-6 md:p-8"}`}
    >
      <div className={quick ? (open ? "" : "sr-only") : ""}>
        <h2 id={`${id}-title`} className="display text-[1.7rem] md:text-[2rem]">
          Join the <em>waitlist</em>
        </h2>
        <p className="mt-2 text-soft">
          We open places a few at a time. {pricing.trialDays} days free when yours opens, no card needed.
        </p>
      </div>

      <div className={`field ${!open ? "hidden" : ""}`}>
        <label htmlFor={`${id}-name`}>Your name</label>
        <input
          id={`${id}-name`}
          name="name"
          className="input"
          autoComplete="name"
          required
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={describe("name")}
          onBlur={onBlur("name")}
          onInput={onInput("name")}
        />
        <Problem field="name" />
      </div>

      <div className={`field ${quick && !open ? "sm:col-start-1 sm:row-start-1" : ""}`}>
        <label htmlFor={`${id}-email`} className={quick && !open ? "sr-only" : ""}>Email</label>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          className="input"
          autoComplete="email"
          placeholder={quick && !open ? "Your email" : undefined}
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          required
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={describe("email")}
          onBlur={onBlur("email")}
          onInput={onInput("email")}
        />
        <Problem field="email" />
      </div>

      <div className={`field ${!open ? "hidden" : ""}`}>
        <label htmlFor={`${id}-whatsapp`}>
          WhatsApp number <span className="font-normal text-faint">(optional)</span>
        </label>
        <input
          id={`${id}-whatsapp`}
          name="whatsapp"
          type="tel"
          inputMode="tel"
          className="input"
          autoComplete="tel"
          placeholder="+92 300 1234567"
          aria-invalid={errors.whatsapp ? true : undefined}
          aria-describedby={describe("whatsapp")}
          onBlur={onBlur("whatsapp")}
          onInput={onInput("whatsapp")}
        />
        <Problem field="whatsapp" />
      </div>

      <div className={`grid gap-5 sm:grid-cols-2 ${!open ? "hidden" : ""}`}>
        <div className="field">
          <label htmlFor={`${id}-type`}>Type of business</label>
          <select
            id={`${id}-type`}
            name="businessType"
            className="input"
            defaultValue=""
            required
            aria-invalid={errors.businessType ? true : undefined}
            aria-describedby={describe("businessType")}
            onBlur={onBlur("businessType")}
            onChange={onInput("businessType")}
          >
            <option value="">Choose one</option>
            {waitlistForm.businessTypes.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
          <Problem field="businessType" />
        </div>
        <div className="field">
          <label htmlFor={`${id}-country`}>Country</label>
          <input
            id={`${id}-country`}
            name="country"
            className="input"
            autoComplete="country-name"
            required
            aria-invalid={errors.country ? true : undefined}
            aria-describedby={describe("country")}
            onBlur={onBlur("country")}
            onInput={onInput("country")}
          />
          <Problem field="country" />
        </div>
      </div>

      {/* Spam trap. Hidden from people and from assistive technology. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={`${id}-website`}>Leave this field empty</label>
        <input id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {status === "failed" && (
        <div ref={result} tabIndex={-1} role="alert" className="rounded-xl border border-rose/50 bg-rose/10 p-4 outline-none">
          <p className="flex items-start gap-2.5 font-semibold">
            <Alert className="mt-0.5 h-5 w-5 flex-none text-rose" />
            We could not save your place just now.
          </p>
          <p className="mt-2 text-soft">Nothing you typed is lost. Try again, or email the same details to {site.email}.</p>
          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent("Autobytee waitlist")}&body=${encodeURIComponent(fallback)}`}
            className="btn btn-sm btn-ghost mt-3"
          >
            Email it to us
          </a>
        </div>
      )}

      <div className={quick && !open ? "sm:col-start-2 sm:row-start-1" : ""}>
        <button type="submit" className={`btn btn-primary ${quick && !open ? "w-full sm:w-auto" : "w-full"}`} disabled={status === "sending"}>
          {status === "sending" ? "Saving…" : status === "failed" ? "Try again" : "Join the waitlist"}
          {status !== "sending" && <ArrowRight />}
        </button>
        <p className={`mt-3 text-sm text-faint ${quick && !open ? "hidden" : ""}`}>
          We only use your details to tell you when your place opens. See our <a href="/privacy" className="underline underline-offset-2 hover:text-fg">Privacy Policy</a>.
        </p>
      </div>
    </form>
  );
}
