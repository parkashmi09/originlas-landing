import Image from "@/components/Img";
import { Waiting } from "@/components/Waiting";
import ram from "@assets/mythology/oryva-myth-ram-v1.webp";
import { cn } from "@/lib/utils";
import { Head, SECTION } from "./ui";

// Owner's deck, Mythology Cinematic Series pages.
const LOOP = [
  ["Pick a mythology", "India, Egypt, China or Japan"],
  ["Place a bet", "any stake within your limits"],
  ["Fight the boss", "result set by the certified RNG first"],
  ["Win", "the boss falls in a cinematic, win paid"],
  ["Lose", "stake lost, the hero stays at the same boss"],
] as const;
const BOSSES = [
  ["Shurpanakha", "Level 1 · Easy", "60%", "1.61×"],
  ["Khara and Dushana", "Level 2 · Medium", "21.6%", "4.50×"],
  ["The golden deer", "Level 3 · Hard", "7.6%", "12.70×"],
  ["Kumbhakarna", "Level 4 · Expert", "2.7%", "35.60×"],
  ["Ravana", "Level 5 · Legend", "0.97%", "100×"],
] as const;

/** How a mythology plays: the five-step loop as a timeline, then the Ramayana's five bosses as a ladder of chance and payout. */
export function MythLoop() {
  return (
    <section id="myth-loop" aria-label="How the mythology series plays" className={SECTION}>
      <Head kicker="Mythology cinematic series" title="Every legend has" gold="a final battle."
        lede="One hero. Five bosses. Four legends. The player picks a mythology and plays as its hero; before every fight they bet on the hero, and each boss is harder than the one before." />
      <div className="grid gap-10 lg:grid-cols-[.9fr_1.2fr] lg:gap-14">
        <div>
          <p className="kicker">The game loop</p>
          <ol className="relative mt-6 flex flex-col gap-5 before:absolute before:top-4 before:bottom-4 before:left-[19px] before:w-px before:bg-[linear-gradient(var(--gold),rgb(217_194_126/.15))]">
            {LOOP.map(([t, d], i) => (
              <li key={t} className="relative flex items-start gap-5">
                <span className={cn("relative z-10 grid size-10 shrink-0 place-items-center rounded-full font-display text-[15px] shadow-e2",
                  i === 3 ? "bg-accent text-canvas" : i === 4 ? "bg-deep text-muted shadow-[inset_0_0_0_1px_var(--line)]" : "bg-deep text-gold shadow-[inset_0_0_0_1px_var(--line-gold)]")}>{String(i + 1).padStart(2, "0")}</span>
                <span className="pt-1.5">
                  <span className={cn("block font-display text-[24px] leading-tight", i === 3 ? "text-accent" : "text-text")}>{t}</span>
                  <span className="mt-0.5 block text-[14px] text-muted">{d}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-8 rounded-2xl px-5 py-4 font-display text-[20px] text-gold-hi shadow-[inset_0_0_0_1px_var(--line-gold)]">A loss costs the stake, <span className="italic">never the progress.</span></p>
        </div>

        <div className="overflow-hidden rounded-[28px] bg-deep shadow-e3">
          <div className="relative isolate aspect-[16/7]">
            <Waiting label="Summoning the legend" />
            <Image placeholder="blur" src={ram} alt="Rama draws his bow" fill sizes="(min-width: 1024px) 760px, 100vw" className="object-cover object-[50%_30%]" />
            <div className="absolute inset-0 bg-[linear-gradient(transparent_20%,var(--deep))]" />
            <div className="absolute inset-x-0 bottom-0 px-6 pb-2 md:px-8">
              <p className="text-[11px] tracking-[.22em] text-gold uppercase">The Ramayana · five bosses, one epic</p>
              <p className="mt-1 font-display text-[26px] leading-tight text-text md:text-[32px]">From the forest exile <span className="t-gold italic">to the battle in Lanka.</span></p>
            </div>
          </div>
          <ol className="flex flex-col gap-2 p-4 md:p-6">
            {BOSSES.map(([b, l, c, p], i) => {
              const last = i === BOSSES.length - 1;
              return (
                <li key={b} className={cn("grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 rounded-2xl px-4 py-3.5",
                  last ? "bg-[linear-gradient(90deg,rgb(217_194_126/.14),transparent)] shadow-[inset_0_0_0_1px_var(--line-gold)]" : "bg-canvas/40")}>
                  <span>
                    <span className="font-display text-[20px] text-text"><span className="mr-2 text-[13px] text-gold">{String(i + 1).padStart(2, "0")}</span>{b}</span>
                    <span className="block text-[11px] tracking-[.14em] text-muted uppercase">{l}{last && " · final cinematic"}</span>
                  </span>
                  <span className="t-gold text-right font-display text-[28px] leading-none tnum">{p}</span>
                  {/* chance to win, as a bar */}
                  <span className="col-span-2 flex items-center gap-3">
                    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-text/10"><span className="block h-full rounded-full" style={{ width: c, background: "var(--grad-gold)" }} /></span>
                    <span className="w-[86px] text-right text-[12px] text-muted tnum">{c} chance</span>
                  </span>
                </li>
              );
            })}
          </ol>
          <p className="px-6 pb-6 text-[13px] text-muted md:px-8">Harder boss, bigger payout, same 97% return. Every boss falls in its own cinematic.</p>
        </div>
      </div>
    </section>
  );
}
