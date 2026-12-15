import { ADVANTAGE, ADVANTAGES } from "@/lib/advantage";
import { Mark } from "../WhyOriginals";

// Statement rows: a huge serif title on the left, the line and mark on the right, gold rules between; rows rise in on scroll.
export function WhyV4() {
  return (
    <section aria-label="Why original games, statements" className="relative isolate overflow-hidden px-5 py-20 md:px-10">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
        <div>
          <p data-reveal="" className="kicker" style={{ "--i": 0 } as React.CSSProperties}>{ADVANTAGE.eyebrow}</p>
          <h2 data-reveal="" style={{ "--i": 1 } as React.CSSProperties} className="t-silver mt-4 font-display text-[40px] leading-[1.02] sm:text-[56px]">{ADVANTAGE.title} <span className="t-gold block italic">{ADVANTAGE.titleGold}</span></h2>
        </div>
        <p data-reveal="" style={{ "--i": 2 } as React.CSSProperties} className="text-[15px] leading-7 text-text/80">{ADVANTAGE.line}</p>
      </div>

      <ol className="mt-14 border-b border-line-gold">
        {ADVANTAGES.map((a, i) => (
          <li key={a.mark} data-reveal="" style={{ "--i": i } as React.CSSProperties} className="group grid gap-4 border-t border-line-gold py-8 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:items-center md:gap-10 md:py-10">
            <h3 className="font-display text-[44px] leading-[.95] text-text transition-colors duration-300 group-hover:text-gold-hi sm:text-[64px] lg:text-[88px]">
              <span className="mr-4 align-top text-[14px] text-gold/70 italic tnum">{String(i + 1).padStart(2, "0")}</span>{a.title}
            </h3>
            <div className="flex gap-5">
              <span className="grid size-12 shrink-0 place-items-center rounded-full ring-1 ring-line-gold"><Mark k={a.mark} className="size-6 text-gold" /></span>
              <div>
                <p className="text-[11px] font-medium tracking-[.24em] text-gold uppercase">{a.label}</p>
                <p className="mt-2 text-[14px] leading-6 text-muted">{a.line}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
