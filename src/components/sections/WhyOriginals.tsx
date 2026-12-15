import "./why.css";
import { useId } from "react";
import { ADVANTAGE, ADVANTAGES, type MarkKey } from "@/lib/advantage";
import { cn } from "@/lib/utils";

/**
 * Section 02, Why Original Games (master prompt, section 9): editorial, not a card grid. The headline and an RTP dial
 * sit on the left, the operator benefits run down the right as a numbered list on thin gold rules. When a block comes
 * into view (Reveal sets data-in) the dial's arc sweeps round and each rule extends; a glint then travels the rules.
 * The dial reads "XX%" with a Sample tag: the arc is decoration, never a value. Phones stack the two columns.
 */
export function WhyOriginals() {
  return (
    <section id="advantage" aria-label="Why original games" className="relative isolate overflow-hidden border-t border-line">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(55%_45%_at_18%_45%,rgb(8_127_91/.14),transparent_70%),radial-gradient(40%_35%_at_85%_10%,rgb(217_194_126/.05),transparent_70%)]" />

      <div className="mx-auto grid max-w-[1380px] gap-14 px-5 py-24 md:px-8 md:py-32 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div>
          <p data-reveal="" className="kicker" style={{ "--i": 0 } as React.CSSProperties}>{ADVANTAGE.eyebrow}</p>
          <h2 data-reveal="" style={{ "--i": 1 } as React.CSSProperties} className="t-silver mt-4 font-display text-[40px] leading-[1.02] sm:text-[52px] lg:text-[64px]">
            {ADVANTAGE.title} <span className="t-gold block italic">{ADVANTAGE.titleGold}</span>
          </h2>
          <p data-reveal="" style={{ "--i": 2 } as React.CSSProperties} className="mt-6 max-w-[440px] text-[15px] leading-7 text-text/80">{ADVANTAGE.line}</p>
          <div data-reveal="" style={{ "--i": 3 } as React.CSSProperties} className="group mt-12 lg:mt-16">
            <RtpDial />
          </div>
        </div>

        <ol className="self-center border-b border-line-gold">
          {ADVANTAGES.map((a, i) => (
            <li key={a.mark} data-reveal="" style={{ "--i": i } as React.CSSProperties} className="group relative grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 py-7 sm:grid-cols-[56px_auto_minmax(0,1fr)] sm:gap-x-6 md:py-8">
              {/* the gold rule: extends on reveal, then a glint runs along it */}
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left overflow-hidden bg-line-gold motion-safe:group-data-[in]:animate-[rule-grow_1.1s_cubic-bezier(.16,1,.3,1)_.2s_both]">
                <span className="absolute inset-y-0 left-0 w-1/4 bg-[linear-gradient(90deg,transparent,var(--gold-hi),transparent)] motion-safe:animate-[rule-glint_7s_ease-in-out_infinite_both] motion-reduce:hidden" style={{ animationDelay: `${1.5 + i * .6}s` }} />
              </span>
              <span className="tnum hidden pt-1 font-display text-[28px] leading-none text-gold/70 italic sm:block">{String(i + 1).padStart(2, "0")}</span>
              <span className="grid size-12 place-items-center rounded-full ring-1 ring-line-gold"><Mark k={a.mark} className="size-6 text-gold" /></span>
              <div>
                <h3 className="font-display text-[26px] leading-tight text-text sm:text-[30px]">{a.title}</h3>
                <p className="mt-1 text-[11px] font-medium tracking-[.24em] text-gold uppercase">{a.label}</p>
                <p className="mt-3 max-w-[520px] text-[14px] leading-6 text-muted">{a.line}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** The RTP dial: a ticked ring turning slowly, a gold arc that sweeps in, and "XX%" with its Sample tag in the middle. */
function RtpDial() {
  const g = useId();
  return (
    <div className="relative mx-auto aspect-square w-[min(100%,320px)] lg:mx-0">
      <svg viewBox="0 0 200 200" aria-hidden="true" className="absolute inset-0 size-full overflow-visible">
        <defs>
          <linearGradient id={`${g}a`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" style={{ stopColor: "var(--gold-hi)" }} />
            <stop offset="1" style={{ stopColor: "var(--gold)", stopOpacity: .55 }} />
          </linearGradient>
        </defs>
        <g className="origin-center motion-safe:animate-[spin_120s_linear_infinite]">
          {Array.from({ length: 60 }, (_, t) => (
            <line key={t} x1="100" y1="2" x2="100" y2={t % 5 ? 6 : 10} transform={`rotate(${t * 6} 100 100)`} className={cn("stroke-gold", t % 5 ? "opacity-25" : "opacity-60")} strokeWidth=".6" />
          ))}
        </g>
        <circle cx="100" cy="100" r="86" fill="none" className="stroke-line-gold opacity-40" strokeWidth="1" />
        <circle cx="100" cy="100" r="86" fill="none" stroke={`url(#${g}a)`} strokeWidth="3" strokeLinecap="round" pathLength="100" strokeDasharray="100" strokeDashoffset="25" transform="rotate(-90 100 100)"
          className="motion-safe:group-data-[in]:animate-[dial-sweep_2s_cubic-bezier(.16,1,.3,1)_.5s_both]" />
        <circle cx="14" cy="100" r="4" className="fill-gold-hi motion-safe:group-data-[in]:animate-[dial-tip_.6s_ease-out_2.1s_both]" />
        <circle cx="100" cy="100" r="64" fill="none" className="stroke-line" strokeWidth="1" />
      </svg>
      <div className="absolute inset-0 grid place-content-center justify-items-center text-center">
        <p className="text-[11px] font-medium tracking-[.32em] text-muted uppercase">RTP</p>
        <p className="t-gold tnum mt-1 font-display text-[64px] leading-none sm:text-[76px]">XX%</p>
        <p className="mt-3 rounded-full px-3 py-1 text-[11px] font-medium tracking-[.2em] text-gold uppercase ring-1 ring-line-gold">Sample</p>
      </div>
    </div>
  );
}

/** The benefit marks: 24px, thin gold strokes in currentColor (also used by HeroBenefits). */
export function Mark({ k, className }: { k: MarkKey; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      {k === "ggr" && <><circle cx="12" cy="12" r="8" /><path d="M6.5 17.5 17.5 6.5M9 9.5h.01M15 14.5h.01" /></>}
      {k === "rtp" && <><path d="M4.5 16.5a8 8 0 1 1 15 0" /><path d="m12 14 4-5" /><circle cx="12" cy="14" r="1.2" /></>}
      {k === "api" && <path d="M13 3 6 13h5l-1 8 7-10h-5l1-8Z" />}
      {k === "fair" && <><path d="M12 3 19 6v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3Z" /><path d="m9 12 2 2 4-4" /></>}
      {k === "brand" && <><path d="M7 4h10l4 5-9 11L3 9l4-5Z" /><path d="M3 9h18M12 20 9 9l3-5 3 5-3 11" /></>}
      {k === "mobile" && <><rect x="7" y="3" width="10" height="18" rx="2" /><path d="M11 18h2" /></>}
    </svg>
  );
}
