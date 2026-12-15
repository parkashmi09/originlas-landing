"use client";

import { useState } from "react";
import { SportPicker, type View } from "@/components/sections/virtual/SportPicker";
import { VIRTUALS } from "@/lib/virtuals";

const V: [1 | 2 | 3 | 4 | 5, string][] = [[1, "Underline tabs"], [2, "Picture tiles"], [3, "Segmented bar"], [4, "Carousel"], [5, "Dock"]];

function One({ v }: { v: 1 | 2 | 3 | 4 | 5 }) {
  const [at, setAt] = useState(0);
  const [view, setView] = useState<View>("mobile");
  const pick = (i: number) => setAt((i + VIRTUALS.length) % VIRTUALS.length);
  return (
    <div className="w-[390px] max-w-full shrink-0 rounded-[28px] bg-canvas/70 px-5 py-6 ring-1 ring-line">
      <SportPicker v={v} at={at} pick={pick} view={view} setView={setView} />
      <p className="mt-4 text-center text-[11px] text-muted">{VIRTUALS[at].short} · {view}</p>
    </div>
  );
}

export function SportsPreview() {
  return (
    <div className="mt-10 flex flex-wrap gap-8">
      {V.map(([v, name]) => (
        <section key={v}>
          <p className="kicker">Variation {v}</p>
          <h2 className="mt-1 mb-4 font-display text-[26px] text-text">{name}</h2>
          <One v={v} />
        </section>
      ))}
    </div>
  );
}
