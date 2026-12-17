import { Head, Points, SECTION, Stats } from "./ui";

// Figures from the owner's deck (Original Games, next-gen, page 2).
const STATS = [["30–50%+", "of revenue at top crypto casinos"], ["90–110%", "RTP you set, per game"], ["45+", "original games"], ["1,000,000×", "top win in Limbo"]] as const;
const POINTS = [
  ["The biggest profit engine", "Rounds take seconds, so players place far more bets per session than on slots or tables. Volume turns a small edge into steady revenue."],
  ["You control the margin", "Set RTP per game. At 99% you keep 1% of every stake; at 97% you keep 3%. Raise it above 100% for a promotion, then bring it back."],
  ["No studio cut, nothing to build", "Originals carry no third-party revenue share. We run the games, fairness and reporting; you go live in a day."],
] as const;
const RTP = [["99%", "1%", "10,000"], ["97%", "3%", "30,000"], ["96%", "4%", "40,000"], ["90%", "10%", "100,000"]] as const;
const ALSO = "Crash · Dice · Chicken Road · Stairs · Cigarette Road · HiLo · CoinFlip · Balloon · Cappadocia · Wheel · Spheres · Color Predictor · Slots · Diamonds · Scarab Twist · Baccarat · Roulette · Red Dog · Penalty Shootout · Flip · Shells · Rock Paper Scissors · Color Finder · Arrow Hit";

/** Why we built Originals: the revenue case, the margin table and every title already live. */
export function Revenue() {
  return (
    <section id="revenue" aria-label="Why we built Originals" className={SECTION}>
      <Head kicker="Why we built Originals" title="The profit engine," gold="run as your own." center
        lede="Originals drive the biggest crypto casinos: fast rounds, simple rules and a known edge on every stake. We built ours so any site can run that engine." />
      <Stats items={STATS} />
      <Points items={POINTS} />
      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div className="overflow-hidden rounded-[28px] bg-deep shadow-e3">
          <p className="px-6 pt-6 text-[11px] tracking-[.22em] text-gold uppercase md:px-8">Your revenue at each RTP setting</p>
          <table className="mt-4 w-full text-left text-[15px]">
            <thead className="text-[11px] tracking-[.16em] text-muted uppercase">
              <tr><th className="px-6 py-3 font-medium md:px-8">RTP setting</th><th className="px-3 py-3 font-medium">House edge</th><th className="px-6 py-3 text-right font-medium md:px-8">Per 1,000,000 staked</th></tr>
            </thead>
            <tbody className="tnum">
              {RTP.map(([r, e, v]) => (
                <tr key={r} className="border-t border-text/10">
                  <td className="px-6 py-4 font-display text-[22px] text-text md:px-8">{r}</td>
                  <td className="px-3 py-4 text-muted">{e}</td>
                  <td className="px-6 py-4 text-right text-gold-hi md:px-8">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="px-6 pt-2 pb-6 text-[12px] text-muted md:px-8">Arithmetic over large volume, not a forecast.</p>
        </div>
        <div>
          <p className="kicker">Also live</p>
          <p className="mt-4 text-[15px] leading-8 text-text/80">{ALSO}</p>
        </div>
      </div>
    </section>
  );
}
