# 11 · Photo touch-up and sharp exports (Lightcraft)
status: won
mode: hitl
waits-on: none (can run beside 08/09; swaps files only)
files: assets/photos/* (new sizes), index.html (srcset/sizes only)
renders: desktop-fold, mobile-fold

## Scope
Polish her 17 real photos from `_build/originals/photos/` in Lightcraft (local, non-destructive) and export web sizes.
- Honest touch-ups only: exposure, white balance (warm ivory, not yellow), contrast, straighten/crop, lens correction, light noise reduction; spot-remove small distractions (cables, trash, stray tape) only. Never change, add or remove balloons, signs or decor: the setup must look exactly as she delivered it.
- One consistent look across all photos (save as a Lightcraft preset) so the gallery reads as one shoot.
- Export each as WebP at ~1200 and ~2000px long side (hero photo also ~2600); add `srcset`/`sizes` so each screen loads the right one. Keep file names and alt text.
- Higgsfield upscale only for a photo whose original is under ~1500px long side and is shown large; report which.
Not in it: layout, new photos.

## Checks
- every gallery/hero/package img has srcset with ≥2 widths; no broken images
- largest hero file ≤ 600 KB; page has no console errors

## Acceptance
- Brief: same real setups, nothing altered beyond light/colour/cleanup.
- System: images not stretched; arch crops still sit well.
- Craft: photos look like one professional shoot: consistent warmth and brightness.
