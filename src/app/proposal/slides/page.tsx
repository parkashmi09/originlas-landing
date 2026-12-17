import Image from "@/components/Img";
import { PropBar } from "@/components/proposal/PropBar";
import { COVER, INVESTMENT, PILLARS, ROADMAP, STATS, STEPS, SUMMARY } from "@/lib/proposal";

export const metadata = { title: "Proposal · Slides" };

const slide = "relative flex min-h-[100svh] w-full shrink-0 snap-start flex-col justify-center overflow-hidden px-6 pt-[var(--header-h)] md:h-[100svh] md:w-screen md:px-16";
const Num = ({ n }: { n: number }) => <span className="absolute right-6 bottom-6 text-[12px] tracking-[.2em] text-muted md:right-16">{String(n).padStart(2, "0")} / 09</span>;

/** Template 4, Slides: a pitch deck; desktop swipes sideways slide by slide, phones snap down one slide per screen. */
export default function Slides() {
  return (
    <>
      <PropBar name="Slides" />
      <main className="flex h-[100svh] snap-y snap-mandatory flex-col overflow-y-auto md:snap-x md:flex-row md:overflow-x-auto md:overflow-y-hidden">
        <section className={slide}>
          <Image placeholder="blur" src={COVER.web} alt="" fill priority sizes="100vw" className="object-cover opacity-50" />
          <div className="relative max-w-[980px]"><p className="kicker">{COVER.kicker}</p><h1 className="t-silver mt-4 font-display text-[48px] leading-[.98] md:text-[92px]">{COVER.title} <span className="t-gold italic">{COVER.gold}</span></h1><p className="mt-6 text-[13px] tracking-[.2em] text-gold uppercase">Swipe →</p></div><Num n={1} />
        </section>
        <section className={slide}>
          <p className="kicker">In one page</p>
          <ul className="mt-6 grid max-w-[1100px] gap-6 md:grid-cols-3">{SUMMARY.map(([k, v]) => <li key={k}><p className="t-gold font-display text-[40px]">{k}</p><p className="mt-2 text-[16px] leading-7 text-text/85">{v}</p></li>)}</ul><Num n={2} />
        </section>
        {PILLARS.map((p, i) => (
          <section key={p.n} className={`${slide} md:flex-row md:items-center md:gap-16`}>
            <div className="relative mb-6 aspect-[4/3] w-full overflow-hidden rounded-[24px] md:mb-0 md:w-1/2"><Image placeholder="blur" src={p.art} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" /></div>
            <div className="md:w-1/2"><p className="kicker">Pillar {p.n}</p><h2 className="t-silver mt-3 font-display text-[40px] leading-none md:text-[64px]">{p.name}</h2><p className="mt-4 text-[16px] leading-7 text-text/85">{p.line}</p>
              <ul className="mt-5 flex flex-col gap-2 text-[14px] text-muted">{p.points.map((x) => <li key={x}><span className="text-gold">—</span> {x}</li>)}</ul></div><Num n={3 + i} />
          </section>
        ))}
        <section className={slide}>
          <p className="kicker">The road</p>
          <ol className="mt-6 grid max-w-[1200px] gap-3 sm:grid-cols-2 lg:grid-cols-4">{ROADMAP.map(([q, d]) => <li key={q} className="rounded-2xl bg-deep p-4"><span className="t-gold font-display text-[22px]">{q}</span><p className="mt-1 text-[13px] leading-5 text-muted">{d}</p></li>)}</ol>
          <ul className="mt-8 flex flex-wrap gap-8">{STATS.map(([n, l]) => <li key={l}><span className="t-gold font-display text-[34px]">{n}</span> <span className="text-[11px] tracking-[.16em] text-muted uppercase">{l}</span></li>)}</ul><Num n={7} />
        </section>
        <section className={slide}>
          <p className="kicker">Investment</p><p className="t-gold mt-3 font-display text-[72px] leading-none md:text-[120px]">{INVESTMENT.total}</p>
          <dl className="mt-6 grid max-w-[900px] gap-x-10 sm:grid-cols-2">{INVESTMENT.rows.map(([k, v]) => <div key={k} className="flex justify-between gap-4 border-t border-text/10 py-3 text-[15px]"><dt>{k}</dt><dd className="text-muted">{v}</dd></div>)}</dl>
          <p className="mt-3 max-w-[640px] text-[13px] text-muted">{INVESTMENT.note}</p><Num n={8} />
        </section>
        <section className={slide}>
          <p className="kicker">Next steps</p>
          <ol className="mt-6 grid max-w-[1100px] gap-4 sm:grid-cols-4">{STEPS.map(([t, d], i) => <li key={t}><span className="text-[11px] tracking-[.2em] text-gold uppercase">Step {i + 1}</span><p className="font-display text-[30px]">{t}</p><p className="text-[14px] text-muted">{d}</p></li>)}</ol>
          <a href="mailto:" className="pill pill-cream mt-10 self-start">Accept and start</a><Num n={9} />
        </section>
      </main>
    </>
  );
}
