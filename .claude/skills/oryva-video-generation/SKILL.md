---
name: oryva-video-generation
description: Make ORYVA's 8-second cinematic videos in Google Flow (Veo) through the signed-in Chrome, from an approved still as the start frame, with controlled camera moves; download, crop the Veo mark, compress for the web and cut a poster. Use when a section needs a video (Ram vs Ravan, mythology worlds, virtual sports streams, hero), or the owner says "video bana", "Flow se", "Veo se".
---

# ORYVA video generation

## Make
1. Approve the start frame first (`oryva-image-generation`): same character, costume, set and light as the video.
2. Google Flow (`https://labs.google/fx/tools/flow`, signed in): new project → Frames to Video → upload the start frame →
   settings Video, 16:9 (or 9:16 for phone), 2 outputs → prompt → generate.
3. Prompt shape: subject + action in one clear beat, then camera ("slow dolly in", "camera tracks the arrow in close focus,
   shallow depth of field", "locked-off wide"), then light, then "smooth motion, stable anatomy, no morphing, no text,
   no logos, no watermark".
4. One action per clip. A sequence (Ram draws → arrow flies → hits Ravan) is three clips cut together, each starting
   from the last frame of the one before.
5. A batch that shows "Generation timed out" offers a refresh button: retry it (refunded).

## Download
- The clip's thumbnail address + `=mm,22,15` redirects to the video file. In a fresh tab on that address run
  `fetch(location.href)` → base64 and save with `evaluate_script` `filePath` as JSON inside the project; decode with
  `python3 -c "import base64,json;open('x.mp4','wb').write(base64.b64decode(json.load(open('x.json'))))"`.

## Finish
- Crop the Veo mark and size for the web:
  `ffmpeg -i in.mp4 -vf "crop=iw*0.93:ih*0.93:iw*0.035:0,scale=1280:-2" -an -c:v libx264 -crf 24 -preset slow -movflags +faststart out.mp4`
  (phone: `scale=720:-2`). Aim under 2.5 MB per 8 s.
- Poster: `ffmpeg -ss 0.1 -i out.mp4 -frames:v 1 poster.png` then WebP.
- Into `public/media/oryva-<subject>-v<n>.mp4`; play `muted loop playsInline autoPlay preload="metadata"` with the poster;
  reduced motion shows the poster only.
- Reject: faces that melt, bows that bend, arrows that change, jumps in lighting, a visible seam at the loop point.
