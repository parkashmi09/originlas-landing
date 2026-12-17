import Image from "@/components/Img";
import { PropBar } from "@/components/proposal/PropBar";
import { COVER, INVESTMENT, PILLARS, PROVIDE, ROADMAP, STATS, STEPS, SUMMARY } from "@/lib/proposal";

export const metadata = { title: "Proposal · Memo" };

const TOC = [["summary", "Summary"], ["scope", "Scope"], ["provide", "What we provide"], ["road", "Roadmap"], ["investment", "Investment"], ["next", "Next steps"]] as const;
const H = ({ id, n, t }: { id: string; n: string; t: string }) => (
  <h2 id={id} className="scroll-mt-[calc(var(--header-h)+24px)] font-display text-[34px] leading-tight text-text md:text-[44px]"><span className="mr-3 text-[18px] text-gold">{n}</span>{t}</h2>
);

/** Template 2, Memo: a long-form document with a contents rail (chips on phones), numbered sections and plain tables. */
export default function Memo() {
  return (
    <>
      <PropBar name="Memo" />
      <main className="mx-auto max-w-[1180px] px-5 pt-[calc(var(--header-h)+40px)] pb-24 md:px-8">
        <p className="kicker">{COVER.kicker}</p>
        <h1 className="t-silver mt-4 max-w-[900px] font-display text-[44px] leading-[1] md:text-[76px]">{COVER.title} <span className="t-gold italic">{COVER.gold}</span></h1>
        <div className="relative mt-10 aspect-[21/9] overflow-hidden rounded-[24px]"><Image placeholder="blur" src={COVER.web} alt="" fill priority sizes="(min-width: 1180px) 1180px, 100vw" className="object-cover" /></div>
        {/* phones: the contents as a row of chips */}
        <nav aria-label="Contents" className="no-scrollbar sticky top-[var(--header-h)] z-30 -mx-5 mt-8 flex gap-2 overflow-x-auto bg-canvas/95 px-5 py-3 lg:hidden">
          {TOC.map(([id, t]) => <a key={id} href={`#${id}`} className="shrink-0 rounded-full px-4 py-2 text-[12px] text-text/80 shadow-[inset_0_0_0_1px_var(--line-gold)]">{t}</a>)}
        </nav>
        <div className="mt-8 grid gap-12 lg:mt-14 lg:grid-cols-[220px_1fr]">
          <nav aria-label="Contents" className="sticky top-[calc(var(--header-h)+32px)] hidden self-start lg:block">
            <p className="kicker">Contents</p>
            <ol className="mt-4 flex flex-col gap-3 text-[14px] text-muted">{TOC.map(([id, t], i) => <li key={id}><a href={`#${id}`} className="hover:text-gold-hi"><span className="mr-2 text-gold">{String(i + 1).padStart(2, "0")}</span>{t}</a></li>)}</ol>
            <p className="mt-8 text-[11px] tracking-[.2em] text-muted uppercase">Project value</p>
            <p className="t-gold font-display text-[34px]">{COVER.value}</p>
          </nav>
          <article className="flex max-w-[760px] flex-col gap-16 text-[16px] leading-8 text-text/85">
            <section className="flex flex-col gap-5"><H id="summary" n="01" t="Summary" />
              {SUMMARY.map(([k, v]) => <p key={k}><strong className="font-display text-[20px] text-gold-hi">{k}. </strong>{v}</p>)}
              <blockquote className="border-l-2 border-gold pl-5 font-display text-[26px] leading-snug text-text italic">{COVER.line}</blockquote>
            </section>
            <section className="flex flex-col gap-8"><H id="scope" n="02" t="Scope" />
              {PILLARS.map((p) => (
                <div key={p.n} className="grid gap-5 sm:grid-cols-[200px_1fr]">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl"><Image placeholder="blur" src={p.art} alt="" fill sizes="200px" className="object-cover" /></div>
                  <div><h3 className="font-display text-[24px] text-text">{p.n} · {p.name}</h3><p className="mt-1 text-[15px] text-muted">{p.line}</p>
                    <ul className="mt-2 list-disc pl-5 text-[14px] leading-7">{p.points.map((x) => <li key={x}>{x}</li>)}</ul></div>
                </div>
              ))}
            </section>
            <section className="flex flex-col gap-5"><H id="provide" n="03" t="What we provide" />
              <dl className="flex flex-col">{PROVIDE.map(([k, v]) => <div key={k} className="grid grid-cols-[110px_1fr] gap-4 border-t border-text/10 py-3 text-[15px] leading-6"><dt className="font-display text-[18px] text-text">{k}</dt><dd className="text-muted">{v}</dd></div>)}</dl>
              <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">{STATS.map(([n, l]) => <li key={l} className="rounded-2xl bg-deep p-4"><span className="t-gold block font-display text-[28px] leading-none">{n}</span><span className="mt-1 block text-[11px] leading-4 text-muted uppercase">{l}</span></li>)}</ul>
            </section>
            <section className="flex flex-col gap-5"><H id="road" n="04" t="Roadmap" />
              <table className="w-full text-left text-[15px]"><tbody>{ROADMAP.map(([q, d]) => <tr key={q} className="border-t border-text/10"><td className="w-[110px] py-3 font-display text-[18px] text-gold">{q}</td><td className="py-3 leading-6">{d}</td></tr>)}</tbody></table>
            </section>
            <section className="flex flex-col gap-5"><H id="investment" n="05" t="Investment" />
              <div className="rounded-[24px] bg-deep p-6 md:p-8"><p className="t-gold font-display text-[56px] leading-none">{INVESTMENT.total}</p>
                <dl className="mt-5 flex flex-col">{INVESTMENT.rows.map(([k, v]) => <div key={k} className="flex justify-between gap-4 border-t border-text/10 py-3 text-[15px]"><dt>{k}</dt><dd className="text-muted">{v}</dd></div>)}</dl>
                <p className="mt-3 text-[13px] text-muted">{INVESTMENT.note}</p></div>
            </section>
            <section className="flex flex-col gap-5"><H id="next" n="06" t="Next steps" />
              <ol className="flex flex-col gap-2">{STEPS.map(([t, d], i) => <li key={t}><span className="mr-2 font-display text-gold">{i + 1}.</span><strong className="text-text">{t}</strong> — {d}</li>)}</ol>
              <a href="mailto:" className="pill pill-cream self-start">Accept and start</a>
            </section>
          </article>
        </div>
      </main>
    </>
  );
}
