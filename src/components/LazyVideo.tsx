"use client";

import { useEffect, useRef, useState } from "react";

/** Phones get the small cut of a clip (`name-m.mp4`, 640 or 432 wide): less to download and to decode. */
export const PHONE_MQ = "(max-width: 767px)";
export const phoneCut = (src: string) => src.replace(/\.mp4$/, "-m.mp4");
// phones decode one clip at a time (owner: iPhone lags): a clip that starts pauses the one before it
let current: HTMLVideoElement | null = null;

/**
 * A muted looping clip that fetches nothing until it nears the screen, and plays only while it is on screen. Owner: on
 * phones every clip downloaded at load and several decoded at once, and the page lagged; the poster shows until then.
 */
export function LazyVideo({ src, poster, onError, ...rest }: React.VideoHTMLAttributes<HTMLVideoElement>) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [cut, setCut] = useState<"m" | "full">("full");
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const load = new IntersectionObserver(([e]) => { if (e.isIntersecting) { if (matchMedia(PHONE_MQ).matches) setCut("m"); setNear(true); load.disconnect(); } }, { rootMargin: "300px 0px" });
    // phones: a clip plays once most of it is on screen; larger screens: as soon as a little shows
    const phone = matchMedia(PHONE_MQ).matches, need = phone ? 0.6 : 0.15;
    const play = new IntersectionObserver(([e]) => setSeen(e.intersectionRatio >= need), { threshold: [0, need] });
    const onPlay = () => { if (!phone) return; if (current && current !== v) current.pause(); current = v; };
    v.addEventListener("play", onPlay);
    load.observe(v);
    play.observe(v);
    return () => { load.disconnect(); play.disconnect(); v.removeEventListener("play", onPlay); if (current === v) current = null; };
  }, []);
  const url0 = near ? (typeof src === "string" && cut === "m" ? phoneCut(src) : src) : undefined;
  // play only while on screen; runs again when the source swaps in
  useEffect(() => {
    const v = ref.current;
    if (!v || !url0) return;
    if (seen) v.play().catch(() => {}); else v.pause();
  }, [seen, url0]);
  return (
    <video ref={ref} src={url0} poster={near ? poster : undefined} muted loop playsInline preload="none"
      // a clip without a small cut falls back to the full one
      onError={(e) => (cut === "m" ? setCut("full") : onError?.(e))} {...rest} />
  );
}
