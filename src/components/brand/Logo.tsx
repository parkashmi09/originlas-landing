import { useId } from "react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * The brand marks: three concepts of the "O" monogram for the owner to pick on /preview (master prompt: two interconnected
 * geometric curves or ribbons; originality, motion, worlds coming together; no crowns, suits, chips or dice).
 *   twin    two arcs that interlock, each breaking where the other passes over it
 *   ribbon  one band folded into a loop, its fold catching the light
 *   orbit   a ring with an inner world drawn off-centre, joined at one point
 */
export type MarkKind = "twin" | "ribbon" | "orbit";

function Gold({ id }: { id: string }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#f3e6b0" />
      <stop offset=".5" stopColor="#d9c27e" />
      <stop offset="1" stopColor="#9c7f3e" />
    </linearGradient>
  );
}

export function Mark({ kind, className }: { kind: MarkKind; className?: string }) {
  const g = useId();
  return (
    <svg viewBox="0 0 64 64" className={cn("size-10", className)} aria-hidden="true">
      <defs><Gold id={g} /></defs>
      {kind === "twin" && (
        <g fill="none" stroke={`url(#${g})`} strokeWidth="6" strokeLinecap="round">
          {/* two C shapes hooked into each other: one opens right, the other left */}
          <path d="M39 14 A19 19 0 1 0 39 50" />
          <path d="M25 14 A19 19 0 1 1 25 50" opacity=".7" />
        </g>
      )}
      {kind === "ribbon" && (
        <g fill="none" strokeLinecap="round">
          <path d="M32 6 C14 6 6 20 6 32 S14 58 32 58 S58 44 58 32" stroke={`url(#${g})`} strokeWidth="7" />
          <path d="M58 32 C58 22 50 14 40 12" stroke={`url(#${g})`} strokeWidth="7" opacity=".45" />
          <path d="M44 4 L36 14" stroke="#f3e6b0" strokeWidth="2" opacity=".9" />
        </g>
      )}
      {kind === "orbit" && (
        <g fill="none" stroke={`url(#${g})`} strokeLinecap="round">
          <circle cx="32" cy="32" r="25" strokeWidth="5" />
          <circle cx="38" cy="28" r="12" strokeWidth="3.5" />
          <circle cx="50" cy="20" r="3" fill="#f3e6b0" stroke="none" />
        </g>
      )}
    </svg>
  );
}

export function Logo({ kind = "twin", className }: { kind?: MarkKind; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <Mark kind={kind} className="size-9" />
      <span className="flex flex-col gap-1 leading-none">
        <span className="t-gold font-sans text-[18px] font-semibold tracking-[.38em]">{site.name}</span>
        <span className="font-sans text-[9px] font-medium tracking-[.24em] whitespace-nowrap text-text/60 uppercase">Powered by {site.poweredBy}</span>
      </span>
    </span>
  );
}
