import { ADVANTAGE, ADVANTAGES } from "@/lib/advantage";
import { Mark } from "../WhyOriginals";

// Comparison: each benefit as a row, our originals (gold check) against a typical third-party library (muted dash).
export function WhyV3() {
  return (
    <section aria-label="Why original games, comparison" className="relative isolate overflow-hidden px-3 py-20 sm:px-5 md:px-10">
      <div className="mx-auto max-w-[720px] text-center">
        <p className="kicker">{ADVANTAGE.eyebrow}</p>
        <h2 className="t-silver mt-4 font-display text-[40px] leading-[1.02] sm:text-[56px]">{ADVANTAGE.title} <span className="t-gold block italic">{ADVANTAGE.titleGold}</span></h2>
        <p className="mt-5 text-[15px] leading-7 text-text/80">{ADVANTAGE.line}</p>
      </div>

      <div className="mx-auto mt-12 max-w-[960px] overflow-hidden rounded-3xl bg-deep shadow-e3 ring-1 ring-line-gold">
        <table className="w-full table-fixed border-collapse text-left">
          <thead>
            <tr className="border-b border-line-gold">
              <th scope="col" className="p-4 text-[11px] font-medium tracking-[.24em] text-muted uppercase sm:p-6"><span className="sr-only">Benefit</span></th>
              <th scope="col" className="w-[68px] bg-surface/60 px-1 py-4 text-center text-[11px] font-semibold tracking-[.06em] sm:tracking-[.2em] text-gold uppercase sm:w-[160px] sm:p-6">Original</th>
              <th scope="col" className="w-[68px] px-1 py-4 text-center text-[11px] font-medium leading-4 tracking-[.06em] sm:tracking-[.2em] text-muted uppercase sm:w-[160px] sm:p-6">Third-party</th>
            </tr>
          </thead>
          <tbody>
            {ADVANTAGES.map((a) => (
              <tr key={a.mark} className="border-b border-line last:border-b-0">
                <th scope="row" className="p-3 align-top font-normal sm:p-6">
                  <div className="flex gap-4">
                    <Mark k={a.mark} className="mt-1 hidden size-6 shrink-0 text-gold sm:block" />
                    <div>
                      <p className="font-display text-[22px] leading-tight text-text sm:text-[26px]">{a.title}</p>
                      <p className="mt-1 text-[13px] leading-5 text-muted">{a.line}</p>
                    </div>
                  </div>
                </th>
                <td className="bg-surface/60 p-4 text-center align-middle">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="Yes" className="mx-auto size-6 text-gold"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
                </td>
                <td className="p-4 text-center align-middle">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" role="img" aria-label="Not standard" className="mx-auto size-6 text-muted/50"><path d="M7 12h10" /></svg>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <a href="#contact" className="pill pill-cream">Book a Demo</a>
        <a href="#games" className="pill pill-line">Explore Our Games</a>
      </div>
    </section>
  );
}
