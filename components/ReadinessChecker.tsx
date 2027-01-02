"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { answerLabel, readinessQuestions, resultAsText, scoreReadiness, type Answer, type ReadinessResult } from "@/data/readiness";
import { booking, site } from "@/data/site";
import { ROBOT_FIELD, RobotCheck, resetRobotCheck } from "./RobotCheck";
import { Alert, Calendar, Check } from "./ui";

/**
 * Ten questions, scored in the browser. Nothing is sent anywhere until the
 * visitor fills in the short form under the result, which posts to /api/scope
 * like the main contact form.
 */

const URL = `${site.url}/tools/enterprise-readiness-checker`;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const base: Answer[] = ["yes", "partly", "no", "unsure"];

export function ReadinessChecker() {
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [result, setResult] = useState<ReadinessResult | null>(null);
  const [missing, setMissing] = useState<string[]>([]);
  const top = useRef<HTMLDivElement>(null);
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (result) {
      top.current?.focus({ preventScroll: true });
      top.current?.scrollIntoView({ block: "start" });
    }
  }, [result]);

  const done = Object.keys(answers).length;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const left = readinessQuestions.filter((q) => !answers[q.id]).map((q) => q.id);
    setMissing(left);
    if (left.length) {
      form.current?.querySelector<HTMLInputElement>(`input[name="${left[0]}"]`)?.focus();
      return;
    }
    setResult(scoreReadiness(answers));
  };

  if (result)
    return (
      <div ref={top} tabIndex={-1} className="scroll-mt-28 outline-none">
        <Result
          result={result}
          onEdit={() => setResult(null)}
          onRestart={() => {
            setAnswers({});
            setMissing([]);
            setResult(null);
          }}
        />
      </div>
    );

  return (
    <form ref={form} onSubmit={submit} noValidate>
      <ol className="space-y-5">
        {readinessQuestions.map((q, i) => {
          const choices: Answer[] = q.na ? [...base, "na"] : base;
          const problem = missing.includes(q.id) && !answers[q.id];
          return (
            <li key={q.id}>
              <fieldset className={`card p-6 md:p-8 ${problem ? "!border-rose/60" : ""}`} aria-describedby={`${q.id}-hint`}>
                <legend className="sr-only">{q.question}</legend>
                <p className="text-sm font-medium text-coral">
                  {i + 1} of {readinessQuestions.length} · {q.topic}
                </p>
                <p aria-hidden="true" className="mt-2 text-xl font-semibold leading-snug">
                  {q.question}
                </p>
                <p id={`${q.id}-hint`} className="mt-2 max-w-3xl leading-relaxed text-soft">
                  {q.hint}
                </p>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {choices.map((value) => (
                    <label key={value} className="choice">
                      <input
                        type="radio"
                        name={q.id}
                        value={value}
                        checked={answers[q.id] === value}
                        onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: value }))}
                      />
                      <span>{value === "na" ? q.na : answerLabel[value]}</span>
                    </label>
                  ))}
                </div>
                {problem && (
                  <p className="field-error mt-4">
                    <Alert className="h-4 w-4 flex-none" />
                    Choose an answer. &quot;Not sure&quot; is fine.
                  </p>
                )}
              </fieldset>
            </li>
          );
        })}
      </ol>
      <div className="mt-8 flex flex-wrap items-center gap-5">
        <button type="submit" className="btn btn-primary">
          See my result
        </button>
        <p role="status" className="text-soft">
          {missing.length && done < readinessQuestions.length
            ? `${readinessQuestions.length - done} ${readinessQuestions.length - done === 1 ? "question" : "questions"} left to answer.`
            : `${done} of ${readinessQuestions.length} answered. No email needed.`}
        </p>
      </div>
    </form>
  );
}

