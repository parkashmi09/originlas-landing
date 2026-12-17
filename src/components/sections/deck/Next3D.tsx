import { Head, Leads, SECTION, Stats } from "./ui";
import { Waiting } from "@/components/Waiting";

// Owner's deck, 3D Games and AR/VR pages.
const STATS = [["1", "live 3D table game"], ["3", "grand halls"], ["8", "players per table"], ["5", "table levels"]] as const;
const NEXT = [
  ["Baccarat", "classic Player and Banker at a 3D table with a dealer"],
  ["Blackjack", "a dealer table with up to 7 seats"],
  ["Andar Bahar", "fast Indian favourite with short rounds"],
  ["Dragon Tiger", "fast Indian favourite with short rounds"],
  ["Poker", "more card tables from our halls"],
  ["Slots", "machines already placed in the Grand Imperial hall"],
  ["Last Chamber", "our 3D duel against six bosses"],
] as const;
const ARVR = [
  ["VR casino", "Put on a headset and walk the halls. Sit at a real table with real players."],
  ["AR table", "Place a live Teen Patti or roulette table in your own room."],
  ["Same back end", "Same games, wallet and results. Sites add it with no new integration."],
] as const;
const LEADS = [["Today", "Offline casino", "The halls, tables and dealers players already love."], ["Now", "Virtual world", "The same casino in 3D, in any browser, with real players together."], ["Next", "AR and VR", "Built toward headsets and mixed reality."]] as const;

/** Why we built 3D Games: what stands in the halls, what launches next, and the AR/VR module. */
export function Next3D({ roulette, arvr }: { roulette?: React.ReactNode; arvr?: React.ReactNode }) {
  return (
    <section id="next-3d" aria-label="Why we built 3D Games" className={SECTION}>
      <Head kicker="Why we built 3D Games" title="The real casino floor," gold="in a virtual world." center
        lede="Live 3D Teen Patti is open today: up to 8 players from your site at one table, a live dealer, 5 table levels and 30-second turns. Every new live game launches the same way." />
      <Stats items={STATS} />
      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div className="relative isolate aspect-[16/10] overflow-hidden rounded-[28px] bg-deep shadow-e3">
          <Waiting label="Opening the grand hall" />
          {roulette}
          <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(transparent,rgb(1_8_5/.94)_42%)] p-6 pt-20 md:p-8 md:pt-24">
            <p className="kicker">Already standing in our halls</p>
            <p className="mt-2 font-display text-[28px] leading-tight text-text md:text-[36px]">3D Roulette, <span className="t-gold italic">being made playable.</span></p>
            <p className="mt-1 text-[14px] text-text/75">A single-zero table with a full betting layout, in the Grand Imperial hall.</p>
          </div>
        </div>
        <div>
          <p className="kicker">Coming next in full 3D</p>
          <ol className="mt-4 flex flex-col">
            {NEXT.map(([g, d], i) => (
              <li key={g} className="flex items-baseline gap-4 border-t border-text/10 py-3 first:border-t-0">
                <span className="font-display text-[14px] text-gold">{String(i + 1).padStart(2, "0")}</span>
                <span className="w-[130px] shrink-0 font-display text-[20px] text-text">{g}</span>
                <span className="text-[13px] text-muted">{d}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div>
          <Head kicker="The AR and VR module" title="Built to step" gold="off the screen."
            lede="The same halls, tables and dealers. Our 3D engine is the foundation for headsets and mixed reality." />
          <ol className="mt-6 flex flex-col gap-3">
            {ARVR.map(([t, d], i) => (
              <li key={t} className="rounded-2xl bg-deep px-5 py-4 shadow-e2">
                <span className="font-display text-[20px] text-text"><span className="mr-2 text-[14px] text-gold">{String(i + 1).padStart(2, "0")}</span>{t}</span>
                <p className="mt-1 text-[14px] text-muted">{d}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-[12px] text-muted">In development. Hardware support and dates will be confirmed as it is built.</p>
        </div>
        <div className="relative isolate aspect-[16/10] overflow-hidden rounded-[28px] bg-deep shadow-e3"><Waiting label="Stepping into the world" />{arvr}</div>
      </div>
      <Leads items={LEADS} />
    </section>
  );
}
