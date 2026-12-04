# Creations By Marcy: website

A one-page website for Creations By Marcy (balloon backdrops for San Diego, Oceanside & Vista). It is plain HTML, CSS and JavaScript, so there is nothing to install or build.

Files: `index.html` (all text), `styles.css` (look), `script.js` (menu, garland calculator, photo viewer), `assets/` (logos and photos).

## Edit prices

Open `index.html` and search for the section you want:

- **Packages**: `<section ... id="packages">`. Each card has `<p class="pkg__price"><span>Starting at</span> $350 &amp; up</p>`. Change the number.
- **Add-ons**: `<section ... id="add-ons">`. Each row is `<li><span class="addons__name">...</span><span class="addons__price">$55 each</span></li>`.
- **Delivery notice**: `<p class="note note--fee">` appears under the packages and the add-ons.
- **Garland rate** ($22 per ft): in `script.js`, the rate is used for the live total; also update the text in `<p class="calc__note">` in `index.html` (including the "ex: 6 ft = $132" example).

Write `&amp;` for an ampersand (&) inside the HTML.

## Add or replace gallery photos

1. Resize the photo so its longest side is 1400px or less and save it as `.webp` (for example with squoosh.app). Put it in `assets/photos/`.
2. In `index.html`, find `<section ... id="gallery">`. Copy an existing `<li>...</li>` and change the file name (in `data-full` and `src`), the `width` and `height`, and the alt text (in both `data-alt` and `alt`). Describe what is in the photo in one sentence, for people who use screen readers.
3. To replace a photo, save the new one under the same file name, or change the file name in that `<li>`.

## Put it online for free (GitHub Pages)

1. Create a GitHub account and a new repository, then upload the contents of this folder (or the whole project).
2. In the repository open **Settings > Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, pick your branch (usually `main`) and the folder: **/ (root)** if `index.html` is at the top of the repository, or **/site** if it is inside a `site` folder. (GitHub only offers root or `/docs`; if `/site` is not listed, move these files to the repository root or into `docs`.)
4. Save. After a minute or two GitHub shows the web address of your site.

The live address is set to `https://carlos-e-ibarra.github.io/websites/creations-by-marcy/`: it appears in the canonical link, `og:url`, `og:image`, `twitter:image` and the JSON-LD `url`/`image`. The share-preview image is `assets/og-image.jpg` (1200×630). If the site moves to its own domain, replace that address in those places in `index.html`.

## A note about photos with licensed characters

Some gallery photos show cartoon or movie characters (Disney, the Grinch and similar). Rights holders sometimes send takedown requests for images like these. Whether to keep them is the owner's choice; to remove one, delete its `<li>` from the gallery.

## Contact facts used on the site

- Instagram DM (main way to book): https://ig.me/m/creationsbymarcy
- Instagram: @creationsbymarcy (her only Instagram; @balloonsbymarcy is not hers)
- Facebook: Marcelle Ulloa
- Phone / text: (619) 450-9397
- Email: Creatormarcy@gmail.com
- Area: San Diego, Oceanside & Vista
- A non-refundable deposit is required to book; delivery and pickup are extra, based on event location.
