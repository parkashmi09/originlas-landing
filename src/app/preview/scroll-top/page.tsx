import type { Metadata } from "next";
import { Logo } from "@/components/brand/Logo";

export const metadata: Metadata = { title: "Scroll-to-top preview", robots: { index: false } };

const Up = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className ?? "size-5"} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 19V5M5 12l7-7 7 7" />
  </svg>
);

/**
 * Pick one scroll-to-top button for the landing page. Static samples at the size they appear bottom-right.
 * Each glides smoothly to the top once wired in (uses the page's Lenis). Owner approves, then it ships.
 */
const VARIANTS: [string, string, React.ReactNode][] = [
  [
    "V1 · Gold ring",
    "Outline ring with a gold arrow — quiet, matches the logo.",
    <button key="v1" type="button" aria-label="Scroll to top" className="inline-flex size-12 items-center justify-center rounded-full bg-deep text-gold shadow-e3 shadow-[inset_0_0_0_1px_rgb(217_194_126/.4)] transition-transform hover:-translate-y-0.5">
      <Up />
    </button>,
  ],
  [
    "V2 · Filled gold",
    "Solid champagne-gold, dark arrow — the loudest, most clickable.",
    <button key="v2" type="button" aria-label="Scroll to top" style={{ backgroundImage: "var(--grad-gold)" }} className="inline-flex size-12 items-center justify-center rounded-full text-ink shadow-e3 transition-transform hover:-translate-y-0.5">
      <Up />
    </button>,
  ],
  [
    "V3 · Emerald glass",
    "Frosted emerald surface, gold arrow — sits inside the brand world.",
    <button key="v3" type="button" aria-label="Scroll to top" className="inline-flex size-12 items-center justify-center rounded-full bg-surface/70 text-gold shadow-e3 shadow-[inset_0_0_0_1px_rgb(255_255_255/.12)] backdrop-blur transition-transform hover:-translate-y-0.5">
      <Up />
    </button>,
  ],
  [
    "V4 · Pill with label",
    "Rounded pill, arrow + TOP — clearest for first-time visitors.",
    <button key="v4" type="button" aria-label="Scroll to top" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-deep px-4 text-gold shadow-e3 shadow-[inset_0_0_0_1px_rgb(217_194_126/.4)] transition-transform hover:-translate-y-0.5">
      <Up className="size-4" />
      <span className="text-[12px] font-semibold tracking-[.2em] uppercase">Top</span>
    </button>,
  ],
  [
    "V5 · Minimal hairline",
    "Thin hairline circle, subtle gold arrow — the most restrained.",
    <button key="v5" type="button" aria-label="Scroll to top" className="inline-flex size-11 items-center justify-center rounded-full text-gold/90 shadow-[inset_0_0_0_1px_rgb(239_230_207/.25)] transition-all hover:text-gold hover:shadow-[inset_0_0_0_1px_rgb(217_194_126/.6)]">
      <Up />
    </button>,
  ],
];

export default function ScrollTopPreview() {
  return (
    <main className="mx-auto max-w-[1280px] px-5 pb-24 md:px-8">
      <header className="flex items-center justify-between py-6">
        <Logo />
        <span className="text-[11px] tracking-[.3em] text-muted uppercase">Scroll-to-top · pick one</span>
      </header>

      <section className="border-t border-line py-14">
        <p className="kicker">Scroll to top</p>
        <h2 className="t-silver mt-3 font-display text-[34px] leading-none md:text-[44px]">Back-to-top button</h2>
        <p className="mt-3 max-w-[620px] text-muted">
          Five takes on the floating button. It fades in after the first screen, sits bottom-right, and glides smoothly
          to the top on click. Tell me the number — I&apos;ll wire that one into the landing page.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {VARIANTS.map(([name, note, el]) => (
            <div key={name} className="flex flex-col items-center gap-6 rounded-3xl bg-deep p-8 text-center shadow-e2">
              <div className="grid min-h-[72px] place-items-center">{el}</div>
              <div>
                <p className="font-display text-[22px]">{name}</p>
                <p className="mt-1 text-[13px] text-muted">{note}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
