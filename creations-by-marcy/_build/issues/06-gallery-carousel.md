# 06 Gallery carousel (QA request)
blocked-by: none
status: won (via 09)
mode: hitl
files: index.html (#gallery only), styles.css (gallery rules only), script.js
renders: desktop, mobile

## Why
Owner QA: "make the gallery section move, like a slide or carousel." The static 2x2-feature grid feels still.

## Scope
Turn `#gallery` into a horizontal carousel. Keep the eyebrow "Recent work" and h2 "Gallery" exactly.
- All 17 photos stay, same files, same alt text, same order, still lazy-loaded, still open the existing lightbox on tap (do not break or restyle the lightbox).
- One row of slides that moves sideways: CSS scroll-snap track (swipe/trackpad works natively) + visible Prev / Next buttons (≥44px, accessible names) + gentle auto-advance (~4s per step, loops back to the start at the end).
- Auto-advance pauses on hover, on keyboard focus inside the carousel, on touch/drag, and when the tab is hidden; it never runs when `prefers-reduced-motion: reduce`.
- Slide sizes: phone ≈ 1.2 slides visible (next one peeks), desktop ≈ 3.5 slides visible; slides keep a shared 3:4 ratio; no featured 2x2 tile any more.
- Carousel container gets `aria-roledescription="carousel"` + label; slides are a list. No horizontal page overflow (the track scrolls, the page does not).
- Use existing tokens (colors, radius, spacing) from checklist.md. Remove gallery CSS that no longer applies.
Not in it: any other section, the lightbox's design, copy changes.

## Checks
- `#gallery .gal li` count = 17, each has an img with non-empty alt
- prev/next buttons exist in #gallery with accessible names, ≥44x44
- track `scroll-snap-type` contains `x`, `overflow-x` auto/scroll, scrollWidth > clientWidth at 1440 and 390
- clicking Next increases track scrollLeft; clicking a slide still opens #lightbox
- reduced motion: no auto-advance timer
- no horizontal page scroll at 390px; no console errors

## Acceptance
- Brief: still shows her real work, all 17 photos; visibly moves; nothing invented.
- System: checklist palette/radius/spacing; tap targets; contrast of buttons.
- Craft: bar.md: calm, editorial motion, not a busy slider; arrows quiet but findable.
