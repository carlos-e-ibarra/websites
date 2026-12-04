// Pocock Loop in-page checks (no Node needed). Paste whole file into javascript_tool at 1280 and 390 wide.
(async () => {
  // Creations By Marcy v2. Facts from brief.md, rules from checklist.md v2. Paste into the page via javascript_tool.
  const CONFIG = {
    mustContain: ["Creations By Marcy", "Balloon backdrops for all your event needs", "San Diego, Oceanside & Vista",
      "Starting at", "$350 & up", "$500 & up", "$625 & up",
      "Starting prices. Final pricing depends on your event details, design, customizations and location.",
      "$55", "$45", "$20", "$550 & up", "$485 & up", "$125 & up", "$150 & up", "$22", "6 ft = $132",
      "Delivery & Pickup Fee Not Included", "(619) 450-9397", "Creatormarcy@gmail.com", "Marcelle Ulloa"],
    mustNotContain: ["testimonial", "Testimonial", "years of experience", "5 stars", "100%", "Lorem"],
    fonts: ["Playfair Display", "DM Sans"],
    colors: ["#1C0F16","#FFFFFF","#FFFBF7","#FFF4F8","#FDE4EF","#D6336C","#F4A6C6","#6E4A5C"].map(h => `rgb(${parseInt(h.slice(1,3),16)},${parseInt(h.slice(3,5),16)},${parseInt(h.slice(5,7),16)})`),
    maxRadiusPx: null,
    maxFontSizes: 14,
    require: [
      { sel: "#gallery .gal li", min: 17 },
      { sel: "a[href='https://ig.me/m/creationsbymarcy']", min: 2 },
      { sel: "a[href='sms:+16194509397']" }, { sel: "a[href='tel:+16194509397']" }, { sel: "a[href='mailto:Creatormarcy@gmail.com']" },
      { sel: "a[href='https://www.instagram.com/creationsbymarcy/']" },
      // 07
      { sel: ".hero .arch img" }, { sel: ".hero h1 em, .hero h1 i" },
      { sel: ".ticker" },
      // 08
      { sel: "#packages .arch img", min: 3 }, { sel: "#packages .eyebrow" }, { sel: "#add-ons .eyebrow" },
      // 09
      { sel: "#book a[href='https://ig.me/m/creationsbymarcy']" }, { sel: "#book h2 em, #book h2 i, #book .book__title em" },
      { sel: "#policies .eyebrow" }, { text: "non-refundable deposit" }
    ]
  };
  const f = [];
  // 11 extras: every portfolio img has an AVIF <source> with ≥2 widths; lightbox targets exist.
  document.querySelectorAll("img[src*='assets/photos/']").forEach(i => { const s = i.closest('picture') && i.closest('picture').querySelector('source[type="image/avif"]');
    const n = s ? (s.getAttribute('srcset') || '').split(',').filter(x => /\d+w/.test(x)).length : 0; if (n < 2) f.push(`no avif srcset ≥2 widths: ${i.getAttribute('src')}`); });
  document.querySelectorAll('.gal__btn[data-full]').forEach(b => { if (!/\.avif$/.test(b.dataset.full)) f.push(`lightbox not sharp export: ${b.dataset.full}`); });
  // 10 extras: [data-reveal] fade-ups gated on html.js (content visible without JS); every photo arch has the hero finish.
  { const rv = document.querySelectorAll('[data-reveal]'); if (rv.length < 8) f.push(`reveal elements ${rv.length} (need ≥8 [data-reveal])`);
    const st = document.createElement('style'); st.textContent = '*,*::before,*::after{transition:none!important;animation-play-state:paused!important}'; document.head.appendChild(st);
    const hadJs = document.documentElement.classList.contains('js'); document.documentElement.classList.remove('js');
    const hid = [...rv].filter(e => parseFloat(getComputedStyle(e).opacity) < 0.99 || getComputedStyle(e).visibility === 'hidden');
    if (hid.length) f.push(`without JS ${hid.length} reveal elements hidden`);
    if (hadJs) document.documentElement.classList.add('js'); st.remove();
    document.querySelectorAll('.arch').forEach(a => { if (!a.querySelector('img')) return; const cs = getComputedStyle(a), af = getComputedStyle(a, '::after');
      const nm = (a.className + '').slice(0, 30);
      if (cs.boxShadow === 'none') f.push(`arch without soft shadow: ${nm}`); else if ((cs.boxShadow.match(/rgba?\(/g) || []).length > 1) f.push(`arch has >1 shadow layer: ${nm}`);
      if (af.content === 'none' || !(parseFloat(af.borderTopWidth) > 0)) f.push(`arch missing inset outline: ${nm}`); }); }
  // 09 extras: arch-topped slides, ~2.5 visible on desktop, ≥5s auto-advance timer, Next scrolls, lightbox opens.
  { const sl = document.querySelector('#gallery .gal__btn'); const tr = document.querySelector('#gallery .gal');
    if (sl) { const r = parseFloat(getComputedStyle(sl).borderTopLeftRadius); if (r < sl.getBoundingClientRect().width / 2 - 1) f.push(`gallery slide top radius ${r}px (want arch ≥ half width)`); }
    if (tr && sl && innerWidth >= 900) { const vis = tr.clientWidth / sl.closest('li').getBoundingClientRect().width; if (vis < 2.1 || vis > 3) f.push(`desktop slides visible ${vis.toFixed(2)} (want ~2.5)`); }
    const nx = [...document.querySelectorAll('#gallery button')].find(b => /next/i.test(b.getAttribute('aria-label') || ''));
    if (!nx) f.push('gallery Next button missing'); }
  if (!/non-refundable deposit/i.test(document.body.innerText)) f.push('policy: non-refundable deposit missing');
  // 08 extras: calculator still computes; package prices set in Playfair + rose; generous section padding.
  { const gi = document.getElementById('garland-ft'), go = document.getElementById('garland-total');
    if (!gi || !go) f.push('garland calculator missing'); else { const v = gi.value; gi.value = '10'; gi.dispatchEvent(new Event('input', { bubbles: true })); if (!/\$220/.test(go.textContent)) f.push(`calculator 10 ft gave "${go.textContent}" (want $220)`); gi.value = v; gi.dispatchEvent(new Event('input', { bubbles: true })); } }
  document.querySelectorAll('#packages [class*="price"]').forEach(p => { const c = getComputedStyle(p); if (/\$\d/.test(p.textContent) && p.children.length === 0 && !/Playfair/.test(c.fontFamily)) f.push(`package price not in Playfair: ${p.textContent.trim()}`); });
  ['packages', 'add-ons'].forEach(id => { const s = document.getElementById(id); if (s) { const pt = parseFloat(getComputedStyle(s).paddingTop); const need = innerWidth >= 900 ? 120 : 64; if (pt < need) f.push(`#${id} padding-top ${pt}px (need ≥${need})`); } });
  // 07 extras: one h1, logo in nav only, slow ticker, no Bricolage anywhere in CSS.
  if (document.querySelectorAll('h1').length !== 1) f.push(`h1 count ${document.querySelectorAll('h1').length} (need 1)`);
if (document.querySelector(".hero img[src*='wordmark']")) f.push('logo inside hero (decision: nav only)');  const nl = document.querySelector("header img[src*='wordmark']"); const nr = nl && nl.getBoundingClientRect(); const ncs = nl && getComputedStyle(nl);  if (!nl || nr.width < 120 || ncs.visibility === 'hidden' || parseFloat(ncs.opacity) < 0.9 || nr.top > 120) f.push(`nav logo missing/hidden/small at top (w=${nr ? Math.round(nr.width) : 0})`);
  const tk = document.querySelector('.ticker');
  if (tk) { const items = tk.querySelectorAll('li, span.ticker__item'); if (items.length < 5) f.push(`ticker items ${items.length} (need 5+)`);
    const anim = [...tk.querySelectorAll('*')].map(e => getComputedStyle(e)).find(c => c.animationName !== 'none');
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches && (!anim || parseFloat(anim.animationDuration) < 25)) f.push(`ticker animation missing or <25s`); }
  if ([...document.styleSheets].some(s => { try { return [...s.cssRules].some(r => /Bricolage/.test(r.cssText)); } catch { return false; } })) f.push('Bricolage still referenced in CSS');
  const txt = document.body.innerText;
  const visible = e => e.offsetParent !== null || getComputedStyle(e).position === 'fixed';
  for (const r of CONFIG.require) {
    if (r.sel) {
      const m = [...document.querySelectorAll(r.sel)].filter(visible).filter(e => !r.text || e.innerText.includes(r.text));
      if (m.length < (r.min || 1)) f.push(`require: ${r.sel}${r.text ? ` "${r.text}"` : ''} (found ${m.length}, need ${r.min || 1})`);
    } else if (r.text && !txt.includes(r.text)) f.push(`require text: ${r.text}`);
  }
  CONFIG.mustContain.forEach(s => { if (!txt.includes(s)) f.push(`missing text: ${s}`); });
  CONFIG.mustNotContain.forEach(s => { if (txt.includes(s)) f.push(`forbidden text present: ${s}`); });

  const els = [...document.querySelectorAll('body *')].filter(visible);
  const fams = new Set(), faces = new Set(), sizes = new Set(), badColor = new Set(), round = [];
  const norm = c => c.replace(/\s+/g, '').replace(/^rgba\((\d+,\d+,\d+),[^)]*\)$/, 'rgb($1)');
  const allowed = new Set(CONFIG.colors.map(norm));
  for (const e of els) {
    const cs = getComputedStyle(e);
    const hasText = [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
    if (hasText) {
      const fam = cs.fontFamily.split(',')[0].replace(/["']/g, '').trim();
      fams.add(fam); sizes.add(cs.fontSize);
      faces.add(`${cs.fontStyle} ${cs.fontWeight} 16px "${fam}"`);
    }
    if (allowed.size) {
      [hasText && cs.color, cs.backgroundColor, parseFloat(cs.borderTopWidth) && cs.borderTopColor]
        .filter(c => c && !/rgba\(.*,\s*0\)$/.test(c) && c !== 'transparent')
        .forEach(c => { if (!allowed.has(norm(c))) badColor.add(c); });
    }
    if (CONFIG.maxRadiusPx != null && parseFloat(cs.borderTopLeftRadius) > CONFIG.maxRadiusPx && !e.closest('svg'))
      round.push(`${e.tagName.toLowerCase()}.${[...e.classList].join('.')} r=${cs.borderTopLeftRadius}`);
  }
  if (CONFIG.fonts.length) [...fams].filter(x => !CONFIG.fonts.includes(x)).forEach(x => f.push(`font not allowed: ${x}`));
  if (CONFIG.maxFontSizes && sizes.size > CONFIG.maxFontSizes) f.push(`${sizes.size} font sizes (max ${CONFIG.maxFontSizes})`);
  badColor.forEach(c => f.push(`colour off-palette: ${c}`));
  round.slice(0, 5).forEach(r => f.push(`rounded: ${r}`));

  // Fallback glyphs: text set in a face (family + weight + style) that never loaded.
  await document.fonts.ready;
  for (const face of faces) if (!/serif"$|sans-serif"$|monospace"$|system-ui"$/.test(face) && !document.fonts.check(face)) f.push(`font face not loaded: ${face.replace(' 16px', '')}`);

  // Links and anchors.
  document.querySelectorAll('a[href^="#"]').forEach(a => { const id = a.getAttribute('href').slice(1); if (id && !document.getElementById(id)) f.push(`dead anchor: #${id}`); });
  document.querySelectorAll('a[href=""], a:not([href])').forEach(a => { if (a.innerText.trim()) f.push(`link without href: ${a.innerText.trim().slice(0, 30)}`); });

  // Images.
  document.querySelectorAll('img').forEach(i => { if (i.complete && i.getAttribute('src') && i.naturalWidth === 0) f.push(`broken image: ${i.getAttribute('src')}`); if (!i.hasAttribute('alt')) f.push(`img missing alt: ${i.getAttribute('src')}`); });

  // Horizontal overflow. Phase 5 runs the whole script at desktop and again at 390px (resize_window).
  { const y = scrollY; scrollTo(9999, y); const hx = scrollX; scrollTo(0, y); if (hx > 0) f.push(`horizontal page scroll: ${hx}px`); }

  // Duplicate content (e.g. the same email printed twice). Buttons, links and nav labels are allowed to repeat.
  const seen = {}; els.forEach(e => { if (e.children.length === 0 && !e.closest('a,button,nav,label,th,dt')) { const t = e.innerText && e.innerText.trim(); if (t && t.length > 12) seen[t] = (seen[t] || 0) + 1; } });
  Object.entries(seen).filter(([, n]) => n > 2).slice(0, 5).forEach(([t, n]) => f.push(`repeated ${n}x (check it's intended): ${t.slice(0, 40)}`));

  return { pass: f.length === 0, fonts: [...fams], fontSizes: sizes.size, failures: f };
})();
// Console errors: read separately with read_console_messages (onlyErrors) — a script can't see past errors.
