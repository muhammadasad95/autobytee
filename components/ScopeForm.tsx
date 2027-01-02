"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { booking, scopeForm, site, type IconName } from "@/data/site";
import { ROBOT_FIELD, RobotCheck, resetRobotCheck } from "./RobotCheck";
import { Alert, ArrowRight, Calendar, Check, Glyph } from "./ui";

/**
 * The scope request form. It posts JSON to /api/scope (functions/api/scope.js,
 * a Cloudflare Pages Function) which emails the request to us.
 *
 *  - Errors appear when a field is left, or on submit, never while typing.
 *    On a failed submit, focus moves to the first field that needs fixing.
 *  - If sending fails, the same details can be emailed in one tap,
 *    so a request is never lost.
 *  - Without JavaScript the form still posts to the same address.
 */

type Field = "name" | "email" | "details";
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "sending" | "sent" | "failed";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Icon for each "What do you need?" tile. Anything not listed gets the spark. */
const needIcons: Record<string, IconName> = {
  "Identity & access": "shield",
  "AI agent": "chat",
  "Automation or internal tool": "automation",
  "Web or mobile app": "app",
  "SaaS or portal": "platform",
  Website: "web",
};

function check(field: Field, value: string): string | undefined {
  const v = value.trim();
  if (field === "name") return v.length < 2 ? "Enter your name." : undefined;
  if (field === "email") return !EMAIL.test(v) ? "Enter an email address we can reply to, like name@company.com." : undefined;
  return v.length < 20 ? "Tell us a little more: a sentence or two about what you need built." : undefined;
}

