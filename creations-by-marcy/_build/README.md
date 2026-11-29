# _build: working files for the Creations By Marcy site

Not part of the live page. GitHub Pages (Jekyll) skips folders that start with `_`.
Everything here was produced by a Pocock-style design loop (grill → brief → checks → issues → builder + critics).

| File | What it is |
|---|---|
| `brief.md` | **Source of truth.** Verified facts: prices, wording, contacts, policies, what not to invent. |
| `checklist.md` | Design-system rules (blush + rose palette, 2 fonts, radius, spacing, contrast…). |
| `bar.md` | Quality bar: 7 checkable mechanisms from glossier.com. Captures in `bar-captures/`. |
| `issues/` | 01–05, all `status: done`, with scope and acceptance criteria. |
| `progress.md` | Append-only log of every build round, critic verdict and decision. |
| `check.js` | Deterministic checks, run in seconds: `node check.js 4` (all issues). Covers protected text and prices, links, palette, fonts, radius, WCAG contrast, section spacing, tap targets, overflow, console/network errors, head metadata. |
| `section-shots.js` | `node section-shots.js "#gallery" name` takes element screenshots at 0.5 scale into `renders/`. |
| `blind-set.sh` | `REF=top ./blind-set.sh "body"` (or `REF=mid ./blind-set.sh "#packages h2"`) shuffles reference and site captures into `blind/A–D.png` for a blind craft critic; the key is in `blind/.key.json`. |
| `capture-bar.js` | Re-captures the reference site. Needs network access to glossier.com, glossier-prod.imgix.net and cdn.shopify.com. |
| `originals/` | Full-size client photos (17), the wordmark, the round logo, the mascot and the two price flyers. |

All scripts serve the site from the parent folder (`..`). Override with `SITE=/path/to/site`.
They need Node plus the `playwright` package and Chromium.

## Lessons from the run
- Tell critics the renders are 0.5 scale, or they misjudge sizes and spacing.
- Anything measurable belongs in `check.js`, not with a critic.
- Disable `scroll-behavior:smooth` before scripted screenshots, or captures land mid-scroll.
- Critics invent "missing" sections (testimonials, trust) unless the brief explicitly forbids invented content.
