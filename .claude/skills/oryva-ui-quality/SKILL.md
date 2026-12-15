---
name: oryva-ui-quality
description: Check every ORYVA screen at 360, 390, 430, 768, 1024, 1440 and 1920 wide for overflow, overlaps, clipped or tiny text, small tap targets, soft images, stalled videos and reduced-motion behaviour, fix what breaks, re-check, and capture screenshots. Use after any section change, or when the owner says "mobile check kar", "UI check", "responsive dekh".
---

# ORYVA UI quality

Dev server: `npm run dev` on port 3093. Never `next build` while it runs.

1. chrome-devtools MCP: `emulate` each width (`360x780x2,mobile,touch`, `390x844x3,mobile,touch`, `430x932x3,mobile,touch`,
   `768x1024x2,mobile,touch`, `1024x768x1`, `1440x900x1`, `1920x1080x1`).
2. Scroll the whole page in steps (reveal content only appears once scrolled; full-page screenshots show it hidden)
   and screenshot each screen.
3. Measure with `evaluate_script`: `document.documentElement.scrollWidth > innerWidth` (sideways scroll), text boxes
   leaving the viewport, overlapping text boxes, font-size < 11px, tap targets < 40px, images rendered larger than
   their natural size, videos with `readyState < 2` after load.
4. Fix: wrap instead of overflow, ≥11px text, ≥40px targets, art at the slot's ratio (regenerate rather than crop hard).
5. Reduced motion: `emulate` with `prefersReducedMotion: reduce`; nothing should move, videos show posters.
6. `npx tsc --noEmit` and `npx eslint src` pass; commit locally.
