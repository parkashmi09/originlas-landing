import { Head, SECTION } from "./ui";

// Owner's deck, "Live in one day" and "Roadmap" pages.
const STEPS = [
  ["Request", "Send your details or message us.", ["A short call about your site", "We open your account"]],
  ["Choose", "Pick your games and your look.", ["2D, 3D, mythology, cricket", "Brand studio or our team"]],
  ["Connect", "Four wallet calls: balance, bet, win, cancel.", ["Player money stays with you", "Test together on staging"]],
  ["Go live", "We switch your account to production.", ["Your players at live tables", "We watch the first days with you"]],
] as const;
const SAFE = ["No double charges, unique references on every bet and win", "Auto refunds if a round cannot finish", "Nightly reconciliation against your records", "New titles appear in your dashboard on release day"];
const ROADMAP = [
  ["Q1 2027", "Last Chamber live, 3D Roulette playable"],
  ["Q2 2027", "Mythology Cinematic Series: the Ramayana"],
  ["Q3 2027", "Mythology: Egypt"],
  ["Q4 2027", "Mythology: China"],
  ["Q1 2028", "Mythology: Japan"],
  ["Q2 2028", "All four legends live, more virtual sports, AR and VR in progress"],
] as const;

/** Live in one day: the four steps and the safety rails, then the roadmap. */
export function Launch() {
  return (
    <section id="launch" aria-label="Live in one day" className={SECTION}>
      <Head kicker="Integration" title="Live" gold="in one day." center lede="From your first message to your players at our tables." />
      <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {STEPS.map(([t, d, tags], i) => (
          <li key={t} className="flex flex-col rounded-[24px] bg-deep p-6 shadow-e2">
            <span className="text-[11px] tracking-[.22em] text-gold uppercase">Step {i + 1}{i === 3 && " · Live"}</span>
            <h3 className="mt-3 font-display text-[28px] text-text">{t}</h3>
            <p className="mt-1 text-[14px] text-muted">{d}</p>
            <ul className="mt-auto flex flex-col gap-1.5 pt-5 text-[13px] text-text/80">
              {tags.map((x) => <li key={x}>· {x}</li>)}
            </ul>
          </li>
        ))}
      </ol>
      <ul className="grid gap-3 text-[14px] text-text/80 md:grid-cols-2">
        {SAFE.map((s) => <li key={s} className="rounded-2xl px-5 py-3 shadow-[inset_0_0_0_1px_var(--line)]"><span className="text-gold">✓</span> {s}</li>)}
      </ul>
      <div>
        <Head kicker="Roadmap" title="What comes" gold="next." />
        <ol className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {ROADMAP.map(([q, d]) => (
            <li key={q} className="rounded-2xl bg-deep p-5 shadow-e2">
              <span className="t-gold font-display text-[24px]">{q}</span>
              <p className="mt-1 text-[14px] leading-6 text-muted">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
