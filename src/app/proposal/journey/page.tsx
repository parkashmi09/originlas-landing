import Image from "@/components/Img";
import { PropBar } from "@/components/proposal/PropBar";
import { ART, COVER, INVESTMENT, PILLARS, ROADMAP, STATS, STEPS } from "@/lib/proposal";
import { cn } from "@/lib/utils";

export const metadata = { title: "Proposal · Journey" };

// each roadmap stop shows the art of what lands then
const STOP_ART = [PILLARS[0].art, ART.teenpatti, PILLARS[1].art, PILLARS[1].art, ART.mines, PILLARS[3].art, ART.arvr];

/** Template 5, Journey: from kickoff to 2028 along one gold line, each stop with its art; the investment closes it. */
export default function Journey() {
  return (
    <>
      <PropBar name="Journey" />
      <main className="mx-auto max-w-[1180px] px-5 pt-[calc(var(--header-h)+48px)] pb-24 md:px-8">
        <header className="text-center">
          <p className="kicker">{COVER.kicker}</p>
          <h1 className="t-silver mx-auto mt-4 max-w-[900px] font-display text-[44px] leading-[1] md:text-[80px]">{COVER.title} <span className="t-gold italic">{COVER.gold}</span></h1>
          <p className="mx-auto mt-5 max-w-[620px] text-[15px] leading-7 text-text/80">{COVER.line}</p>
          <ul className="mx-auto mt-10 grid max-w-[900px] grid-cols-2 gap-6 md:grid-cols-4">{STATS.map(([n, l]) => <li key={l}><span className="t-gold block font-display text-[36px] leading-none">{n}</span><span className="mt-1 block text-[11px] tracking-[.16em] text-muted uppercase">{l}</span></li>)}</ul>
        </header>
        <ol className="relative mt-20 flex flex-col gap-12 before:absolute before:top-0 before:bottom-0 before:left-[15px] before:w-px before:bg-[linear-gradient(var(--gold),rgb(217_194_126/.1))] md:before:left-1/2">
          {ROADMAP.map(([q, d], i) => (
            <li key={q} className={cn("relative grid gap-5 pl-12 md:grid-cols-2 md:gap-16 md:pl-0", i % 2 && "md:[&>div:first-of-type]:order-2")}>
              <span className="absolute top-2 left-[7px] size-[18px] rounded-full bg-canvas shadow-[inset_0_0_0_2px_var(--gold),0_0_16px_rgb(217_194_126/.5)] md:left-1/2 md:-translate-x-1/2" />
              <div className={cn("md:text-right", i % 2 && "md:text-left")}>
                <p className="t-gold font-display text-[34px] leading-none">{q}</p>
                <p className="mt-2 text-[16px] leading-7 text-text/85">{d}</p>
              </div>
              <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] shadow-e2"><Image placeholder="blur" src={STOP_ART[i]} alt="" fill sizes="(min-width: 768px) 520px, 100vw" className="object-cover" /></div>
            </li>
          ))}
        </ol>
        <section className="mt-24 grid gap-8 rounded-[28px] bg-deep p-6 shadow-e3 md:grid-cols-2 md:p-12">
          <div><p className="kicker">Investment</p><p className="t-gold mt-3 font-display text-[64px] leading-none md:text-[88px]">{INVESTMENT.total}</p><p className="mt-4 text-[13px] text-muted">{INVESTMENT.note}</p></div>
          <dl className="flex flex-col self-center">{INVESTMENT.rows.map(([k, v]) => <div key={k} className="flex justify-between gap-4 border-t border-text/10 py-3 text-[15px]"><dt>{k}</dt><dd className="text-muted">{v}</dd></div>)}</dl>
        </section>
        <section className="mt-16 text-center">
          <p className="kicker">Next steps</p>
          <ol className="mt-6 grid gap-3 sm:grid-cols-4">{STEPS.map(([t, d], i) => <li key={t} className="rounded-2xl p-5 shadow-[inset_0_0_0_1px_var(--line-gold)]"><span className="text-[11px] tracking-[.2em] text-gold uppercase">Step {i + 1}</span><p className="mt-1 font-display text-[24px]">{t}</p><p className="text-[13px] text-muted">{d}</p></li>)}</ol>
          <a href="mailto:" className="pill pill-cream mt-10">Accept and start</a>
        </section>
      </main>
    </>
  );
}
