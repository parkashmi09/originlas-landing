import Image from "next/image";
import { ALSO_LIVE, MORE, ORIGINALS } from "@/lib/originals";
import { Head, SECTION } from "./ui";

/** /games: a card per Original (how a round plays, one fact), the deck's other headline games, and every title live. */
export function GameGuide() {
  return (
    <section id="guide" aria-label="Game guide" className={SECTION}>
      <Head kicker="Game guide" title="Know every game" gold="before you add it." lede="How each round plays and what it pays. Every game below runs on your site in 2D, and the Originals also come in 3D." />
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {ORIGINALS.map((g) => (
          <li key={g.id} className="flex flex-col overflow-hidden rounded-[24px] bg-deep shadow-e2">
            <div className="relative aspect-[16/10]">
              <Image placeholder="blur" src={g.art["3d"]} alt={`${g.name}, 3D`} fill sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              <span className="absolute top-3 left-3 rounded-full bg-canvas/80 px-3 py-1 text-[11px] tracking-[.14em] text-gold uppercase">{g.only === "3d" ? "3D · live" : "2D + 3D"}</span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-display text-[28px] leading-tight text-text">{g.name}</h3>
              <p className="mt-2 text-[14px] leading-6 text-muted">{g.how}</p>
              <p className="t-gold mt-auto pt-5 font-display text-[22px]">{g.fact}</p>
            </div>
          </li>
        ))}
      </ul>

      <div>
        <p className="kicker">More originals</p>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MORE.map(([n, d, f]) => (
            <li key={n} className="flex flex-col rounded-[24px] p-6 shadow-[inset_0_0_0_1px_var(--line-gold)]">
              <h3 className="font-display text-[26px] text-text">{n}</h3>
              <p className="mt-2 text-[14px] leading-6 text-muted">{d}</p>
              <p className="t-gold mt-auto pt-4 font-display text-[22px]">{f}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-[28px] bg-deep p-6 shadow-e3 md:p-10">
        <p className="kicker">Also live · 45+ in all</p>
        <p className="mt-4 text-[15px] leading-8 text-text/80">{ALSO_LIVE}</p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a href="#contact" className="pill pill-cream">Book a Demo</a>
          <p className="text-[13px] text-muted">RTP you set from 90% to 110% per game · live in one day</p>
        </div>
      </div>
    </section>
  );
}
