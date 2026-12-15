"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A muted looping clip that fetches nothing until it nears the screen and pauses when it leaves it. Owner: on phones
 * every clip downloaded at page load and the page crawled; the poster shows until the clip is close.
 */
export function LazyVideo({ src, poster, ...rest }: React.VideoHTMLAttributes<HTMLVideoElement>) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setNear(true); v.play().catch(() => {}); } else v.pause();
    }, { rootMargin: "300px 0px" });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} src={near ? src : undefined} poster={near ? poster : undefined} muted loop playsInline autoPlay preload="none" {...rest} />;
}