export function ScopeForm() {
  const form = useRef<HTMLFormElement>(null);
  const result = useRef<HTMLDivElement>(null);
  const opened = useRef(0);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [needs, setNeeds] = useState<string[]>([]);
  const [fallback, setFallback] = useState("");
  const [sentNeeds, setSentNeeds] = useState<string[]>([]);

  useEffect(() => {
    opened.current = Date.now();
    // Arriving from a service button ("Book an IAM review") ticks that need.
    const tick = (need: string | null | undefined) => {
      if (need && scopeForm.needs.includes(need)) setNeeds((list) => (list.includes(need) ? list : [...list, need]));
    };
    tick(new URLSearchParams(window.location.search).get("need"));
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement | null)?.closest?.<HTMLElement>("[data-need]");
      if (link) tick(link.dataset.need);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (status === "sent" || status === "failed") result.current?.focus();
  }, [status]);

  const onBlur = (field: Field) => (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    // Only judge a field the visitor has actually typed in.
    if (!e.target.value) return;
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

    const found: Errors = {};
    (["name", "email", "details"] as Field[]).forEach((field) => {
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
      company: text("company"),
      needs,
      budget: text("budget"),
      timeline: text("timeline"),
      details: text("details"),
      website: text("website"), // spam trap: people never see or fill this
      elapsed: Date.now() - opened.current,
      [ROBOT_FIELD]: text(ROBOT_FIELD),
    };

    // Kept ready in case sending fails: the same request as an email.
    setFallback(
      [
        `Scope request from ${payload.name}${payload.company ? ` (${payload.company})` : ""}`,
        `Email: ${payload.email}`,
        needs.length ? `Needs: ${needs.join(", ")}` : "",
        payload.budget ? `Budget: ${payload.budget}` : "",
        payload.timeline ? `Timeline: ${payload.timeline}` : "",
        "",
        payload.details,
      ]
        .filter((line, i) => line || i === 5)
        .join("\n"),
    );

    setStatus("sending");
    try {
      const res = await fetch("/api/scope", {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const body = (await res.json().catch(() => null)) as { ok?: boolean } | null;
      const ok = res.ok && !!body?.ok;
      if (ok) {
        setSentNeeds(needs);
      }
      if (!ok) resetRobotCheck();
      setStatus(ok ? "sent" : "failed");
    } catch {
      resetRobotCheck();
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <div ref={result} tabIndex={-1} role="status" className="form-card card p-8 outline-none md:p-10">
        <span className="sent-mark grid h-16 w-16 place-items-center rounded-2xl bg-mint/15 text-mint">
          <Check className="h-8 w-8" />
        </span>
        <h3 className="display mt-6 text-[2.2rem]">
          Request <em>sent.</em>
        </h3>
        <p className="mt-3 max-w-md text-lg leading-relaxed text-soft">
          Thank you. Your request is with us{sentNeeds.length ? `: ${sentNeeds.join(", ")}` : ""}.
        </p>

        <h4 className="mt-8 font-semibold">What happens next</h4>
        <ol className="mt-4 space-y-3">
          {["We read your request.", "We reply by email with a plan, a timeline and a fixed price.", "You decide. Nothing is owed until you approve a scope."].map(
            (step, i) => (
              <li key={step} className="flex items-start gap-4">
                <span className="grid h-8 w-8 flex-none place-items-center rounded-lg border border-accent/50 font-mono text-xs text-coral">
                  {i + 1}
                </span>
                <span className="pt-1 text-soft">{step}</span>
              </li>
            ),
          )}
        </ol>

        <div className="mt-9 flex flex-wrap gap-3">
          <a href={booking.url} target="_blank" rel="noreferrer" className="btn btn-ghost">
            <Calendar />
            {booking.label}
          </a>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              setNeeds([]);
              setErrors({});
              opened.current = Date.now();
              setStatus("idle");
            }}
          >
            Send another request
          </button>
        </div>
      </div>
    );
  }

  const describe = (field: Field) => (errors[field] ? `${field}-error` : undefined);
  const Problem = ({ field }: { field: Field }) =>
    errors[field] ? (
      <p id={`${field}-error`} className="field-error">
        <Alert className="h-4 w-4 flex-none" />
        {errors[field]}
      </p>
    ) : null;

  return (
    <form
      ref={form}
      onSubmit={submit}
      action="/api/scope"
      method="post"
      noValidate
      aria-labelledby="contact-title"
      className="form-card card grid gap-6 p-6 md:p-9"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="field">
          <label htmlFor="sf-name">Your name</label>
          <input
            id="sf-name"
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
        <div className="field">
          <label htmlFor="sf-email">Work email</label>
          <input
            id="sf-email"
            name="email"
            type="email"
            className="input"
            autoComplete="email"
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
      </div>

      <div className="field">
        <label htmlFor="sf-company">
          Company <span className="font-normal text-faint">(optional)</span>
        </label>
        <input id="sf-company" name="company" className="input" autoComplete="organization" />
      </div>

      <fieldset>
        <legend className="legend">
          What do you need? <span className="font-normal text-faint">(pick all that apply)</span>
        </legend>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
          {scopeForm.needs.map((need) => (
            <label key={need} className="need-tile last:odd:sm:col-span-2">
              <input
                type="checkbox"
                name="needs"
                value={need}
                checked={needs.includes(need)}
                onChange={(e) => setNeeds((list) => (e.target.checked ? [...list, need] : list.filter((n) => n !== need)))}
              />
              <span className="need-icon">
                <Glyph name={needIcons[need] ?? "spark"} className="h-[1.1rem] w-[1.1rem]" />
              </span>
              <span className="flex-1">{need}</span>
              <span className="need-check">
                <Check className="h-3 w-3" />
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="field">
          <label htmlFor="sf-budget">
            Budget <span className="font-normal text-faint">(optional)</span>
          </label>
          <select id="sf-budget" name="budget" className="input" defaultValue="">
            <option value="">Choose a range</option>
            {scopeForm.budgets.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="sf-timeline">
            Timeline <span className="font-normal text-faint">(optional)</span>
          </label>
          <select id="sf-timeline" name="timeline" className="input" defaultValue="">
            <option value="">Choose a timeline</option>
            {scopeForm.timelines.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="sf-details">What should we build?</label>
        <textarea
          id="sf-details"
          name="details"
          className="input"
          required
          minLength={20}
          maxLength={5000}
          placeholder="What it should do, who will use it, and anything it has to connect to."
          aria-invalid={errors.details ? true : undefined}
          aria-describedby={describe("details")}
          onBlur={onBlur("details")}
          onInput={onInput("details")}
        />
        <Problem field="details" />
      </div>

      {/* Spam trap. Hidden from people and from assistive technology. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="sf-website">Leave this field empty</label>
        <input id="sf-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <RobotCheck />

      {status === "failed" && (
        <div ref={result} tabIndex={-1} role="alert" className="rounded-xl border border-rose/50 bg-rose/10 p-5 outline-none">
          <p className="flex items-start gap-2.5 font-semibold">
            <Alert className="mt-0.5 h-5 w-5 flex-none text-rose" />
            We could not send your request just now.
          </p>
          <p className="mt-2 text-soft">
            Nothing you typed is lost. Email the same details to {site.email}, try again, or book a call.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a href={`mailto:${site.email}?subject=${encodeURIComponent("Scope request")}&body=${encodeURIComponent(fallback)}`} className="btn btn-sm btn-ghost">
              Email it to us
            </a>
            <a href={booking.url} target="_blank" rel="noreferrer" className="btn btn-sm btn-ghost">
              <Calendar />
              {booking.short}
            </a>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : status === "failed" ? "Try again" : "Send scope request"}
          {status !== "sending" && <ArrowRight />}
        </button>
        <p className="text-sm text-soft">We reply with a plan, a timeline and a fixed price.</p>
      </div>
    </form>
  );
}
