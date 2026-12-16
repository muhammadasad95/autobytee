"use client";

import { useState } from "react";
import { ArrowRight } from "./ui";

/** A live demo that loads only when the visitor asks for it, so the page itself stays light. */
export function LiveDemo({ src, poster, title }: { src: string; poster: string; title: string }) {
  const [open, setOpen] = useState(false);
  const frame = "h-[min(730px,85svh)] w-full rounded-2xl border border-line-mid";

  return (
    <div className="mt-9 max-w-6xl">
      {open ? (
        <iframe src={src} title={title} className={`${frame} bg-[#EDF1F4]`} />
      ) : (
        <div className={`${frame} relative overflow-hidden bg-[#EDF1F4]`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={poster} alt="" width={1152} height={680} loading="lazy" className="h-full w-full object-cover object-left-top opacity-40" />
          <div className="absolute inset-0 grid place-items-center">
            <button type="button" onClick={() => setOpen(true)} className="btn btn-primary">
              Start the live demo
              <ArrowRight />
            </button>
          </div>
        </div>
      )}
      <p className="mt-4 text-sm text-soft">
        <a href={src} target="_blank" rel="noreferrer" className="link-line">
          Open the demo in a new tab
        </a>
      </p>
    </div>
  );
}
