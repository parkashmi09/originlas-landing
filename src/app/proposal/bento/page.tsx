import Image from "@/components/Img";
import { PropBar } from "@/components/proposal/PropBar";
import { ART, COVER, INVESTMENT, PILLARS, ROADMAP, STATS, STEPS } from "@/lib/proposal";

export const metadata = { title: "Proposal · Bento" };

const tile = "relative overflow-hidden rounded-[24px] bg-deep shadow-e2";

/** Template 3, Bento: the whole proposal on one board of tiles; phones stack them in reading order. */
export default function Bento() {
  return (
    <>
      <PropBar name="Bento" />
      <main className="mx-auto grid max-w-[1380px] auto-rows-[minmax(180px,auto)] gap-4 px-4 pt-[calc(var(--header-h)+24px)] pb-16 md:grid-cols-4 md:px-8">
        <section className={`${tile} flex flex-col justify-end p-6 md:col-span-3 md:row-span-2 md:p-10`}>
          <Image placeholder="blur" src={COVER.web} alt="" fill priority sizes="(min-width: 768px) 75vw, 100vw" className="object-cover opacity-60" />
          <div className="absolute inset-0 bg-[linear-gradient(transparent_20%,rgb(1_8_5/.9))]" />
          <div className="relative"><p className="kicker">{COVER.kicker}</p>
            <h1 className="t-silver mt-3 font-display text-[40px] leading-[1] md:text-[72px]">{COVER.title} <span className="t-gold italic">{COVER.gold}</span></h1>
            <p className="mt-4 max-w-[560px] text-[15px] leading-7 text-text/85">{COVER.line}</p></div>
        </section>
        <section className={`${tile} grid place-items-center p-6 text-center shadow-[inset_0_0_0_1px_var(--line-gold)] md:row-span-2`}>
          <div><p className="text-[11px] tracking-[.22em] text-muted uppercase">Project value</p><p className="t-gold mt-2 font-display text-[64px] leading-none">{INVESTMENT.total}</p><p className="mt-3 text-[12px] leading-5 text-muted">{INVESTMENT.note}</p></div>
        </section>
        {PILLARS.map((p) => (
          <section key={p.n} className={`${tile} flex min-h-[260px] flex-col justify-end p-5`}>
            <Image placeholder="blur" src={p.art} alt="" fill sizes="(min-width: 768px) 25vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(transparent_30%,rgb(1_8_5/.95))]" />
            <div className="relative"><span className="text-[11px] tracking-[.2em] text-gold uppercase">{p.n}</span><h2 className="font-display text-[26px] leading-tight text-text">{p.name}</h2><p className="mt-1 text-[13px] leading-5 text-text/75">{p.line}</p></div>
          </section>
        ))}
        <section className={`${tile} grid grid-cols-2 gap-x-4 gap-y-7 p-6 md:col-span-2`}>
          {STATS.map(([n, l]) => <div key={l}><span className="t-gold block font-display text-[36px] leading-none">{n}</span><span className="mt-1 block text-[11px] tracking-[.16em] text-muted uppercase">{l}</span></div>)}
        </section>
        <section className={`${tile} p-6 md:col-span-2 md:row-span-2`}>
          <p className="kicker">Roadmap</p>
          <ol className="mt-4 flex flex-col">{ROADMAP.map(([q, d]) => <li key={q} className="grid grid-cols-[84px_1fr] gap-3 border-t border-text/10 py-2.5 text-[14px]"><span className="font-display text-[17px] text-gold">{q}</span><span className="text-text/80">{d}</span></li>)}</ol>
        </section>
        <section className={`${tile} md:col-span-2`}><Image placeholder="blur" src={ART.arvr} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" /><span className="absolute bottom-4 left-5 font-display text-[22px] text-text">AR and VR, on the same engine</span></section>
        <section className={`${tile} p-6 md:col-span-3`}>
          <p className="kicker">Next steps</p>
          <ol className="mt-4 grid gap-3 sm:grid-cols-4">{STEPS.map(([t, d], i) => <li key={t}><span className="text-[11px] tracking-[.2em] text-gold uppercase">Step {i + 1}</span><p className="font-display text-[22px]">{t}</p><p className="text-[13px] text-muted">{d}</p></li>)}</ol>
        </section>
        <a href="mailto:" className={`${tile} grid place-items-center p-6 text-center [background:var(--grad-pill)]`}><span className="font-display text-[28px] text-ink">Accept and start →</span></a>
      </main>
    </>
  );
}
