import { Head, Points, SECTION, Stats } from "./ui";
import { Waiting } from "@/components/Waiting";

// Owner's deck, "Built different" and "You are in control" pages.
const STATS = [["45+", "originals"], ["65", "currencies, 14 crypto"], ["90–110%", "RTP you control"], ["1 day", "to go live"]] as const;
const POINTS = [
  ["Proven, already live", "Running today on multiple operator sites, with real wallets and real players."],
  ["RNG certified + provably fair", "A certified RNG behind every result, plus a check any player can run."],
  ["RTP control in your hands", "Set every game from 90% to 110%, per game, from your dashboard."],
  ["Your brand, run by us", "Logo, colours, fonts and design elements across every game and the lobby."],
  ["Live in one day", "One API with four wallet calls. Your branded lobby goes live in a day."],
  ["2D, 3D and beyond", "2D hits, live 3D Teen Patti, a mythology series and virtual cricket."],
] as const;
const CONTROL = [
  ["RTP", "90% to 110% per game, enforced at database level"],
  ["Stake limits", "minimum and maximum per game and currency"],
  ["Max payout", "a cap per round, with a hard stop in the wallet"],
  ["Games on or off", "switch any title at any time"],
  ["Session limits", "sessions end after a time you choose"],
  ["Team access", "owner, manager, viewer, with second approval"],
  ["Reports", "revenue and payouts by game, day and currency"],
] as const;
const PROVIDE = [
  ["Games", "45+ originals: 2D, live 3D Teen Patti, mythology, cricket"],
  ["Fairness", "certified RNG, provably fair rounds, published RTP and top win"],
  ["Branding", "brand studio with drafts, preview and one-click roll back"],
  ["Integration", "four wallet calls, player money stays with you, live in one day"],
  ["Reach", "65 currencies, 14 of them crypto, on phone, tablet and desktop"],
  ["Reporting", "by game, day and currency, with nightly reconciliation"],
] as const;

function Rows({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <dl className="flex flex-col">
      {items.map(([k, v]) => (
        <div key={k} className="grid grid-cols-[120px_1fr] gap-4 border-t border-text/10 py-3 first:border-t-0 md:grid-cols-[160px_1fr]">
          <dt className="font-display text-[18px] text-text">{k}</dt>
          <dd className="text-[14px] leading-6 text-muted">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Built different: the platform figures, operator controls, the brand studio and what we provide. */
export function Control({ studio }: { studio?: React.ReactNode }) {
  return (
    <section id="control" aria-label="Operator control" className={SECTION}>
      <Head kicker="Built different. Ready today." title="You are" gold="in control." center />
      <Stats items={STATS} />
      <Points items={POINTS} />
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-[28px] bg-deep p-6 shadow-e3 md:p-8">
          <p className="kicker">Your dashboard</p>
          <div className="mt-4"><Rows items={CONTROL} /></div>
        </div>
        <div className="flex flex-col overflow-hidden rounded-[28px] bg-deep shadow-e3">
          <div className="relative isolate aspect-[16/9]"><Waiting label="Painting your brand" />{studio}</div>
          <div className="p-6 md:p-8">
            <p className="kicker">Brand studio</p>
            <p className="mt-3 font-display text-[28px] leading-tight text-text">Your brand, <span className="t-gold italic">in every game.</span></p>
            <p className="mt-2 text-[14px] leading-6 text-muted">Upload your logo, choose three colours and two fonts, set currency and language. Every game updates together, with drafts, preview, publish and one-click roll back. Or let our team theme the whole lobby for you.</p>
          </div>
        </div>
      </div>
      <div className="rounded-[28px] p-6 shadow-[inset_0_0_0_1px_var(--line-gold)] md:p-8">
        <p className="kicker">What we provide</p>
        <div className="mt-4"><Rows items={PROVIDE} /></div>
      </div>
    </section>
  );
}
