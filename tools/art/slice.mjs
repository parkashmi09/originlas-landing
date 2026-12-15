// Cut a Gemini icon sheet (objects in an even grid on near-black) into one WebP per cell, each with a soft radial
// alpha fade so it sits on the page with no box. The fade also hides Gemini's corner mark.
// usage: node tools/art/slice.mjs <sheet.png> <cols> <rows> <out-dir> <name> [<name>...]   (names row by row; "-" skips)
import sharp from "sharp";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const [sheet, cols, rows, out, ...names] = process.argv.slice(2);
const c = +cols, r = +rows;
if (!sheet || !c || !r || !out || names.length !== c * r) {
  console.error("usage: slice.mjs <sheet> <cols> <rows> <out-dir> <name x cols*rows>");
  process.exit(1);
}
mkdirSync(out, { recursive: true });
const { width, height } = await sharp(sheet).metadata();
const cw = Math.floor(width / c), ch = Math.floor(height / r), side = Math.min(cw, ch), size = 640;
const fade = Buffer.from(`<svg width="${size}" height="${size}"><defs><radialGradient id="g" cx="50%" cy="50%" r="50%">
  <stop offset="62%" stop-color="#fff"/><stop offset="100%" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
  <rect width="${size}" height="${size}" fill="url(#g)"/></svg>`);

for (let i = 0; i < names.length; i++) {
  if (names[i] === "-") continue;
  const x = (i % c) * cw + Math.floor((cw - side) / 2), y = Math.floor(i / c) * ch + Math.floor((ch - side) / 2);
  const file = join(out, `${names[i]}.webp`);
  const cell = await sharp(sheet).extract({ left: x, top: y, width: side, height: side }).resize(size).ensureAlpha().toBuffer();
  await sharp(cell).composite([{ input: fade, blend: "dest-in" }]).webp({ quality: 86, alphaQuality: 90 }).toFile(file);
  console.log(file);
}
