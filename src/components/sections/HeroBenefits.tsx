import { Mark } from "@/components/sections/WhyOriginals";
import { Icon3D } from "@/components/sections/why-variants/Icon3D";
import { ADVANTAGES, HERO_BENEFITS } from "@/lib/advantage";
import { cn } from "@/lib/utils";

/**
 * The hero's benefit strip under the buttons (No GGR, RTP control, ...). Owner: the old glass chips read as more
 * buttons, so five non-button designs are on /preview/benefits; `v` picks one.
 */
const SUB = Object.fromEntries(ADVANTAGES.map((a) => [a.mark, a.label]));

export function HeroBenefits({ v = 1, className }: { v?: 1 | 2 | 3 | 4 | 5; className?: string }) {
  const B = HERO_BENEFITS;
  if (v === 1) // 1 · Hairline row: plain text, gold marks, thin dividers
    return (
      <ul aria-label="Why operators choose us" className={cn("mt-8 grid grid-cols-2 gap-y-3 text-[11px] sm:flex sm:flex-wrap sm:items-center sm:gap-y-2 font-medium tracking-[.16em] text-text/85 uppercase", className)}>
        {B.map((b, i) => (
          <li key={b.mark} className="flex items-center">
            {i > 0 && <span aria-hidden="true" className="mx-3.5 hidden h-3.5 w-px bg-gold/40 sm:block" />}
            <Mark k={b.mark} className="mr-2 size-3.5 text-gold" />{b.label}
          </li>
        ))}
      </ul>
    );
  if (v === 2) // 2 · Two-line checklist: name and what it means, no boxes
    return (
      <ul aria-label="Why operators choose us" className={cn("mt-8 grid max-w-[460px] grid-cols-2 gap-x-6 gap-y-4", className)}>
        {B.map((b) => (
          <li key={b.mark} className="flex gap-2.5">
            <Mark k={b.mark} className="mt-0.5 size-4 shrink-0 text-gold" />
            <span>
              <span className="block text-[13px] font-semibold text-text">{b.label}</span>
              <span className="block text-[11px] leading-4 text-muted">{SUB[b.mark]}</span>
            </span>
          </li>
        ))}
      </ul>
    );
  if (v === 3) // 3 · Spec strip: a gold rule on top, four columns, mark over label
    return (
      <ul aria-label="Why operators choose us" className={cn("mt-9 grid max-w-[520px] grid-cols-4 border-t border-gold/30 pt-4", className)}>
        {B.map((b, i) => (
          <li key={b.mark} className={cn("flex flex-col items-center gap-2 px-1 text-center", i > 0 && "border-l border-line")}>
            <Mark k={b.mark} className="size-5 text-gold" />
            <span className="text-[10px] leading-4 font-semibold tracking-[.14em] text-text/85 uppercase">{b.label}</span>
          </li>
        ))}
      </ul>
    );
  if (v === 4) // 4 · 3D icons: the Why Us icons small, label beside, no frame
    return (
      <ul aria-label="Why operators choose us" className={cn("mt-8 grid max-w-[460px] grid-cols-2 gap-x-4 gap-y-1", className)}>
        {B.map((b) => (
          <li key={b.mark} className="flex items-center gap-1.5">
            <Icon3D k={b.mark} className="-ml-1 size-11 shrink-0" />
            <span className="font-display text-[19px] leading-tight text-text">{b.label}</span>
          </li>
        ))}
      </ul>
    );
  // 5 · Ticker: one slow line of benefits with gold sparks between, fading at the edges
  const row = B.map((b) => (
    <span key={b.mark} className="flex shrink-0 items-center gap-4 pr-4">
      <span className="t-gold font-display text-[20px] italic">{b.label}</span>
      <span aria-hidden="true" className="text-[10px] text-gold/70">✦</span>
    </span>
  ));
  return (
    <div className={cn("mt-8 max-w-[520px] overflow-hidden border-y border-line py-3 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]", className)}>
      <p className="sr-only">{B.map((b) => b.label).join(", ")}</p>
      <div aria-hidden="true" className="flex w-max motion-safe:animate-[ticker_18s_linear_infinite]">{row}{row}</div>
    </div>
  );
}
