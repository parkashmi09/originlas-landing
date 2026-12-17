import { Head, Leads, Points, SECTION, Stats } from "./ui";

// Owner's deck, Virtual Sports pages.
const STATS = [["Every ball", "is a market"], ["Any team", "can win"], ["4", "match formats"], ["24/7", "always a match on"]] as const;
const POINTS = [
  ["Built on the cricket craze", "India, Pakistan, Australia, England and every cricket nation: the biggest, most loyal fan base in sport is the hook that brings players in."],
  ["Not the real game: any team can win", "A virtual match between the teams fans love. Our engine decides every ball, so the result is its own, and an underdog can beat the favourite."],
  ["Earn on every ball", "Markets open before each ball and settle in seconds, with your margin built into the odds. Same markets, same bet slip."],
] as const;
const FORMATS = [["1 over", "12 balls, done in minutes"], ["5 overs", "60 balls, in-play builds"], ["10 overs", "120 balls, a full innings feel"], ["20 overs", "240 balls, full T20"]] as const;
const LEAGUES = ["IPL", "Big Bash", "World Cup", "and more"];
const TRUST = ["Result set by certified RNG first", "Every ball replayable by ID", "“Virtual” label always on"];
const SPORTS = [
  ["Football", "a short simulated match between the teams of a real fixture", "Score · Clock · Scorers · Cards"],
  ["Horse racing", "a simulated race with the runners of a real meeting", "Runners · Positions · Finish"],
  ["Greyhound racing", "a simulated race with the dogs of a real meeting", "Traps · Positions · Finish"],
  ["Tennis", "a short simulated match, such as one set", "Sets · Games · Points · Server"],
] as const;
const LEADS = [["Today", "3D broadcast", "Virtual cricket with TV-style cameras."], ["Next", "More sports", "Football, racing and tennis."], ["Future", "AR / VR bets", "Watch and bet live, around you."]] as const;

/** Why we built Virtual Sports: cricket first, its formats and leagues, then every other sport on the same engine. */
export function Cricket() {
  return (
    <section id="cricket" aria-label="Why we built Virtual Sports" className={SECTION}>
      <Head kicker="Why we built Virtual Sports" title="Cricket" gold="comes first." center
        lede="Sport is a craze, and cricket leads it. We turn that passion into virtual matches on your site, where any team can win." />
      <Stats items={STATS} />
      <Points items={POINTS} />
      <div className="rounded-[28px] bg-deep p-6 shadow-e3 md:p-10">
        <p className="kicker">The teams fans love · any team can win</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {LEAGUES.map((l) => <li key={l} className="rounded-full px-4 py-2 text-[13px] text-text shadow-[inset_0_0_0_1px_var(--line-gold)]">{l}</li>)}
        </ul>
        <ul className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {FORMATS.map(([f, d]) => (
            <li key={f} className="rounded-2xl bg-surface/60 p-5">
              <span className="t-gold font-display text-[30px] leading-none">{f}</span>
              <span className="mt-2 block text-[13px] leading-5 text-muted">{d}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[14px] text-text/80"><span className="text-gold">Same markets as a normal match:</span> match result · next ball · innings even / odd · and every market your site offers.</p>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[12px] tracking-[.08em] text-muted uppercase">
          {TRUST.map((t) => <li key={t}>✓ {t}</li>)}
        </ul>
      </div>
      <div>
        <Head kicker="From cricket to every sport" title="One engine," gold="every sport." 
          lede="The engine that decides each ball decides each goal chance, race finish or point. Every sport keeps the same page: scoreboard, video, markets." />
        <ol className="mt-8 grid gap-3 md:grid-cols-2">
          {SPORTS.map(([s, d, data], i) => (
            <li key={s} className="rounded-2xl bg-deep p-5 shadow-e2">
              <span className="font-display text-[22px] text-text"><span className="mr-2 text-[14px] text-gold">{String(i + 1).padStart(2, "0")}</span>{s}</span>
              <p className="mt-1 text-[14px] text-muted">{d}</p>
              <p className="mt-3 text-[11px] tracking-[.16em] text-gold uppercase">{data}</p>
            </li>
          ))}
        </ol>
      </div>
      <Leads items={LEADS} />
    </section>
  );
}
