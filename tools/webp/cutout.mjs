// Cuts a render on a plain white background to a transparent WebP: flood-fills the white from the edges
// (so white inside the object stays), feathers the edge, trims, and writes WebP.
// Usage: node cutout.mjs <input> <output.webp> [--tol 28] [--quality 90]
import sharp from "sharp";

const [input, output, ...rest] = process.argv.slice(2);
if (!input || !output?.endsWith(".webp")) { console.error("usage: node cutout.mjs <input> <output.webp> [--tol 28]"); process.exit(2); }
const flag = (n, d) => { const i = rest.indexOf(`--${n}`); return i === -1 ? d : Number(rest[i + 1]); };
const tol = flag("tol", 28), quality = flag("quality", 90);

const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: w, height: h } = info;
const px = (i) => i * 4;
const isBg = (i) => { const p = px(i); return 255 - data[p] <= tol && 255 - data[p + 1] <= tol && 255 - data[p + 2] <= tol; };

// Breadth-first fill from every edge pixel that reads as background.
const bg = new Uint8Array(w * h);
const queue = new Int32Array(w * h);
let head = 0, tail = 0;
const push = (i) => { if (!bg[i] && isBg(i)) { bg[i] = 1; queue[tail++] = i; } };
for (let x = 0; x < w; x++) { push(x); push((h - 1) * w + x); }
for (let y = 0; y < h; y++) { push(y * w); push(y * w + w - 1); }
while (head < tail) {
  const i = queue[head++], x = i % w, y = (i / w) | 0;
  if (x > 0) push(i - 1); if (x < w - 1) push(i + 1); if (y > 0) push(i - w); if (y < h - 1) push(i + w);
}
// Alpha: background pixels clear; pixels touching the background get a soft edge by how white they are.
for (let i = 0; i < w * h; i++) {
  const p = px(i);
  if (bg[i]) { data[p + 3] = 0; continue; }
  const x = i % w, y = (i / w) | 0;
  const edge = (x > 0 && bg[i - 1]) || (x < w - 1 && bg[i + 1]) || (y > 0 && bg[i - w]) || (y < h - 1 && bg[i + w]);
  if (edge) { const white = Math.min(data[p], data[p + 1], data[p + 2]); data[p + 3] = Math.max(0, Math.min(255, (255 - white) * 4)); }
}
const out = await sharp(data, { raw: { width: w, height: h, channels: 4 } }).trim({ threshold: 1 }).webp({ quality, alphaQuality: 100 }).toFile(output);
console.log(JSON.stringify({ output, width: out.width, height: out.height, bytes: out.size }));
