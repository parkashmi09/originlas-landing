"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import type { Market, Virtual } from "@/lib/virtuals";
import { Feed, still, useClock, useFlash, type Flash } from "./shared";

const BALLS = ["0", "1", "2", "4", "6", "1", "W", "2", "4"];
const said = (b: string) => (b === "W" ? "Wicket!" : b === "0" ? "Dot ball." : b === "4" ? "FOUR!" : b === "6" ? "SIX!" : `${b} run${b === "1" ? "" : "s"}.`);

/**
 * The Mobile view of Section 05: a phone running a betting-exchange style screen (structure only, our theme): title
 * bar, scoreboard (race progress for the races), the live feed, then gold-tabbed market blocks. Remount per sport.
 * Scores and odds stay placeholders (section 22); ball chips are illustrative events.
 */
export function Phone({ sport }: { sport: Virtual }) {
  const markets = sport.phone ?? sport.markets;
  const flash = useFlash(markets.flatMap((m) => m.picks.map((p) => `${m.name}/${p}`)));
  const [paused, setPaused] = useState<string | null>(null);

  // now and then one market suspends for 2s
  useEffect(() => {
    if (still()) return;
    let off = 0;
    const t = setInterval(() => {
      setPaused(markets[Math.floor(Math.random() * markets.length)].name);
      off = window.setTimeout(() => setPaused(null), 2000);
    }, 7000);
    return () => { clearInterval(t); clearTimeout(off); };
  }, [markets]);

  return (
    <div className="relative mx-auto aspect-[9/19] w-full max-w-[340px] rounded-[44px] bg-[#050b08] p-2.5 shadow-e3 ring-1 ring-white/10">
      <div className="relative flex size-full flex-col overflow-hidden rounded-[36px] bg-canvas">
        {/* status bar and island */}
        <div aria-hidden="true" className="relative flex h-10 shrink-0 items-center justify-between px-6 text-[12px] font-semibold text-text">
          <span className="tnum">9:41</span>
          <span className="absolute top-2 left-1/2 h-6 w-[88px] -translate-x-1/2 rounded-full bg-black" />
          <span className="flex items-center gap-1">
            <span className="flex items-end gap-[2px]">{[4, 6, 8, 10].map((h) => <span key={h} className="w-[3px] rounded-sm bg-text" style={{ height: h }} />)}</span>
            <span className="ml-1 h-[10px] w-5 rounded-[3px] p-px ring-1 ring-text/60"><span className="block h-full w-3/4 rounded-[2px] bg-text" /></span>
          </span>
        </div>

        <div data-lenis-prevent="" className="no-scrollbar min-h-0 flex-1 overflow-y-auto">
          {/* title bar */}
          <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
            <span aria-hidden="true" className="text-[18px] leading-none text-muted">‹</span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-semibold text-text">{sport.fixture}</p>
              <p className="text-[11px] text-muted">{sport.short} · Today · Virtual</p>
            </div>
            <span className="shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold tracking-[.12em] text-gold uppercase ring-1 ring-line-gold">Sample</span>
          </div>

          {sport.ground === "track" ? <Race sport={sport} /> : <Score sport={sport} />}

          {/* the feed */}
          <div className="relative aspect-video overflow-hidden bg-deep">
            <Feed sport={sport} />
            <span className="absolute top-2 left-2 flex items-center gap-1.5 rounded bg-[#b3261e] px-1.5 py-0.5 text-[11px] leading-4 font-semibold tracking-[.06em] text-white uppercase">
              <span className="vs-dot size-1.5 rounded-full bg-white" />Virtual · Live
            </span>
          </div>

          <div className="space-y-3 p-3">
            {markets.map((m) => <Block key={m.name} market={m} flash={flash} paused={paused === m.name} />)}
            <p className="pt-1 pb-3 text-center text-[11px] tracking-[.1em] text-muted/80 uppercase">Sample · illustrative</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Score({ sport }: { sport: Virtual }) {
  const clock = useClock();
  const cricket = sport.ground === "oval";
  const [a, b] = sport.fixture.replace(" (virtual)", "").split(" vs ");
  const [balls, setBalls] = useState<{ k: number; v: string }[]>(() => ["2", "4", "6", "6", "2", "4"].map((v, k) => ({ k, v })));

  // a new ball pushes in every 3.5s
  useEffect(() => {
    if (!cricket || still()) return;
    const t = setInterval(() => setBalls((l) => [...l.slice(1), { k: l[l.length - 1].k + 1, v: BALLS[(l[l.length - 1].k + 1) % BALLS.length] }]), 3500);
    return () => clearInterval(t);
  }, [cricket]);

  return (
    <div className="bg-[linear-gradient(180deg,var(--surface),var(--deep))] px-4 py-3">
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
        <div className="min-w-0">
          <p className="truncate text-[12px] font-semibold text-text">{a}</p>
          <p className="tnum font-display text-[22px] leading-tight text-gold-hi">{cricket ? "XX/X" : "X"}</p>
        </div>
        <div className="text-center">
          <p className="text-[11px] font-semibold tracking-[.14em] text-accent uppercase">{cricket ? "Started" : "In play"}</p>
          <p className="tnum text-[11px] text-muted">{clock}</p>
        </div>
        <div className="min-w-0 text-right">
          <p className="truncate text-[12px] font-semibold text-text">{b}</p>
          <p className="tnum font-display text-[22px] leading-tight text-text/70">{cricket ? "XX/X" : "X"}</p>
        </div>
      </div>
      {cricket && (
        <div className="mt-2 flex gap-1.5">
          {balls.map((x) => (
            <span key={x.k} className={cn("vs-pop tnum grid size-7 place-items-center rounded-full text-[11px] font-bold ring-1",
              x.v === "6" ? "bg-gold text-ink ring-gold" : x.v === "4" ? "bg-emerald text-text ring-accent/60" : x.v === "W" ? "bg-[#b3261e] text-white ring-[#b3261e]" : "bg-deep text-text ring-line")}>{x.v}</span>
          ))}
        </div>
      )}
      <p className="mt-2 truncate text-[11px] text-muted">{cricket ? `Virtual bowler to virtual batter: ${said(balls[balls.length - 1].v)}` : "Simulated match: build-up through midfield."}</p>
    </div>
  );
}

function Race({ sport }: { sport: Virtual }) {
  const clock = useClock();
  return (
    <div className="bg-[linear-gradient(180deg,var(--surface),var(--deep))] px-4 py-3">
      <div className="flex items-center justify-between text-[11px] font-semibold tracking-[.14em] uppercase">
        <span className="text-accent">Race in progress</span>
        <span className="tnum text-muted">{clock}</span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-deep ring-1 ring-line">
        <div className="vs-race h-full w-full origin-left rounded-full [background:var(--grad-gold)]" />
      </div>
      <p className="mt-2 text-[11px] text-muted">{sport.markets[0].picks.length} runners · {sport.status}</p>
    </div>
  );
}

function Block({ market, flash, paused }: { market: Market; flash: Flash; paused: boolean }) {
  const cell = (p: string) => {
    const on = flash?.cell === `${market.name}/${p}`;
    return (
      <span key={on ? `${p}-${flash.n}` : p} className={cn("tnum flex h-10 items-center justify-center gap-1 rounded-lg bg-emerald/20 text-[13px] font-semibold text-gold-hi ring-1 ring-accent/25 backdrop-blur-sm", market.grid ? "w-full" : "w-[72px] shrink-0", on && !paused && "vs-flash")}>
        {paused ? <span className="text-[11px] tracking-[.06em] text-[#f0645a] uppercase">Suspended</span> : <>
          {on && <span aria-hidden="true" className={flash.up ? "text-gold" : "text-muted"}>{flash.up ? "▲" : "▼"}</span>}XX
        </>}
      </span>
    );
  };

  return (
    <div className="overflow-hidden rounded-xl bg-surface/60 ring-1 ring-line">
      <div className="flex items-center justify-between pr-3">
        <span className="py-1.5 pr-6 pl-3 text-[11px] font-bold tracking-[.1em] text-ink uppercase [background:var(--grad-gold)] [clip-path:polygon(0_0,calc(100%-14px)_0,100%_100%,0_100%)]">{market.name}</span>
        <span className="tnum text-[11px] text-muted">Max XX</span>
      </div>
      {market.grid ? (
        <div className="grid grid-cols-3 gap-2 p-2.5">
          {market.picks.map((p) => (
            <div key={p} className="text-center">
              <p className="mb-1 truncate text-[11px] text-text/80">{p}</p>
              {cell(p)}
            </div>
          ))}
        </div>
      ) : (
        <ul className="divide-y divide-line">
          {market.picks.map((p) => (
            <li key={p} className="flex items-center justify-between gap-2 px-3 py-1.5">
              <span className="min-w-0 truncate text-[12px] text-text/85">{p}</span>
              {cell(p)}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
