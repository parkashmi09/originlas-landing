// Converts delivered art (PNG/JPG) to WebP and reports what the asset gate needs:
// size, aspect, whether a real alpha channel exists, and the output size.
// Usage: node convert.mjs <input> <output.webp> [--min 3000] [--quality 90] [--lossless]
import sharp from "sharp";
import { statSync } from "node:fs";

const [input, output, ...rest] = process.argv.slice(2);
if (!input || !output || !output.endsWith(".webp")) {
  console.error("usage: node convert.mjs <input> <output.webp> [--min 3000] [--quality 90] [--lossless]");
  process.exit(2);
}
const flag = (name, fallback) => {
  const i = rest.indexOf(`--${name}`);
  return i === -1 ? fallback : rest[i + 1];
};
const minLong = Number(flag("min", 0));
const quality = Number(flag("quality", 90));
const lossless = rest.includes("--lossless");

const image = sharp(input);
const meta = await image.metadata();
const stats = await image.stats();
const alpha = meta.hasAlpha ? stats.channels[3] : null;

await sharp(input)
  .webp({ quality, alphaQuality: 100, lossless, effort: 6, smartSubsample: true })
  .toFile(output);

const longSide = Math.max(meta.width, meta.height);
const report = {
  input,
  output,
  width: meta.width,
  height: meta.height,
  aspect: +(meta.width / meta.height).toFixed(4),
  hasAlpha: Boolean(meta.hasAlpha),
  // A real cut-out has fully transparent pixels (min 0) and an opaque subject (max near 255).
  alphaMin: alpha ? alpha.min : null,
  alphaMax: alpha ? alpha.max : null,
  transparentBackground: alpha ? alpha.min === 0 : false,
  minLongSide: minLong || null,
  meetsMinSize: minLong ? longSide >= minLong : null,
  inputBytes: statSync(input).size,
  outputBytes: statSync(output).size,
  settings: lossless ? "lossless" : `quality ${quality}, alpha 100`,
};
console.log(JSON.stringify(report, null, 2));
