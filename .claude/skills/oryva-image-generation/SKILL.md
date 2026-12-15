---
name: oryva-image-generation
description: Generate ORYVA images in ChatGPT and Gemini (Nano Banana) through the signed-in Chrome over CDP, save full size, crop Gemini's mark, keep sources in assets/_incoming, convert approved art to WebP. Use when a section needs an image, or the owner says "image bana", "Gemini se bana", "ChatGPT se bana".
---

# ORYVA image generation

Write the prompt with `oryva-art-direction` first. Helpers: `tools/art/` (copied from Jumbo Flush V2, tested).

## Browser
- The signed-in Chrome is reachable by the chrome-devtools MCP. Open `https://gemini.google.com/app` and/or
  `https://chatgpt.com/` with `new_page`. If a site shows "Sign in", stop and ask the owner to sign in.

## Gemini (Nano Banana)
1. `evaluate_script`: `window.__n` = count of `img` whose alt contains "AI generated" and naturalWidth > 400; focus `rich-textarea .ql-editor`.
2. `type_text` "Generate an image, ..." with `submitKey: Enter`.
3. Wait: `evaluate_script` `sourcePath` = `tools/art/gemini-wait.js`. Save: `tools/art/gemini-save.js` with
   `filePath` = `assets/_incoming/<asset>/<name>.json` (inside the project; the scratchpad is refused).
4. `node tools/art/unpack.mjs <json>` → PNG. Gemini draws a sparkle mark bottom-right: crop it
   (`ffmpeg -vf "crop=iw:ih*0.94:0:0"` or a right-and-bottom crop that keeps the ratio).
5. Follow-up images in the same chat keep the look: "Generate an image, same style, ...".

## ChatGPT
1. `window.__n` = count of `main img[alt^="Generated image"]`; focus `.ProseMirror[contenteditable="true"]`.
2. `type_text` "New image, ..." then `press_key` Enter. Wait `tools/art/wait.js`, save `tools/art/save.js`, unpack.

## After
- Show the owner a contact sheet (`ffmpeg ... hstack/vstack` to a JPG in the scratchpad) and recommend one.
- Approved → `node tools/webp/convert.mjs <png> assets/<area>/oryva-<area>-<subject>-v<n>.webp --min <px> --quality 85`.
- Sources stay in `assets/_incoming/` (gitignored). Record every prompt in `design/PROMPTS.md`.
