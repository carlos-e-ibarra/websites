# 12 · Add-on price contrast (tracer bullet, run 3)
blocked-by: none
status: won
files: styles.css
renders: desktop, mobile (#add-ons)

## Scope
check.js 4 fails WCAG AA on the add-on prices: rose `.addons__price` at 21px (mobile) / 22px (desktop) on blush = 4.30:1, needs 4.5:1 below 24px.
Make every add-on price pass AA without leaving the palette (checklist rule 1) and without changing any price wording. Back up styles.css first.
Not in it: packages, calculator, any other section.

## Acceptance
- Checks: `node check.js 4` PASS at 390 and 1280.
- Brief: every add-on name and price reads exactly as brief.md and is easy to scan against its name.
- System: checklist v2 holds; rose stays the one accent for prices.
- Craft: bar.md 1–7 not worse in #add-ons than before.
