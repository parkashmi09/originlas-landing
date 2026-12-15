import { useId } from "react";

/**
 * The hero's motion layer, drawn in SVG over the still sculpture (owner: animate with SVG instead of waiting for a
 * video): three thin gold orbits that draw themselves in and then turn slowly at different speeds and tilts, and a
 * soft glint that travels round the ring. Reduced motion shows the orbits still.
 */
export function HeroRings({ className }: { className?: string }) {
  const g = useId();
  const orbits = [
    { rx: 46, ry: 16, tilt: -18, dur: "38s", delay: "0s", o: .55 },
    { rx: 44, ry: 22, tilt: 24, dur: "52s", delay: ".25s", o: .4 },
    { rx: 48, ry: 10, tilt: 6, dur: "70s", delay: ".5s", o: .3 },
  ];
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${g}l`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f3e6b0" stopOpacity="0" />
          <stop offset=".45" stopColor="#f3e6b0" />
          <stop offset="1" stopColor="#d9c27e" stopOpacity=".1" />
        </linearGradient>
        <radialGradient id={`${g}s`}><stop offset="0" stopColor="#fff8e0" /><stop offset=".35" stopColor="#f3e6b0" stopOpacity=".55" /><stop offset="1" stopColor="#f3e6b0" stopOpacity="0" /></radialGradient>
      </defs>
      {orbits.map((o, i) => (
        <g key={i} transform={`rotate(${o.tilt} 50 50)`} opacity={o.o}>
          <g className="origin-center motion-safe:animate-[spin_var(--d)_linear_infinite]" style={{ "--d": o.dur } as React.CSSProperties}>
            <ellipse cx="50" cy="50" rx={o.rx} ry={o.ry} fill="none" stroke={`url(#${g}l)`} strokeWidth=".25" pathLength="1"
              className="[stroke-dasharray:1] motion-safe:animate-[draw_2.4s_cubic-bezier(.16,1,.3,1)_both]" style={{ animationDelay: o.delay }} />
          </g>
        </g>
      ))}
      {/* the glint that travels the first orbit */}
      <g transform="rotate(-18 50 50)">
        <circle r="2.2" fill={`url(#${g}s)`} className="motion-reduce:hidden">
          <animateMotion dur="9s" repeatCount="indefinite" path="M4 50 A46 16 0 1 0 96 50 A46 16 0 1 0 4 50" />
        </circle>
      </g>
    </svg>
  );
}
