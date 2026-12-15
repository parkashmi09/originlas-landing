// Turns a saved {type,data} JSON (chrome-devtools output) into the image file next to it.
import { readFileSync, writeFileSync, unlinkSync } from "node:fs";
for (const f of process.argv.slice(2)) {
  let raw = readFileSync(f, "utf8"); const i = raw.indexOf("{"); raw = raw.slice(i, raw.lastIndexOf("}") + 1);
  const { type, data } = JSON.parse(raw);
  const out = f.replace(/\.json$/, "." + (type.split("/")[1] || "png"));
  writeFileSync(out, Buffer.from(data, "base64")); unlinkSync(f); console.log(out, type);
}
