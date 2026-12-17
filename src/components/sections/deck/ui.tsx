import { cn } from "@/lib/utils";

/** The section opening every deck section shares: kicker, silver title with a gold italic tail, one lede line. */
export function Head({ kicker, title, gold, lede, center }: { kicker: string; title: string; gold?: string; lede?: string; center?: boolean }) {
  return (
    <div className={cn("max-w-[760px]", center && "mx-auto text-center")}>
      <p className="kicker">{kicker}</p>
      <h2 className="t-silver mt-4 font-display text-[38px] leading-[1.02] md:text-[60px]">
        {title} {gold && <span className="t-gold italic">{gold}</span>}
      </h2>
      {lede && <p className={cn("mt-5 max-w-[620px] text-[15px] leading-7 text-text/80", center && "mx-auto")}>{lede}</p>}
    </div>
  );
}

/** A row of big figures, each with a small caps label under it. */
export function Stats({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <ul className="grid grid-cols-2 border-y border-text/10 lg:grid-cols-4">
      {items.map(([n, l], i) => (
        <li key={l} className={cn("flex flex-col items-center gap-2 px-3 py-6 text-center lg:py-8", i % 2 === 1 && "border-l border-text/10", i >= 2 && "border-t border-text/10 lg:border-t-0", i === 2 && "lg:border-l")}>
          <span className="t-gold font-display text-[34px] leading-none md:text-[48px]">{n}</span>
          <span className="text-[11px] tracking-[.18em] text-muted uppercase">{l}</span>
        </li>
      ))}
    </ul>
  );
}

/** Numbered points: 01, title, one sentence. */
export function Points({ items, cols = 3 }: { items: readonly (readonly [string, string])[]; cols?: 2 | 3 }) {
  return (
    <ol className={cn("grid gap-4", cols === 3 ? "md:grid-cols-3" : "md:grid-cols-2")}>
      {items.map(([t, d], i) => (
        <li key={t} className="rounded-[24px] bg-deep p-6 shadow-e2 md:p-7">
          <span className="font-display text-[15px] text-gold">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="mt-3 font-display text-[24px] leading-tight text-text">{t}</h3>
          <p className="mt-2 text-[14px] leading-6 text-muted">{d}</p>
        </li>
      ))}
    </ol>
  );
}

/** Today, next, future: three steps joined by a gold line. */
export function Leads({ title = "Where it leads", items }: { title?: string; items: readonly (readonly [string, string, string])[] }) {
  return (
    <div>
      <p className="kicker text-center">{title}</p>
      <ol className="mt-6 grid gap-4 md:grid-cols-3">
        {items.map(([when, t, d]) => (
          <li key={when} className="relative rounded-[24px] p-6 text-center shadow-[inset_0_0_0_1px_var(--line-gold)]">
            <span className="text-[11px] tracking-[.22em] text-gold uppercase">{when}</span>
            <h3 className="mt-2 font-display text-[24px] text-text">{t}</h3>
            <p className="mt-1 text-[14px] leading-6 text-muted">{d}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export const SECTION = "relative mx-auto flex max-w-[1380px] scroll-mt-[calc(var(--header-h)+16px)] flex-col gap-10 px-5 py-14 md:gap-14 md:px-8 md:py-20";
