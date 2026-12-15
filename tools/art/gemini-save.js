// chrome-devtools evaluate_script source: returns the newest Gemini generated image at full size as {type, data(base64)};
// pair with filePath, then turn the JSON into the image with unpack.mjs. Gemini's CSP blocks fetch() on its blob: URLs,
// so the pixels are copied through a canvas (same-origin blob, so the canvas is not tainted).
async () => {
  const img = [...document.querySelectorAll("img")].filter((i) => i.alt.includes("AI generated") && i.naturalWidth > 400).at(-1);
  const c = document.createElement("canvas");
  c.width = img.naturalWidth; c.height = img.naturalHeight;
  c.getContext("2d").drawImage(img, 0, 0);
  return { type: "image/png", data: c.toDataURL("image/png").split(",")[1] };
}
