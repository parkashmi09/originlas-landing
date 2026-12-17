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
  ["Khara and Dushana", "Level 2 · Medium", "45%", "2.15×"],
  ["The golden deer", "Level 3 · Hard", "30%", "3.23×"],
  ["Kumbhakarna", "Level 4 · Expert", "18%", "5.38×"],
  ["Ravana", "Level 5 · Legend", "10%", "9.70×"],
] as const;

/** How a mythology plays: the five-step loop, then the Ramayana's five bosses with their chance and payout. */
export function MythLoop() {
  return (
    <section id="myth-loop" aria-label="How the mythology series plays" className={SECTION}>
      <Head kicker="Mythology cinematic series" title="Every legend has" gold="a final battle."
        lede="One hero. Five bosses. Four legends. The player picks a mythology and plays as its hero; before every fight they bet on the hero, and each boss is harder than the one before." />
      <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="kicker">The game loop</p>
          <ol className="mt-5 flex flex-col gap-3">
            {LOOP.map(([t, d], i) => (
              <li key={t} className="flex items-baseline gap-4 rounded-2xl bg-deep px-5 py-4 shadow-e2">
                <span className="font-display text-[15px] text-gold">{String(i + 1).padStart(2, "0")}</span>
                <span><span className="font-display text-[20px] text-text">{t}</span> <span className="text-[14px] text-muted">· {d}</span></span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-[14px] text-gold-hi">A loss costs the stake, never the progress.</p>
        </div>
        <div className="overflow-hidden rounded-[28px] bg-deep shadow-e3">
          <div className="px-6 pt-6 md:px-8">
            <p className="text-[11px] tracking-[.22em] text-gold uppercase">The Ramayana · five bosses, one epic</p>
            <p className="mt-2 text-[14px] text-muted">Play as Rama, from the forest exile to the final battle in Lanka.</p>
          </div>
          <table className="mt-4 w-full text-left text-[14px]">
            <thead className="text-[11px] tracking-[.16em] text-muted uppercase">
              <tr><th className="px-6 py-3 font-medium md:px-8">Boss</th><th className="px-2 py-3 text-right font-medium">Chance</th><th className="px-6 py-3 text-right font-medium md:px-8">Pays</th></tr>
            </thead>
            <tbody className="tnum">
              {BOSSES.map(([b, l, c, p], i) => (
                <tr key={b} className="border-t border-text/10">
                  <td className="px-6 py-3.5 md:px-8">
                    <span className="font-display text-[19px] text-text"><span className="mr-2 text-[13px] text-gold">{String(i + 1).padStart(2, "0")}</span>{b}</span>
                    <span className="block text-[11px] tracking-[.14em] text-muted uppercase">{l}</span>
                  </td>
                  <td className="px-2 py-3.5 text-right text-muted">{c}</td>
                  <td className="px-6 py-3.5 text-right font-display text-[20px] text-gold-hi md:px-8">{p}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="px-6 pt-2 pb-6 text-[12px] text-muted md:px-8">Harder boss, bigger payout, same 97% return. Every boss falls in its own cinematic.</p>
        </div>
      </div>
    </section>
  );
}
