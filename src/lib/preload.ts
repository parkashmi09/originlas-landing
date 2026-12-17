import { ORIGINALS } from "@/lib/originals";
import { MYTHOLOGY } from "@/lib/mythology";
import { VIRTUALS } from "@/lib/virtuals";
import { PHONE_MQ, phoneCut } from "@/components/LazyVideo";

/**
 * Owner: once the page has loaded, fetch every clip and picture in the background so nothing waits when it scrolls in. One clip at
 * a time at low priority, the device's own cut of each (phone or wide), and nothing on Save-Data or 2G.
 */
export async function preloadAll() {
  const net = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (net?.saveData || /2g/.test(net?.effectiveType ?? "")) return;
  // lazy pictures: let the browser fetch them now
  document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((i) => { i.loading = "eager"; });
  const phone = matchMedia(PHONE_MQ).matches;
  const clips = [
    ...MYTHOLOGY.map((m) => (phone && m.videoPhone) || m.video),
    ...ORIGINALS.slice(0, 2).flatMap((g) => Object.values(g.video ?? {})), // home previews two, the rest live on /games
    ...VIRTUALS.map((s) => s.video),
  ].filter((u): u is string => Boolean(u));
  for (const u of new Set(clips.map((c) => (phone ? phoneCut(c) : c)))) await fetch(u, { priority: "low" } as RequestInit).then((r) => r.blob()).catch(() => {});
}
