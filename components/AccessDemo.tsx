"use client";

import { useState } from "react";
import { accessDemo } from "@/data/site";
import { Check, Close } from "./ui";

/**
 * A small working example of role-based access: choose a role and the list
 * shows what it may do. The roles and actions are made up for the example.
 */
export function AccessDemo() {
  const [selected, setSelected] = useState(0);
  const role = accessDemo.roles[selected];

  return (
    <div className="rounded-2xl border border-line-mid bg-ground/70 p-5 md:p-6">
      <fieldset>
        <legend className="legend">Try it: pick a role</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {accessDemo.roles.map((item, i) => (
            <label key={item.name} className="choice">
              <input type="radio" name="demo-role" checked={i === selected} onChange={() => setSelected(i)} />
              <span>{item.name}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <ul className="mt-5 space-y-2" aria-live="polite" aria-label={`What a ${role.name.toLowerCase()} can do`}>
        {accessDemo.resources.map((resource, i) => {
          const allowed = role.allow.includes(i);
          return (
            <li
              key={resource}
              data-allowed={allowed}
              className={`access-row flex items-center justify-between gap-4 rounded-xl border px-4 py-3 text-[0.95rem] ${
                allowed ? "border-mint/30 bg-mint/[0.07]" : "border-line bg-transparent"
              }`}
            >
              {resource}
              <span className={`flex items-center gap-1.5 font-mono text-xs ${allowed ? "text-mint" : "text-soft"}`}>
                {allowed ? <Check className="h-3.5 w-3.5" /> : <Close className="h-3.5 w-3.5" />}
                {allowed ? "allow" : "deny"}
              </span>
            </li>
          );
        })}
      </ul>

      <p className="mt-4 font-mono text-xs text-faint">
        {role.allow.length} of {accessDemo.resources.length} allowed. Anything not granted is denied.
      </p>
    </div>
  );
}
