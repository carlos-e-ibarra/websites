# 10 · v2 motion and polish
status: won
mode: afk
waits-on: 08, 09
files: styles.css, script.js (index.html only for data attributes)
renders: desktop, mobile

## Scope
Soft fade-up on scroll for section headings, cards and photos (<1s, IntersectionObserver; content visible if JS fails; off under reduced motion). Gentle lift on hover for cards/photos (one soft shadow max). Check rhythm across the whole page: alternating ivory/blush/white backgrounds, consistent eyebrow + heading pattern, spacing tokens everywhere. Head metadata, JSON-LD and README untouched except fonts if referenced.
- Carry-over from 08 craft note: package (and any other) arches get the same finish as the hero arch: one light shadow + fine inset white outline, no heavy drop shadow.
Not in it: new content.

## Checks
- full check-page.js PASS at 1280 and 390; no console errors
- with JS disabled-equivalent (remove reveal class) all content visible

## Acceptance
- Brief: nothing changed in facts.
- System: all checklist v2 rules.
- Craft: bar 1–7 across the full page; side-by-side with the references it reads as the same price tier.

## Check contract (check-page.js "10 extras")
- Mark fade-up targets with `data-reveal` (≥8: section eyebrows/headings, package cards, add-on block, gallery track, policies, book). script.js adds class `js` to `<html>` at start; hidden start state only under `html.js [data-reveal]`; IntersectionObserver adds `is-in`. Without `html.js` every target is fully visible.
- Every `.arch` containing an img: exactly one soft box-shadow layer + `::after` inset outline with a border (hero finish).
