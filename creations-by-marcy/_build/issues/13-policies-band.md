# 13 · Policies band reads as a real section
blocked-by: 12
status: locked
files: styles.css (index.html only for markup inside #policies)
renders: desktop, mobile (#policies, plus the #gallery→#book seam)

## Scope
Run-2 craft note: the Policies band feels thin, a short afterthought between the gallery and #book. Give it the same weight and finish as the other sections.
Keep both policies verbatim from brief.md (non-refundable deposit; delivery & pickup extra, based on event location). Add no new policies, claims or counts.
Not in it: gallery, #book, footer.

## Acceptance
- Checks: `node check.js 4` PASS.
- Brief: a visitor about to book sees both policies clearly before the DM button.
- System: checklist v2 holds (spacing ≥64/120, one shadow max, radius scale).
- Craft: bar.md 1–7 visible in the band; it does not read as thinner or plainer than #packages.
