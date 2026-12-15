// chrome-devtools evaluate_script source: returns the newest ChatGPT image as {type, data(base64)}; pair with filePath,
// then turn the JSON into the image with unpack.mjs.
async () => {
  const srcs = [...new Set([...document.querySelectorAll("main img")].filter((i) => i.alt.startsWith("Generated image") && i.naturalWidth > 0).map((i) => i.currentSrc))];
  const b = await (await fetch(srcs.at(-1))).blob();
  const buf = new Uint8Array(await b.arrayBuffer());
  let s = "";
  for (let i = 0; i < buf.length; i += 0x8000) s += String.fromCharCode(...buf.subarray(i, i + 0x8000));
  return { type: b.type, data: btoa(s) };
}
