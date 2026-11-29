# System checklist v2 (critics judge renders against these only)

1. **Palette:** only these colors: ink `#1C0F16`, white `#FFFFFF`, ivory `#FFFBF7`, blush `#FFF4F8`, band pink `#FDE4EF`, rose accent `#D6336C`, soft pink `#F4A6C6` (borders/decoration only), muted text `#6E4A5C`. Rose is the one accent (CTA, italic accent words, prices, links); everything else is ivory, white, blush or ink. No purple, no hot pink, no full-bleed rose blocks.
2. **Fonts:** exactly two families. Display is "Playfair Display" (headings, italic accent words, big numbers/prices). Body is "DM Sans" (everything else: text, labels, nav, buttons). No script fonts (the wordmark logo is an image, not a font).
3. **Radius scale:** 0, 8px, 16px, fully round (pills/circles), or the arch (rounded top: top radius ≥ half the element width, bottom 0–16px) on photos/cards only.
4. **Contrast:** body text ≥4.5:1 against its background; large text (≥24px) ≥3:1. White text sits only on ink or the rose accent.
5. **Gutters:** ≥20px side padding at 390px. Content max-width ~1240px on desktop.
6. **No horizontal page scroll** at 390px or 1280px (carousel/ticker tracks may scroll inside themselves).
7. **Every price shown matches brief.md exactly**, with its qualifier.
8. **CTAs are real links.** The primary "DM to book" pill is visible in the first screen on mobile and desktop.
9. **Spacing scale:** sections separated by ≥64px on mobile and ≥120px on desktop.
10. **One h1.** Heading order is logical (h1 → h2 → h3).
11. **Focus visible** on all interactive elements. Tap targets ≥44px on mobile.
12. **Shadows:** at most one soft layer (e.g. 0 20px 60px at ≤12% ink), on cards/photos only. No glows, bevels, grain overlays or emoji.
13. **Motion:** every animation stops under `prefers-reduced-motion: reduce`; nothing is hidden if JS fails.