function Result({ result, onEdit, onRestart }: { result: ReadinessResult; onEdit: () => void; onRestart: () => void }) {
  const [copied, setCopied] = useState<"idle" | "yes" | "failed">("idle");
  const text = resultAsText(result, URL);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied("yes");
    } catch {
      setCopied("failed");
    }
  };

  return (
    <>
      <div className="card p-6 md:p-9">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-9">
          <p className="flex-none">
            <span className="display block text-7xl text-coral">{result.score}</span>
            <span className="mt-1 block text-sm text-soft">out of 100</span>
          </p>
          <div className="sm:border-l sm:border-line sm:pl-9">
            <h2 className="display text-[clamp(1.7rem,3.2vw,2.4rem)]">{result.headline}</h2>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-soft">{result.summary}</p>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={booking.url} target="_blank" rel="noreferrer" className="btn btn-primary">
            <Calendar />
            Go through it on a call
          </a>
          <button type="button" className="btn btn-ghost" onClick={copy}>
            {copied === "yes" ? "Copied" : "Copy my result"}
          </button>
          <button type="button" className="btn btn-ghost" onClick={onEdit}>
            Change my answers
          </button>
        </div>
        <p role="status" className="sr-only">
          {copied === "yes" ? "Result copied." : ""}
        </p>
        {copied === "failed" && (
          <div className="field mt-6">
            <label htmlFor="rc-text">Your browser blocked copying. Select the text here instead.</label>
            <textarea id="rc-text" className="input" readOnly value={text} rows={8} />
          </div>
        )}
      </div>

      {result.gaps.length > 0 && (
        <section className="mt-12">
          <h3 className="display text-[clamp(1.6rem,3vw,2.2rem)]">
            What to fix, <em>in order</em>
          </h3>
          <ol className="mt-7 space-y-5">
            {result.gaps.map(({ item, answer }, i) => (
              <li key={item.id} className="card p-6 md:p-8">
                <p className="text-sm font-medium text-coral">You answered: {answerLabel[answer]}</p>
                <h4 className="mt-2 text-xl font-semibold">
                  {i + 1}. {item.topic}
                </h4>
                <p className="mt-3 max-w-3xl leading-relaxed text-soft">{item.why}</p>
                <p className="mt-3 max-w-3xl leading-relaxed">
                  <strong className="font-semibold">{answer === "unsure" ? "Find out first, then: " : "What to do: "}</strong>
                  {item.fix}
                </p>
                {item.link && (
                  <Link href={item.link.href} className="link-line mt-4 inline-block text-soft">
                    {item.link.label}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </section>
      )}

      {result.strengths.length > 0 && (
        <section className="mt-12">
          <h3 className="display text-[clamp(1.6rem,3vw,2.2rem)]">
            Already <em>in place</em>
          </h3>
          <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-3">
            {result.strengths.map((q) => (
              <li key={q.id} className="flex items-center gap-2.5">
                <span className="tick">
                  <Check className="h-3 w-3" />
                </span>
                {q.topic}
              </li>
            ))}
          </ul>
        </section>
      )}

      <PlanForm text={text} score={result.score} hasGaps={result.gaps.length > 0} />

      <button type="button" className="btn btn-ghost mt-8" onClick={onRestart}>
        Start again
      </button>
    </>
  );
}

function PlanForm({ text, score, hasGaps }: { text: string; score: number; hasGaps: boolean }) {
  const opened = useRef(0);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const note = useRef<HTMLDivElement>(null);

  useEffect(() => {
    opened.current = Date.now();
  }, []);
  useEffect(() => {
    if (status === "sent" || status === "failed") note.current?.focus();
  }, [status]);

  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const found = {
      name: get("name").length < 2 ? "Enter your name." : undefined,
      email: EMAIL.test(get("email")) ? undefined : "Enter an email address we can reply to, like name@company.com.",
    };
    setErrors(found);
    if (found.name || found.email) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${found.name ? "name" : "email"}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/scope", {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify({
          name: get("name"),
          email: get("email"),
          company: get("company"),
          needs: ["Identity & access"],
          details: `From the enterprise readiness checker.\n\n${text}`,
          website: get("website"), // spam trap: people never see or fill this
          elapsed: Date.now() - opened.current,
          [ROBOT_FIELD]: get(ROBOT_FIELD),
        }),
      });
      const body = (await res.json().catch(() => null)) as { ok?: boolean } | null;
      const ok = res.ok && !!body?.ok;
      if (!ok) resetRobotCheck();
      setStatus(ok ? "sent" : "failed");
    } catch {
      resetRobotCheck();
      setStatus("failed");
    }
  };

  if (status === "sent")
    return (
      <div ref={note} tabIndex={-1} role="status" className="card mt-12 p-6 outline-none md:p-9">
        <h3 className="display text-[1.8rem]">
          Result <em>sent.</em>
        </h3>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-soft">
          Thank you. We read it and reply by email with {hasGaps ? "the order we would tackle it in" : "anything we would double-check"}.
        </p>
      </div>
    );

  const mail = `mailto:${site.email}?subject=${encodeURIComponent(`Readiness check: ${score} out of 100`)}&body=${encodeURIComponent(text)}`;

  return (
    <form onSubmit={send} noValidate aria-labelledby="plan-title" className="card mt-12 grid gap-6 p-6 md:p-9">
      <div>
        <h3 id="plan-title" className="display text-[1.8rem]">
          Want a second <em>opinion?</em>
        </h3>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-soft">
          Send us this result and we will reply with what we would do first, and what can wait. It is free, and we use your details only to reply.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="field">
          <label htmlFor="rc-name">Your name</label>
          <input id="rc-name" name="name" className="input" autoComplete="name" required aria-invalid={errors.name ? true : undefined} aria-describedby={errors.name ? "rc-name-error" : undefined} />
          {errors.name && (
            <p id="rc-name-error" className="field-error">
              <Alert className="h-4 w-4 flex-none" />
              {errors.name}
            </p>
          )}
        </div>
        <div className="field">
          <label htmlFor="rc-email">Work email</label>
          <input id="rc-email" name="email" type="email" className="input" autoComplete="email" autoCapitalize="none" spellCheck={false} required aria-invalid={errors.email ? true : undefined} aria-describedby={errors.email ? "rc-email-error" : undefined} />
          {errors.email && (
            <p id="rc-email-error" className="field-error">
              <Alert className="h-4 w-4 flex-none" />
              {errors.email}
            </p>
          )}
        </div>
      </div>
      <div className="field">
        <label htmlFor="rc-company">
          Product or company <span className="font-normal text-faint">(optional)</span>
        </label>
        <input id="rc-company" name="company" className="input" autoComplete="organization" />
      </div>
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="rc-website">Leave this field empty</label>
        <input id="rc-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <RobotCheck />
      {status === "failed" && (
        <div ref={note} tabIndex={-1} role="alert" className="rounded-xl border border-rose/50 bg-rose/10 p-5 outline-none">
          <p className="font-semibold">We could not send it just now.</p>
          <p className="mt-2 text-soft">Your result is still here. Email it to us instead, or try again.</p>
          <a href={mail} className="btn btn-sm btn-ghost mt-4">
            Email it to us
          </a>
        </div>
      )}
      <div>
        <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send my result"}
        </button>
      </div>
    </form>
  );
}
