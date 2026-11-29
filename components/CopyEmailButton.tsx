"use client";

import { useState } from "react";
import { Check, Copy } from "./ui";

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked (permissions / insecure origin): fall back to the mail client.
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button type="button" onClick={copy} className="btn btn-ghost !pr-2.5">
      {copied ? "Copied" : email}
      <span className="grid h-7 w-7 place-items-center rounded-full bg-white/15">
        {copied ? <Check /> : <Copy />}
      </span>
      <span className="sr-only">{copied ? "Email address copied" : "Copy email address"}</span>
    </button>
  );
}
