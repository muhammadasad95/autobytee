"use client";

import { useEffect, useState } from "react";

/**
 * Current time in the studio's time zone, e.g. "8:02 PM".
 * Renders a same-width placeholder on the server so the text never jumps,
 * then ticks on the minute.
 */
export function LocalClock({ timeZone }: { timeZone: string }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    let timer = 0;
    const tick = () => {
      const date = new Date();
      setNow(date);
      // Re-arm for the start of the next minute.
      timer = window.setTimeout(tick, 60_000 - (date.getSeconds() * 1000 + date.getMilliseconds()) + 50);
    };
    tick();
    return () => window.clearTimeout(timer);
  }, []);

  const text = now
    ? new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone }).format(now)
    : "";

  return (
    <time dateTime={now?.toISOString()} className="inline-block min-w-[7ch] tabular-nums">
      {text || " "}
    </time>
  );
}
