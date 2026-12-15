"use client";
import { useEffect, useState } from "react";
import { Icon3D } from "./Icon3D";
import { Mark as Monogram } from "@/components/brand/Logo";
import { ADVANTAGE, ADVANTAGES } from "@/lib/advantage";
import { site } from "@/lib/site";

// Orbit: the monogram at the hub, six benefits round it on gold spokes (lg and up); phones get a stacked list.
const R = 40; // radius in % of the orbit box
const POS = ADVANTAGES.map((_, i) => {
  const t = ((i * 60 - 90) * Math.PI) / 180;
  return { x: +(50 + R * Math.cos(t)).toFixed(2), y: +(50 + R * Math.sin(t)).toFixed(2) };
});

export function WhyV5() {
  // owner: the six turn anticlockwise round the hub, one slot at a time, all together; paused on hover
  const [step, setStep] = useState(0);
  const [hold, setHold] = useState(false);
  useEffect(() => {
    if (hold || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setStep((n) => n + 1), 3200);
    return () => clearInterval(id);
  }, [hold]);
  const ease = "transform 1.1s cubic-bezier(.65,0,.35,1)";
  return (
    <section aria-label="Why original games, orbit" className="relative isolate overflow-hidden px-5 pt-6 pb-14 md:px-10 md:py-20">
      <div className="mx-auto max-w-[680px] text-center">
        <p className="kicker">{ADVANTAGE.eyebrow}</p>
        <h2 className="t-silver mt-4 font-display text-[40px] leading-[1.02] sm:text-[56px]">{ADVANTAGE.title} <span className="t-gold block italic">{ADVANTAGE.titleGold}</span></h2>
        <p className="mt-5 text-[15px] leading-7 text-text/80">{ADVANTAGE.line}</p>
      </div>

      {/* desktop orbit */}
      <div className="relative mx-auto mt-12 hidden aspect-square max-w-[860px] lg:block">
        <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 size-full text-gold" style={{ transform: `rotate(${-step * 60}deg)`, transition: ease }}>
          {POS.map((p, i) => <line key={i} x1="50" y1="50" x2={p.x} y2={p.y} stroke="currentColor" strokeOpacity=".35" strokeWidth=".12" />)}
          <circle cx="50" cy="50" r={R} fill="none" stroke="currentColor" strokeOpacity=".18" strokeWidth=".12" />
        </svg>
        {/* the slow ring: dashed, turning round the hub */}
        <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-[30%] text-gold motion-safe:animate-[spin_60s_linear_infinite]">
          <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeOpacity=".5" strokeWidth=".6" strokeDasharray="1 4" />
          <circle cx="50" cy="2" r="1.6" fill="currentColor" />
        </svg>
        <div className="absolute top-1/2 left-1/2 grid size-[26%] -translate-1/2 place-items-center rounded-full bg-[radial-gradient(circle,rgb(8_127_91/.3),transparent_70%)] bg-deep shadow-e3 ring-1 ring-line-gold">
          <div className="text-center">
            <Monogram kind="twin" className="mx-auto size-20" />
            <p className="mt-2 text-[12px] font-semibold tracking-[.38em] text-text">{site.name}</p>
          </div>
        </div>
        <ul onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
          {ADVANTAGES.map((a, i) => {
            const deg = (i - step) * 60; // each card rides an arm round the hub; the card turns back so it stays upright
            return (
              <li key={a.mark} className="pointer-events-none absolute inset-0" style={{ transform: `rotate(${deg}deg)`, transition: ease }}>
                <div className="pointer-events-auto absolute flex h-[236px] w-[220px] flex-col items-center justify-center rounded-2xl bg-surface/80 p-4 text-center shadow-e2 ring-1 ring-line-gold backdrop-blur" style={{ left: "50%", top: `${50 - R}%`, transform: `translate(-50%,-50%) rotate(${-deg}deg)`, transition: ease }}>
                  <Icon3D k={a.mark} className="size-16" />
                  <h3 className="mt-2 font-display text-[24px] leading-tight text-text">{a.title}</h3>
                  <p className="mt-1 text-[12px] leading-5 text-muted">{a.line}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {/* phones and tablets: a small orbit of the six icons turning with the desktop one; the one at the top is told below */}
      <div className="mt-10 lg:hidden">
        <div className="relative mx-auto aspect-square w-full max-w-[340px]">
          <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 size-full text-gold" style={{ transform: `rotate(${-step * 60}deg)`, transition: ease }}>
            {POS.map((p, i) => <line key={i} x1="50" y1="50" x2={p.x} y2={p.y} stroke="currentColor" strokeOpacity=".35" strokeWidth=".3" />)}
            <circle cx="50" cy="50" r={R} fill="none" stroke="currentColor" strokeOpacity=".2" strokeWidth=".3" />
          </svg>
          <div className="absolute top-1/2 left-1/2 grid size-[30%] -translate-1/2 place-items-center rounded-full bg-deep shadow-e3 ring-1 ring-line-gold"><Monogram kind="twin" className="size-12" /></div>
          {ADVANTAGES.map((a, i) => {
            const deg = (i - step) * 60;
            const top = (((i - step) % 6) + 6) % 6 === 0;
            return (
              <div key={a.mark} aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ transform: `rotate(${deg}deg)`, transition: ease }}>
                <div className={`absolute grid size-[22%] place-items-center rounded-full bg-surface/90 shadow-e2 ring-1 transition-[box-shadow,scale] duration-700 ${top ? "scale-115 ring-gold shadow-[0_0_28px_rgb(243_230_176/.35)]" : "ring-line-gold"}`}
                  style={{ left: "50%", top: `${50 - R}%`, transform: `translate(-50%,-50%) rotate(${-deg}deg)`, transition: ease }}>
                  <Icon3D k={a.mark} className="size-[78%]" />
                </div>
              </div>
            );
          })}
        </div>
        {(() => {
          const a = ADVANTAGES[(((step % 6) + 6) % 6)];
          return (
            <div key={step} aria-live="polite" className="mx-auto mt-6 min-h-[150px] max-w-[420px] rounded-2xl bg-surface/60 p-5 text-center ring-1 ring-line-gold motion-safe:animate-[fade-down_.5s_ease-out_both]">
              <h3 className="font-display text-[26px] leading-tight text-text">{a.title}</h3>
              <p className="mt-2 text-[14px] leading-6 text-muted">{a.line}</p>
            </div>
          );
        })()}
      </div>
    </section>
  );
}
