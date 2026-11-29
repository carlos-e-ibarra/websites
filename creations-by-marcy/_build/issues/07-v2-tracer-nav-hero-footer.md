# 07 · v2 tracer: tokens, nav, hero, ticker, footer
status: won
mode: hitl
waits-on: none
files: index.html (head fonts, header, .hero, new ticker band, footer), styles.css (tokens + those parts), script.js (nav scroll state, ticker only)
renders: desktop-fold, mobile-fold, desktop

## Scope
End-to-end v2 look on the first screen and the frame of the page. Read `bar.md`, `checklist.md` v2, `brief.md` (v2 section first).
- Tokens: swap display font to Playfair Display (400/500 + italic 400) via Google Fonts, drop Bricolage everywhere; add ivory `#FFFBF7`; spacing tokens for ~140px/72px section padding; arch radius token.
- Nav: transparent over the hero, turns frosted/solid ivory after scrolling; wordmark logo top-left, always visible, ~180px wide desktop / ~140px mobile; small caps links; one rose "DM to book" pill right. Mobile menu keeps working.
- Hero (ivory, 2 columns desktop / stacked mobile): the serif headline dominates; NO logo inside the hero (logo lives in the nav, see decisions.md); tiny caps eyebrow "San Diego · Oceanside · Vista"; big serif h1 built from the tagline "Balloon backdrops for all your event needs" with one italic rose word; rose "DM to book" pill + quiet text links Text / Call / Email; one large arch-cropped real photo (leopard-wild-one or dino-hatching-soon). Keep exactly one h1.
- Ticker band under the hero: slow (≥25s) looping strip of the event types allowed in brief.md, serif italic, rose dot separators, ink or band-pink background; paused/static under reduced motion; aria-hidden duplicate copies.
- Footer: restyle to v2 (ivory or ink, serif headings, quiet links); all existing links/text kept.
Not in it: packages, add-ons, gallery, policies, book band (they just inherit the new fonts/tokens).

## Checks (add to check-page.js require)
- { sel: "h1", min: 1 } and exactly one h1
- { sel: ".hero img[src*='wordmark']" } and an arch-cropped hero photo { sel: ".hero .arch img" }
- { sel: ".ticker" } with ≥5 items; animation-duration ≥25s
- no "Bricolage" in any computed font; fonts = Playfair Display + DM Sans
- no horizontal page scroll at 1280/390; no console errors

## Acceptance
- Brief: phone first screen shows her logo, what she does, the area, a real photo and an obvious DM pill; nothing invented.
- System: checklist v2 rules 1–3, 8, 11, 13.
- Craft: bar 1, 2, 3, 5, 6 visible on the first screen; reads boutique, not party shop.
