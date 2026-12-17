"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * What a phone shows while a picture or clip is still on its way (owner: no empty boxes, an inviting line instead).
 * It sits over the blurred preview and fades out once the box's first image or video has loaded. Hidden on desktop.
 */
export function Waiting({ label = "Loading something special" }: { label?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [done, setDone] = useState(false);
  useEffect(() => {
    const box = ref.current?.parentElement;
    if (!box) return;
    const check = () => {
      const m = box.querySelector("img, video");
      if ((m instanceof HTMLImageElement && m.complete && m.naturalWidth > 0) || (m instanceof HTMLVideoElement && m.readyState >= 2)) setDone(true);
    };
    const raf = requestAnimationFrame(check); // it may already be there (cache)
    box.addEventListener("load", check, true);
    box.addEventListener("loadeddata", check, true);
    return () => { cancelAnimationFrame(raf); box.removeEventListener("load", check, true); box.removeEventListener("loadeddata", check, true); };
  }, []);
  return (
    <span ref={ref} aria-hidden="true" className={cn("wait pointer-events-none absolute inset-0 z-[5] place-items-center transition-opacity duration-500", done && "opacity-0")}>
      {!done && <span className="wait-text">{label}</span>}
    </span>
  );
}
