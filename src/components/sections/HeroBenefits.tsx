import { Mark } from "@/components/sections/WhyOriginals";
import { HERO_BENEFITS } from "@/lib/advantage";

/**
 * The hero's benefit strip: a few glass chips (No GGR, RTP control, ...) under the buttons, each with a small gold mark.
 * A dark blurred fill keeps them legible over the portal photo; on phones the row wraps.
 */
export function HeroBenefits() {
  return (
    <ul aria-label="Why operators choose us" className="mt-8 flex flex-wrap gap-2">
      {HERO_BENEFITS.map((b) => (
        <li key={b.mark} className="inline-flex min-h-10 items-center gap-2 rounded-full bg-canvas/45 px-3.5 text-[11px] font-medium tracking-[.14em] whitespace-nowrap text-text/90 uppercase ring-1 ring-line-gold backdrop-blur-sm">
          <Mark k={b.mark} className="size-4 shrink-0 text-gold" />
          {b.label}
        </li>
      ))}
    </ul>
  );
}
