# 09 · v2 gallery carousel, policies, closing CTA
status: won
mode: afk
waits-on: 07
files: index.html (#gallery, #policies, #book), styles.css (those sections), script.js (carousel timing only)
renders: desktop, mobile

## Scope
Carry issue 06's carousel into v2: slides get the arch top, larger on desktop (~2.5 visible), slower auto-advance (~6s, smooth), quiet outline arrows; all 06 behaviour kept (17 photos, lightbox, pauses, reduced motion). Policies "Good to know": calm serif heading + two short items. Closing #book section: centred big serif line with one italic rose word, the rose "DM to book" pill, quiet Text/Call/Email links; ivory or band-pink background (no ink-heavy block unless it's the one ink band).
Not in it: hero, packages, footer.

## Checks
- 06's checks still pass (17 slides, Next scrolls, lightbox opens, reduced motion = no timer)
- { sel: "#gallery .arch, #gallery .gal__btn" } arch radius on slides
- { sel: "#book a[href='https://ig.me/m/creationsbymarcy']" }

## Acceptance
- Brief: real work, policies stated exactly, booking obvious.
- System: rules 1–3, 6, 9, 11, 13.
- Craft: bar 3, 6, 7; motion calm.
