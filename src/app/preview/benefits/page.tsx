import type { Metadata } from "next";
import { BackgroundFX } from "@/components/BackgroundFX";
import { HeroBenefits } from "@/components/sections/HeroBenefits";

export const metadata: Metadata = { title: "Hero benefits preview", robots: { index: false } };

// Owner picks one of five benefit-strip designs; each is shown under the real hero buttons at phone and desktop width.
const V: [1 | 2 | 3 | 4 | 5, string, string][] = [
  [1, "Hairline row", "Plain text with gold marks and thin dividers: reads as facts, not buttons."],
  [2, "Two-line checklist", "Each benefit with a short line on what it means, in a 2×2 grid."],
  [3, "Spec strip", "A gold rule, four columns, mark over label: like a product spec bar."],
  [4, "3D icons", "The Why Us 3D icons, small, with the name in the display serif."],
  [5, "Ticker", "One slow moving line of benefits with gold sparks between."],
];

function Mock({ v, phone }: { v: 1 | 2 | 3 | 4 | 5; phone?: boolean }) {
  return (
    <div className={phone ? "w-[360px] shrink-0 rounded-[28px] bg-canvas/70 p-6 ring-1 ring-line" : "min-w-0 flex-1 rounded-[28px] bg-canvas/70 p-10 ring-1 ring-line"}>
      <p className="text-[15px] leading-7 text-text/80">Discover original games, extraordinary worlds and immersive virtual sports, built for forward-thinking operators.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <span className="pill pill-cream">Explore Our Games</span>
        <span className="pill pill-line">Book a Demo</span>
      </div>
      <HeroBenefits v={v} />
    </div>
  );
}

export default function BenefitsPreview() {
  return (
    <main className="mx-auto max-w-[1380px] px-5 pb-24 md:px-8">
      <BackgroundFX />
      <h1 className="pt-16 font-display text-[44px] text-text">Hero benefits · 5 designs</h1>
      <p className="mt-2 text-muted">The strip under the hero buttons. Phone (360) on the left, desktop on the right. Pick a number.</p>
      {V.map(([v, name, line]) => (
        <section key={v} className="mt-14">
          <p className="kicker">Variation {v}</p>
          <h2 className="mt-2 font-display text-[32px] text-text">{name}</h2>
          <p className="mt-1 text-[14px] text-muted">{line}</p>
          <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-start"><Mock v={v} phone /><Mock v={v} /></div>
        </section>
      ))}
    </main>
  );
}
