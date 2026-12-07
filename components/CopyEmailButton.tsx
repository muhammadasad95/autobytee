"use client";

import { useState } from "react";
import { Check, Copy } from "./ui";

/** Shows the email address and copies it on click. A secondary route; the form is the main one. */
export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked (permissions or an insecure origin): open the mail app instead.
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button type="button" onClick={copy} className="btn btn-ghost">
      {copied ? "Copied" : email}
      {copied ? <Check /> : <Copy />}
      <span className="sr-only">{copied ? "Email address copied" : "Copy email address"}</span>
    </button>
  );
}
