# 08 · v2 packages and add-ons
status: won
mode: afk
waits-on: 07
files: index.html (#packages, #add-ons), styles.css (those sections), script.js (calculator only if needed)
renders: desktop, mobile

## Scope
Restyle #packages and #add-ons to bar v2. Packages: three cards with arch-topped photos, serif titles, "Starting at" + serif price in rose, note + fee notice kept. Add-ons: calm two-column list (desktop), serif section heading with eyebrow, hairline rows, prices in rose; garland calculator restyled to match (still works, aria-live). Generous ~140px/72px padding. All prices/qualifiers verbatim.
Not in it: other sections.

## Checks
- all package/add-on prices from brief present (check-page.js mustContain)
- { sel: "#packages .arch img", min: 3 }
- calculator: 6 ft → $132 output still works
- no horizontal page scroll at 390

## Acceptance
- Brief: prices clear and exact, fee notice visible near prices.
- System: rules 1–3, 7, 9.
- Craft: bar 3, 4, 5; cards feel boutique, not a price table.
