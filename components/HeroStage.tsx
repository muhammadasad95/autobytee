"use client";

import { useEffect, useRef } from "react";
import { onMotion } from "./motion";
import { Check, Lock } from "./ui";

/**
 * Three floating cards in real 3D: a sign-in with an access decision, an AI
 * agent chat on a phone, and a delivered milestone. They are illustrations of
 * what we build, so the whole stage is hidden from screen readers.
 * The plane leans toward the cursor (mouse only), each card floats on its own
 * rhythm, and as the page scrolls the nearer cards travel further than the
 * far ones while the whole plane tips back. An ember bloom sits behind them.
 */
export function HeroStage() {
  const plane = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = plane.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const x = e.clientX / window.innerWidth - 0.5;
        const y = e.clientY / window.innerHeight - 0.5;
        el.style.setProperty("--py", `${(x * 15).toFixed(2)}deg`);
        el.style.setProperty("--px", `${(-y * 11).toFixed(2)}deg`);
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  // Scroll-linked depth: cards closer to the viewer move further, and the plane tips back.
  useEffect(
    () =>
      onMotion(({ gsap }) => {
        const el = plane.current;
        if (!el) return;
        const ctx = gsap.context(() => {
          const scrollTrigger = { trigger: el, start: "top 12%", end: "bottom top", scrub: 0.7 };
          gsap.to(el, { "--sx": "14deg", ease: "none", scrollTrigger });
          el.querySelectorAll<HTMLElement>(".fc-pos").forEach((card) => {
            gsap.to(card, { y: -Number(card.dataset.depth ?? 60), ease: "none", scrollTrigger });
          });
        }, el);
        return () => ctx.revert();
      }),
    [],
  );

  return (
    <div className="stage" aria-hidden="true">
      <div className="stage-inner">
        <div className="stage-bloom" />
        <div ref={plane} className="stage-plane">
          {/* Phone: an AI front desk taking a booking */}
          <div className="fc-pos" data-depth="50" style={{ right: 0, top: 40, "--i": 1, "--dur": "9s", "--delay": "-2s", "--wob": "-2.5deg" } as React.CSSProperties}>
            <div
              className="fc h-[470px] w-[248px] rounded-[38px] p-3"
              style={{ transform: "rotateY(-28deg) rotateX(9deg) rotateZ(4deg) translateZ(30px)" }}
            >
              <div className="flex h-full flex-col gap-[9px] rounded-[28px] border border-line bg-[#0b0d10] px-3 py-3.5">
                <div className="flex items-center gap-2.5 border-b border-line pb-2.5 text-[13px] font-semibold">
                  <span className="h-7 w-7 rounded-full bg-gradient-to-br from-accent to-coral" />
                  <span>
                    AI front desk
                    <span className="block text-[10.5px] font-normal text-mint">online</span>
                  </span>
                </div>
                <p className="max-w-[84%] self-end rounded-[14px] rounded-br-[5px] border border-accent/30 bg-accent/20 px-[11px] py-[9px] text-[12px] leading-snug">
                  Do you have a slot for a check-up tomorrow?
                </p>
                <p className="max-w-[84%] self-start rounded-[14px] rounded-bl-[5px] border border-line bg-raised px-[11px] py-[9px] text-[12px] leading-snug text-soft">
                  Yes, 4:30 pm is open. Shall I book it for you?
                </p>
                <p className="max-w-[84%] self-end rounded-[14px] rounded-br-[5px] border border-accent/30 bg-accent/20 px-[11px] py-[9px] text-[12px] leading-snug">
                  Yes please
                </p>
                <p className="max-w-[84%] self-start rounded-[14px] rounded-bl-[5px] border border-line bg-raised px-[11px] py-[9px] text-[12px] leading-snug text-soft">
                  Booked. You will get a reminder here an hour before.
                </p>
                <div className="mt-auto flex h-9 items-center rounded-full border border-line px-3.5 text-[11.5px] text-faint">
                  Type a message
                </div>
              </div>
            </div>
          </div>

          {/* Sign-in and the access decision that follows it */}
          <div className="fc-pos" data-depth="110" style={{ left: 0, top: 168, "--i": 0, "--dur": "8s", "--wob": "2.5deg" } as React.CSSProperties}>
            <div
              className="fc w-[350px] p-[22px]"
              style={{ transform: "rotateY(29deg) rotateX(10deg) rotateZ(-4deg) translateZ(70px)" }}
            >
              <div className="flex items-center gap-3">
                <span className="grid h-[38px] w-[38px] place-items-center rounded-[11px] bg-accent/15 text-coral">
                  <Lock className="h-[18px] w-[18px]" />
                </span>
                <div>
                  <p className="font-display text-[17px] font-bold tracking-[-0.02em]">Sign in</p>
                  <p className="mt-0.5 font-mono text-[11.5px] text-faint">portal.your-company.com</p>
                </div>
              </div>
              <div className="mt-[18px] flex h-11 items-center rounded-[11px] border border-line bg-fg/[0.04] px-3.5 font-medium">
                Continue with single sign-on
              </div>
              <div className="mt-2.5 flex h-11 items-center rounded-[11px] border border-line bg-fg/[0.04] px-3.5 font-medium">
                Use a passkey
              </div>
              <div className="mt-4 border-t border-line pt-4">
                <p className="flex items-center gap-2.5 font-semibold">
                  <span className="dot" />
                  Access granted
                </p>
                <dl className="mt-3 grid grid-cols-[1fr_auto] gap-y-[7px] font-mono text-[12px] text-soft">
                  <dt>role</dt>
                  <dd>finance-admin</dd>
                  <dt>invoices.approve</dt>
                  <dd className="text-mint">allow</dd>
                  <dt>payroll.export</dt>
                  <dd className="text-faint">deny</dd>
                </dl>
              </div>
            </div>
          </div>

          {/* A milestone, delivered and billed */}
          <div className="fc-pos" data-depth="180" style={{ left: 120, top: 532, "--i": 2, "--dur": "7s", "--delay": "-4s", "--wob": "3deg" } as React.CSSProperties}>
            <div
              className="fc w-[330px] px-5 py-[18px]"
              style={{ transform: "rotateY(16deg) rotateX(19deg) rotateZ(-3deg) translateZ(150px)" }}
            >
              <div className="flex items-center justify-between font-semibold">
                Milestone 2 of 5
                <span className="inline-flex items-center gap-1 rounded-full border border-mint/30 bg-mint/10 px-2.5 py-1 text-[11px] font-medium text-mint">
                  <Check className="h-3 w-3" />
                  Delivered
                </span>
              </div>
              <div className="mt-3.5 h-1.5 rounded-full bg-fg/[0.08]">
                <div className="h-full w-2/5 rounded-full bg-gradient-to-r from-accent to-coral" />
              </div>
              <p className="mt-3 font-mono text-[11.5px] text-faint">Invoice released on delivery</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
