import Image from "@/components/Img";
import { PropBar } from "@/components/proposal/PropBar";
import { COVER, INVESTMENT, PILLARS, ROADMAP, STATS, STEPS } from "@/lib/proposal";

export const metadata = { title: "Proposal · Cinematic" };

/** Template 1, Cinematic: a full-screen cover, then one full-bleed chapter per pillar, then the numbers. */
export default function Cinematic() {
  return (
    <>
      <PropBar name="Cinematic" />
      <main>
        <section className="relative grid min-h-[100svh] items-end overflow-hidden">
          <Image placeholder="blur" src={COVER.web} alt="" priority fill sizes="(min-width: 768px) 100vw, 1px" className="hidden object-cover md:block" />
          <Image placeholder="blur" src={COVER.phone} alt="" priority fill sizes="(max-width: 767px) 100vw, 1px" className="object-cover md:hidden" />
          <div className="absolute inset-0 bg-[linear-gradient(transparent_25%,rgb(1_8_5/.92)_75%)]" />
          <div className="relative mx-auto w-full max-w-[1380px] px-5 pb-16 md:px-8 md:pb-24">
            <p className="kicker">{COVER.kicker}</p>
            <h1 className="t-silver mt-4 max-w-[980px] font-display text-[48px] leading-[.98] md:text-[96px]">{COVER.title} <span className="t-gold italic">{COVER.gold}</span></h1>
            <p className="mt-6 max-w-[620px] text-[15px] leading-7 text-text/85">{COVER.line}</p>
            <p className="mt-8 inline-flex items-baseline gap-3 rounded-full px-6 py-3 shadow-[inset_0_0_0_1px_var(--line-gold)]"><span className="text-[11px] tracking-[.22em] text-muted uppercase">Project value</span><span className="t-gold font-display text-[28px]">{COVER.value}</span></p>
          </div>
        </section>

        {PILLARS.map((p, i) => (
          <section key={p.n} className="relative grid min-h-[88svh] items-end overflow-hidden">
            <Image placeholder="blur" src={p.art} alt="" fill sizes="100vw" className="object-cover" />
            <div className={i % 2 ? "absolute inset-0 bg-[linear-gradient(270deg,rgb(1_8_5/.95)_30%,transparent)]" : "absolute inset-0 bg-[linear-gradient(90deg,rgb(1_8_5/.95)_30%,transparent)]"} />
            <div className={`relative mx-auto flex w-full max-w-[1380px] px-5 pb-16 md:px-8 md:pb-24 ${i % 2 ? "md:justify-end" : ""}`}>
              <div className="max-w-[520px]">
                <p className="kicker">Chapter {p.n}</p>
                <h2 className="t-silver mt-3 font-display text-[44px] leading-none md:text-[72px]">{p.name}</h2>
                <p className="mt-4 text-[16px] leading-7 text-text/85">{p.line}</p>
                <ul className="mt-6 flex flex-col gap-2 text-[14px] text-muted">{p.points.map((x) => <li key={x}><span className="text-gold">—</span> {x}</li>)}</ul>
              </div>
            </div>
          </section>
        ))}

        <section className="mx-auto flex max-w-[1380px] flex-col gap-14 px-5 py-20 md:px-8 md:py-28">
          <ul className="grid grid-cols-2 gap-6 lg:grid-cols-4">{STATS.map(([n, l]) => <li key={l}><span className="t-gold block font-display text-[44px] leading-none md:text-[60px]">{n}</span><span className="mt-2 block text-[11px] tracking-[.18em] text-muted uppercase">{l}</span></li>)}</ul>
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <p className="kicker">The road</p>
              <ol className="mt-5 flex flex-col">{ROADMAP.map(([q, d]) => <li key={q} className="grid grid-cols-[96px_1fr] gap-4 border-t border-text/10 py-3"><span className="font-display text-[18px] text-gold">{q}</span><span className="text-[14px] text-text/80">{d}</span></li>)}</ol>
            </div>
            <div className="rounded-[28px] bg-deep p-6 shadow-e3 md:p-10">
              <p className="kicker">Investment</p>
              <p className="t-gold mt-3 font-display text-[64px] leading-none">{INVESTMENT.total}</p>
              <dl className="mt-6 flex flex-col">{INVESTMENT.rows.map(([k, v]) => <div key={k} className="flex justify-between gap-4 border-t border-text/10 py-3 text-[14px]"><dt className="text-text">{k}</dt><dd className="text-muted">{v}</dd></div>)}</dl>
              <p className="mt-4 text-[12px] text-muted">{INVESTMENT.note}</p>
            </div>
          </div>
          <div className="text-center">
            <p className="kicker">Next steps</p>
            <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{STEPS.map(([t, d], i) => <li key={t} className="rounded-2xl p-5 shadow-[inset_0_0_0_1px_var(--line-gold)]"><span className="text-[11px] tracking-[.2em] text-gold uppercase">Step {i + 1}</span><p className="mt-2 font-display text-[24px]">{t}</p><p className="text-[13px] text-muted">{d}</p></li>)}</ol>
            <a href="mailto:" className="pill pill-cream mt-10">Accept and start</a>
          </div>
        </section>
      </main>
    </>
  );
}
