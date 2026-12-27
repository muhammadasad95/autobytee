/** Drawn pictures for the follow-ups and reviews pages. Made-up names and words. */
const Tog = ({ on }: { on: boolean }) => (
  <span className={`relative inline-block h-6 w-11 flex-none rounded-full ${on ? "bg-mint" : "bg-fg/20"}`} aria-hidden="true">
    <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow ${on ? "right-0.5" : "left-0.5"}`} />
  </span>
);

export function FollowUpsArt() {
  const rows: [string, boolean][] = [["Thank new enquiries", true], ["Remind me about waiting enquiries", true], ["Check in again after 3 days", false], ["Ask for a review", true]];
  return (
    <div className="grid gap-3" aria-hidden="true">
      <div className="rounded-xl border border-line-mid bg-white p-4">
        <p className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-faint">Offer email <span className="rounded-full bg-mint/10 px-2 py-0.5 normal-case tracking-normal text-mint">Only people who agreed</span></p>
        <p className="mt-2 text-lg font-semibold">New this week: linen sets are back</p>
        <p className="mt-1 text-base text-soft">Thank you for being one of our customers. Show this message in the shop for a small gift.</p>
        <p className="mt-3 flex gap-2"><span className="rounded-lg border border-line-mid px-3 py-1.5 text-base font-semibold">Send me a test first</span><span className="rounded-lg bg-accent px-4 py-1.5 text-base font-semibold text-on-accent">Send</span></p>
      </div>
      <div className="rounded-xl border border-line-mid bg-white p-4">
        <p className="flex items-center justify-between text-base font-semibold">Follow-ups <span className="flex items-center gap-2 text-sm font-normal text-soft">Pause all <Tog on={false} /></span></p>
        <ul className="mt-2 divide-y divide-line">
          {rows.map(([t, on]) => (
            <li key={t} className="flex items-center justify-between gap-3 py-2.5 text-base"><span>{t}</span><Tog on={on} /></li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function ReviewsArt() {
  return (
    <div className="grid gap-3" aria-hidden="true">
      <div className="rounded-xl border border-line-mid bg-white p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-faint">Email, a day after the visit</p>
        <p className="mt-2 text-base">Thank you for coming, Amna. Would you tell others how it went?</p>
        <p className="mt-3 flex items-center gap-3"><span className="text-[1.3rem] tracking-[0.1em] text-[#e8a33a]">★★★★★</span><span className="rounded-lg bg-fg px-4 py-1.5 text-base font-semibold text-[#fffcf8]">Write a review</span></p>
      </div>
      <div className="rounded-xl border border-line-mid bg-white p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-faint">On your website, after the customer agreed</p>
        <p className="mt-2 text-[1.2rem] tracking-[0.1em] text-[#e8a33a]">★★★★★</p>
        <p className="mt-1 text-lg font-semibold">“They answered the same day.”</p>
        <p className="mt-1 text-base text-soft">Sana K. · Google review</p>
      </div>
    </div>
  );
}
