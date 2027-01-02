"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { site } from "@/data/site";
import { ROBOT_FIELD, RobotCheck, resetRobotCheck } from "../RobotCheck";
import { Alert, ArrowRight, Check } from "../ui";

/**
 * The message form on /contact. Posts JSON to /api/contact
 * (functions/api/contact.js), which emails it to us. Same behaviour and spam
 * protection as the scope form, and the same email fallback if sending fails.
 */

type Field = "name" | "email" | "message";
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "sending" | "sent" | "failed";
type Notice = "" | "wait" | "robot";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function check(field: Field, raw: string): string | undefined {
  const v = raw.trim();
  if (field === "name") return v.length < 2 ? "Enter your name." : undefined;
  if (field === "email") return !EMAIL.test(v) ? "Enter an email address we can reply to, like name@company.com." : undefined;
  return v.length < 10 ? "Write a short message so we know how to help." : undefined;
}

export function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const result = useRef<HTMLDivElement>(null);
  const opened = useRef(0);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [fallback, setFallback] = useState("");
  const [notice, setNotice] = useState<Notice>("");

  useEffect(() => {
    opened.current = Date.now();
  }, []);
  useEffect(() => {
    if (status === "sent" || status === "failed") result.current?.focus();
  }, [status]);

  const onBlur = (field: Field) => (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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
    (["name", "email", "message"] as Field[]).forEach((field) => {
      const message = check(field, text(field));
      if (message) found[field] = message;
    });
    setErrors(found);
    const first = (Object.keys(found) as Field[])[0];
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    const payload = { name: text("name"), email: text("email"), message: text("message"), website: text("website"), elapsed: Date.now() - opened.current, [ROBOT_FIELD]: text(ROBOT_FIELD) };
    setNotice("");
    setFallback(`From ${payload.name} (${payload.email})\n\n${payload.message}`);

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const body = (await res.json().catch(() => null)) as { ok?: boolean; fields?: Errors } | null;
      if (res.ok && body?.ok) return setStatus("sent");
      if (res.status === 422 && body?.fields) {
        setErrors(body.fields);
        return setStatus("idle");
      }
      setNotice(res.status === 429 ? "wait" : res.status === 400 ? "robot" : "");
      resetRobotCheck();
      setStatus("failed");
    } catch {
      resetRobotCheck();
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <div ref={result} tabIndex={-1} role="status" className="form-card card p-7 outline-none md:p-9">
        <span className="sent-mark grid h-14 w-14 place-items-center rounded-2xl bg-mint/15 text-mint">
          <Check className="h-7 w-7" />
        </span>
        <h3 className="display mt-5 text-[2rem]">
          Message <em>sent.</em>
        </h3>
        <p className="mt-3 text-lg leading-relaxed text-soft">Thank you. We will reply by email.</p>
      </div>
    );
  }

  const describe = (field: Field) => (errors[field] ? `ct-${field}-error` : undefined);
  const Problem = ({ field }: { field: Field }) =>
    errors[field] ? (
      <p id={`ct-${field}-error`} className="field-error">
        <Alert className="h-4 w-4 flex-none" />
        {errors[field]}
      </p>
    ) : null;

  return (
    <form ref={form} onSubmit={submit} action="/api/contact" method="post" noValidate aria-labelledby="contact-form-title" className="form-card card grid gap-5 p-6 md:p-8">
      <h2 id="contact-form-title" className="display text-[1.7rem] md:text-[2rem]">
        Send us <em>a message</em>
      </h2>
      <div className="field">
        <label htmlFor="ct-name">Your name</label>
        <input id="ct-name" name="name" className="input" autoComplete="name" required aria-invalid={errors.name ? true : undefined} aria-describedby={describe("name")} onBlur={onBlur("name")} onInput={onInput("name")} />
        <Problem field="name" />
      </div>
      <div className="field">
        <label htmlFor="ct-email">Email</label>
        <input id="ct-email" name="email" type="email" className="input" autoComplete="email" autoCapitalize="none" autoCorrect="off" spellCheck={false} required aria-invalid={errors.email ? true : undefined} aria-describedby={describe("email")} onBlur={onBlur("email")} onInput={onInput("email")} />
        <Problem field="email" />
      </div>
      <div className="field">
        <label htmlFor="ct-message">How can we help?</label>
        <textarea id="ct-message" name="message" className="input" required minLength={10} maxLength={5000} aria-invalid={errors.message ? true : undefined} aria-describedby={describe("message")} onBlur={onBlur("message")} onInput={onInput("message")} />
        <Problem field="message" />
      </div>

      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="ct-website">Leave this field empty</label>
        <input id="ct-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {status === "failed" && (
        <div ref={result} tabIndex={-1} role="alert" className="rounded-xl border border-rose/50 bg-rose/10 p-4 outline-none">
          <p className="flex items-start gap-2.5 font-semibold">
            <Alert className="mt-0.5 h-5 w-5 flex-none text-rose" />
            {notice === "wait" ? "Too many messages from this connection." : notice === "robot" ? "Please tick the box that says you are a person." : "We could not send your message just now."}
          </p>
          <p className="mt-2 text-soft">
            {notice === "wait" ? `Nothing you typed is lost. Wait ten minutes, or email it to ${site.email}.` : notice === "robot" ? `Nothing you typed is lost. Tick the box, then send again, or email it to ${site.email}.` : `Nothing you typed is lost. Try again, or email it to ${site.email}.`}
          </p>
          <a href={`mailto:${site.email}?subject=${encodeURIComponent("Message from the website")}&body=${encodeURIComponent(fallback)}`} className="btn btn-sm btn-ghost mt-3">
            Email it to us
          </a>
        </div>
      )}

      <RobotCheck />

      <div>
        <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : status === "failed" ? "Try again" : "Send message"}
          {status !== "sending" && <ArrowRight />}
        </button>
      </div>
    </form>
  );
}
