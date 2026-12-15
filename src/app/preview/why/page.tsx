import type { Metadata } from "next";
import { Logo } from "@/components/brand/Logo";
import { Reveal } from "@/components/Reveal";
import { BackgroundFX } from "@/components/BackgroundFX";
import { WhyV1 } from "@/components/sections/why-variants/V1";
import { WhyV2 } from "@/components/sections/why-variants/V2";
import { WhyV3 } from "@/components/sections/why-variants/V3";
import { WhyV4 } from "@/components/sections/why-variants/V4";
import { WhyV5 } from "@/components/sections/why-variants/V5";

export const metadata: Metadata = { title: "Why Us preview", robots: { index: false } };

// The owner picks one layout for the Why Us section; the same six benefits and copy in each.
const VARIANTS: [string, string, React.ReactNode][] = [
  ["Bento grid", "Mixed-size emerald glass tiles, No GGR as the large hero tile, gold hairlines, lift on hover.", <WhyV1 key="1" />],
  ["Scroll rail", "Tall cards with big outlined numbers on a snap rail: drag or scroll on desktop, swipe on phones.", <WhyV2 key="2" />],
  ["Original vs Third-party", "A two-column comparison: gold check for our originals, muted dash for a typical library, CTA below.", <WhyV3 key="3" />],
  ["Statement rows", "One full-width row per benefit, a huge serif title left, line and mark right, rising in on scroll.", <WhyV4 key="4" />],
  ["Orbit", "The monogram at the hub with the six benefits round it on gold spokes and a slow ring; a stacked list on phones.", <WhyV5 key="5" />],
];

export default function WhyPreview() {
  return (
    <main className="mx-auto max-w-[1380px] px-5 pb-24 md:px-8">
      <Reveal />
      <BackgroundFX />
      <header className="flex items-center justify-between gap-4 py-6"><Logo /><span className="text-right text-[11px] tracking-[.3em] text-muted uppercase">Why Us · pick one</span></header>
      {VARIANTS.map(([title, note, el], i) => (
        <div key={title} className="border-t border-line py-14">
          <p className="kicker">Variation {i + 1}</p>
          <h2 className="t-silver mt-3 font-display text-[34px] leading-none md:text-[44px]">{title}</h2>
          <p className="mt-3 max-w-[620px] text-muted">{note}</p>
          <div className="mt-8 overflow-hidden rounded-3xl bg-canvas shadow-e3 ring-1 ring-line">{el}</div>
        </div>
      ))}
    </main>
  );
}
