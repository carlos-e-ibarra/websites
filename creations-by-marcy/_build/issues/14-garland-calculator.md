# 14 · Garland calculator feels designed
blocked-by: 12
status: locked
files: styles.css (index.html only inside .calc; script.js only if the calc logic must move)
renders: desktop, mobile (.calc inside #add-ons)

## Scope
Run-2 craft note: the Grab & Go Garlands calculator is "only a bordered box". Make it read as a designed, premium piece that belongs with the package arches.
Keep: "$22 per ft", "based on colors", "6 ft = $132", the estimate wording, input min 1 / max 200, 10 ft → $220. No new prices.
Not in it: add-on list, packages.

## Acceptance
- Checks: `node check.js 4` PASS; typing 10 shows $220.
- Brief: a visitor understands it is an estimate at $22 per ft and can change the length on a phone in one tap.
- System: checklist v2 holds (tap targets ≥44px, focus visible, palette).
- Craft: bar.md 1–7; it no longer reads as a plain form box next to the arches.
