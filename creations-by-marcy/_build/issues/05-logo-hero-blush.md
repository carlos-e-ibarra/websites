# 05 Logo hero and soft blush palette (user redesign request)
blocked-by: none
status: done

## Why
The owner dislikes (a) the giant block "Marcy" hero word and (b) the hot pink. They chose: her script wordmark logo, large, as the hero; colours soft blush + pink matching the logo.

## Scope
Files: site/index.html, styles.css (script.js only if needed). Back up first.
- Hero: remove the giant "Marcy" type. Hero = soft blush band (full-bleed) with the wordmark logo LARGE and centred (assets/wordmark-480.webp / wordmark-320.webp; desktop ~720–900px wide, mobile ~92% width), then the tagline "Balloon backdrops for all your event needs", "Serving San Diego, Oceanside & Vista", primary "DM to book" (rose fill, white text) + secondary Text / Call / Email that are visibly quieter than the primary (owner and critics flagged 4 equal-weight pills), then the hero photos. The page needs a single <h1>: make it visually hidden text "Creations By Marcy — balloon backdrops in San Diego, Oceanside & Vista" OR wrap the logo img in the h1 (alt is the brand name). Nav keeps its small wordmark.
- Palette across the WHOLE page per checklist.md rule 1: replace hot pink #E0146E, purple #6D28D9, lilac #EDE4FF, old blush #FFF0F6 and muted #5E5470 with the new tokens (define on :root, use variables). The dark ink booking band and footer become light: band pink #FDE4EF background with ink text (footer may keep the logo without the plate if it reads well on the light background). Keep every section's layout, content and spacing as approved — this is a colour + hero change only.
- Keep all text, prices, links and alt text exactly as they are.

## Acceptance
- Brief: first screen on a 390px phone shows the logo big, what she does, the area, real photos, and an obvious DM button.
- System: checklist.md (updated palette) holds everywhere; no leftover hot pink or purple.
- Craft: bar.md 1–5 with the large wordmark as the brand mark; one clear primary CTA.
