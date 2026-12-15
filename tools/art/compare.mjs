// Side-by-side contact sheet of candidate images, each labelled with its file name, to pick one.
// Usage: node tools/art/compare.mjs <out.jpg> <img> <img> [...]
import sharp from "sharp";
import { basename } from "node:path";

const [out, ...files] = process.argv.slice(2);
if (!out || files.length < 2) { console.error("usage: node compare.mjs <out.jpg> <img> <img> [...]"); process.exit(2); }
const W = 900, GAP = 16, LABEL = 36;
const tiles = await Promise.all(files.map(async (f) => {
  const m = await sharp(f).metadata();
  const buf = await sharp(f).resize(W).toBuffer();
  const h = Math.round((m.height / m.width) * W);
  const label = Buffer.from(`<svg width="${W}" height="${LABEL}"><text x="8" y="25" font-family="Helvetica" font-size="20" fill="#eee">${basename(f)} · ${m.width}x${m.height}</text></svg>`);
  return { buf, h, label };
}));
const H = Math.max(...tiles.map((t) => t.h)) + LABEL;
await sharp({ create: { width: tiles.length * (W + GAP) - GAP, height: H, channels: 3, background: "#1a1a1a" } })
  .composite(tiles.flatMap((t, i) => [{ input: t.label, left: i * (W + GAP), top: 0 }, { input: t.buf, left: i * (W + GAP), top: LABEL }]))
  .jpeg({ quality: 82 }).toFile(out);
console.log(out);
