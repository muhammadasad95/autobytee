import { sectors, stack } from "@/data/site";

/**
 * One moving row. The visible tracks are decoration (they repeat the list so
 * the loop has no gap), so screen readers get the list once, from `SrList`.
 */
function Row({ items, repeat, reverse = false, duration }: { items: string[]; repeat: number; reverse?: boolean; duration: string }) {
  const loop = Array.from({ length: repeat }, () => items).flat();
  const track = (
    <ul className="marquee-track">
      {loop.map((item, i) => (
        <li key={i} className="flex items-center gap-[var(--gap,3rem)] whitespace-nowrap">
          {item}
          <span className="h-1.5 w-1.5 rounded-full bg-accent/70" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee" aria-hidden="true" data-reverse={reverse || undefined} style={{ "--dur": duration } as React.CSSProperties}>
      {track}
      {track}
    </div>
  );
}

const SrList = ({ label, items }: { label: string; items: string[] }) => (
  <p className="sr-only">
    {label}: {items.join(", ")}.
  </p>
);

/** Technologies we build with and sectors we have built for. Tools and markets, not partners or clients. */
export function Marquee() {
  return (
    <section aria-label="Technologies and sectors" className="border-t border-line bg-surface py-10 md:py-12">
      <p className="mb-6 px-5 text-center text-sm text-faint">What we build with, and who we have built for</p>
      <SrList label="Technologies" items={stack} />
      <SrList label="Sectors" items={sectors} />
      <div className="space-y-5">
        <div className="font-display text-xl font-semibold tracking-[-0.02em] text-fg/85 md:text-2xl">
          <Row items={stack} repeat={2} duration="90s" />
        </div>
        <div className="text-base text-soft md:text-lg">
          <Row items={sectors} repeat={4} reverse duration="70s" />
        </div>
      </div>
    </section>
  );
}
