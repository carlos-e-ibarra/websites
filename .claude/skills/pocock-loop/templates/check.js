// pocock-loop feedback loop template. Copy into the run folder, then fill the CONFIG block from brief.md + checklist.md.
// Usage: node check.js <issueNumber>   (runs checks for issues 1..N). SITE=/path/to/site overrides the served folder.
// Writes renders to run/renders/ at scale 0.5 and prints PASS or a list of failures.
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');

const ISSUE = parseInt(process.argv[2] || '1', 10);
const SITE = process.env.SITE || path.join(__dirname, '..');
const OUT = path.join(__dirname, 'renders');

// ===== CONFIG: fill from brief.md and checklist.md =====
const PALETTE = ['#000000', '#FFFFFF'];          // every allowed colour (hex); text, backgrounds and borders are checked within ±6
const FONTS = ['Display Font', 'Body Font'];       // exact CSS family names that must load and be the only live-text fonts
const RADII = [0, 8, 16];                          // allowed border radii in px (fully round shapes always pass)
const ALLOWED_PRICES = [];                         // every $ amount allowed to appear on the page (integers); [] = no prices allowed

// Protected content per issue. Checks accumulate: issue N also checks 1..N-1.
const BY_ISSUE = {
  1: { text: ['Business Name'], hrefs: ['tel:+10000000000'] },       // verbatim strings, exact href values
  2: { text: [], hrefs: [] },
  3: { text: [], hrefs: [], minImages: 0 },                           // minImages: required <img> count (plus one for a logo)
  4: { text: [], hrefs: [], head: true },                             // head: check title/meta/og:image/favicon/JSON-LD
};
// Section spacing minimums (px): mobile < 500px wide, desktop otherwise. JSON-LD check expects LocalBusiness + a phone; edit below if not.
// =========================================================

function serve() {
  const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png',
                  '.webp': 'image/webp', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.json': 'application/json' };
  return new Promise(res => {
    const s = http.createServer((q, r) => {
      let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
      const f = path.join(SITE, p);
      if (!f.startsWith(SITE) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
      r.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
    }).listen(0, () => res(s));
  });
}

const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const PAL = PALETTE.map(hex);

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const server = await serve(); const url = `http://localhost:${server.address().port}/`;
  const browser = await chromium.launch(); const fails = [];
  const want = { text: [], hrefs: [], minImages: 0, head: false };
  for (let i = 1; i <= ISSUE; i++) { const c = BY_ISSUE[i] || {}; want.text.push(...(c.text || [])); want.hrefs.push(...(c.hrefs || []));
    if (c.minImages) want.minImages = c.minImages; if (c.head) want.head = true; }

  for (const [vp, w, h] of [['mobile', 390, 844], ['desktop', 1280, 800]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 0.5 });
    const errs = [];
    page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    page.on('pageerror', e => errs.push(String(e)));
    page.on('requestfailed', r => errs.push('request failed: ' + r.url()));
    page.on('response', r => { if (r.status() >= 400) errs.push(`HTTP ${r.status()}: ${r.url()}`); });
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.screenshot({ path: `${OUT}/${vp}-fold.png` });
    // scroll to trigger lazy loading
    const H = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < H; y += h / 2) { await page.evaluate(v => window.scrollTo(0, v), y); await page.waitForTimeout(80); }
    await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(400);
    // carousels scroll sideways, so vertical scrolling never loads their lazy images: force them, then wait
    await page.evaluate(() => Promise.all([...document.images].map(i => { i.loading = 'eager';
      return i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; setTimeout(r, 5000); }); })));
    await page.screenshot({ path: `${OUT}/${vp}-full.png`, fullPage: true });

    const r = await page.evaluate(({ FONTS }) => {
      const out = {};
      out.overflow = document.documentElement.scrollWidth - window.innerWidth;
      out.text = document.body.innerText;
      out.hrefs = [...document.querySelectorAll('a[href]')].map(a => a.getAttribute('href'));
      out.h1 = document.querySelectorAll('h1').length;
      out.fonts = FONTS.map(f => [f, document.fonts.check(`16px "${f}"`) && [...document.fonts].some(ff => ff.family.replace(/"/g, '') === f && ff.status === 'loaded')]);
      const imgs = [...document.images];
      out.imgCount = imgs.length;
      out.brokenImgs = imgs.filter(i => !(i.complete && i.naturalWidth > 0)).map(i => i.getAttribute('src'));
      out.noAlt = imgs.filter(i => !i.hasAttribute('alt')).map(i => i.getAttribute('src'));
      const colors = new Set(), radii = [], families = new Set();
      for (const el of document.querySelectorAll('body *')) {
        const cs = getComputedStyle(el);
        if (cs.display === 'none' || cs.visibility === 'hidden') continue;
        const rect = el.getBoundingClientRect(); if (!rect.width || !rect.height) continue;
        const tag = el.tagName.toLowerCase();
        if (el.childNodes.length && [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) {
          colors.add(cs.color + '|color|' + tag); families.add(cs.fontFamily.split(',')[0].replace(/["']/g, '').trim());
        }
        if (cs.backgroundColor !== 'rgba(0, 0, 0, 0)') colors.add(cs.backgroundColor + '|bg|' + tag);
        if (parseFloat(cs.borderTopWidth) > 0 && cs.borderTopStyle !== 'none') colors.add(cs.borderTopColor + '|border|' + tag);
        const rad = parseFloat(cs.borderTopLeftRadius);
        if (rad > 0) radii.push([rad, Math.min(rect.width, rect.height), tag + (el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : ''), cs.borderTopLeftRadius]);
      }
      out.colors = [...colors]; out.radii = radii; out.families = [...families];
      const tl = [...document.querySelectorAll('a,button,input,select,summary')].filter(e => { const b = e.getBoundingClientRect(); return b.width && b.height; });
      out.smallTargets = window.innerWidth < 500 ? tl.filter(e => e.getBoundingClientRect().height < 44 && !e.closest('p')).map(e => (e.innerText || e.getAttribute('aria-label') || e.tagName).trim().slice(0, 30)) : [];
      out.gaps = [...document.querySelectorAll('section[id]')].map(s => { const h = s.querySelector('h2,h1'), p = s.previousElementSibling;
        return h && p ? [s.id, Math.round(h.getBoundingClientRect().top - p.getBoundingClientRect().bottom)] : null; }).filter(Boolean);
      const lum = c => { const m = c.match(/[\d.]+/g).map(Number).slice(0, 3).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * m[0] + .7152 * m[1] + .0722 * m[2]; };
      const bgOf = el => { while (el) { const b = getComputedStyle(el).backgroundColor; if (b && !/rgba\(0, 0, 0, 0\)|transparent/.test(b)) return b; el = el.parentElement; } return 'rgb(255, 255, 255)'; };
      out.lowContrast = [...document.querySelectorAll('body *')].filter(e => [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) && e.getBoundingClientRect().width)
        .map(e => { const cs = getComputedStyle(e); const L1 = lum(cs.color), L2 = lum(bgOf(e)); const ratio = (Math.max(L1, L2) + .05) / (Math.min(L1, L2) + .05);
          const large = parseFloat(cs.fontSize) >= 24 || (parseFloat(cs.fontSize) >= 18.66 && +cs.fontWeight >= 700); return [e.innerText.trim().slice(0, 25), ratio, large]; })
        .filter(([, r, large]) => r < (large ? 3 : 4.5)).map(([t, r]) => `${t} (${r.toFixed(2)})`);
      out.head = { title: document.title, desc: !!document.querySelector('meta[name=description]'), og: !!document.querySelector('meta[property="og:image"]'),
                   icon: !!document.querySelector('link[rel*=icon]'), ld: [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => s.textContent) };
      return out;
    }, { FONTS });

    const P = `[${vp}]`;
    if (errs.length) fails.push(`${P} console/network errors: ${[...new Set(errs)].slice(0, 5).join(' | ')}`);
    if (r.overflow > 0) fails.push(`${P} horizontal overflow by ${r.overflow}px`);
    if (r.h1 !== 1) fails.push(`${P} expected exactly 1 <h1>, found ${r.h1}`);
    for (const t of want.text) if (!r.text.includes(t)) fails.push(`${P} missing protected text: "${t}"`);
    for (const hr of want.hrefs) if (!r.hrefs.includes(hr)) fails.push(`${P} missing link href="${hr}"`);
    for (const [f, ok] of r.fonts) if (!ok) fails.push(`${P} font not loaded: ${f}`);
    const badFam = r.families.filter(f => !FONTS.includes(f)); if (badFam.length) fails.push(`${P} text uses fonts outside system: ${badFam.join(', ')}`);
    if (r.brokenImgs.length) fails.push(`${P} broken images: ${r.brokenImgs.slice(0, 5).join(', ')}`);
    if (r.noAlt.length) fails.push(`${P} images without alt: ${r.noAlt.slice(0, 5).join(', ')}`);
    if (want.minImages && r.imgCount < want.minImages + 1) fails.push(`${P} expected >= ${want.minImages} photos + logo, found ${r.imgCount} <img>`);
    const prices = [...r.text.matchAll(/\$(\d+)/g)].map(m => +m[1]);
    const badP = [...new Set(prices.filter(p => !ALLOWED_PRICES.includes(p)))]; if (badP.length) fails.push(`${P} prices not in brief: ${badP.map(p => '$' + p).join(', ')}`);
    const offPal = [];
    for (const c of r.colors) {
      const [col, kind, tag] = c.split('|'); const m = col.match(/rgba?\(([\d.]+), ([\d.]+), ([\d.]+)(?:, ([\d.]+))?\)/); if (!m) continue;
      if (m[4] !== undefined && +m[4] === 0) continue;
      const rgb = [+m[1], +m[2], +m[3]];
      if (!PAL.some(p => p.every((v, i) => Math.abs(v - rgb[i]) <= 6))) offPal.push(`${col} (${kind} on <${tag}>)`);
    }
    if (offPal.length) fails.push(`${P} colors outside palette: ${[...new Set(offPal)].slice(0, 6).join('; ')}`);
    const badR = r.radii.filter(([rad, side, , raw]) => !(RADII.includes(Math.round(rad)) || rad >= side / 2 - 1 || rad >= 999 || raw.includes('%') && parseFloat(raw) >= 50));
    if (badR.length) fails.push(`${P} radius outside scale (0/8/16/round): ${[...new Set(badR.map(b => b[2] + '=' + b[3]))].slice(0, 6).join(', ')}`);
    const minGap = w < 500 ? 64 : 96; const tight = r.gaps.filter(([, g]) => g < minGap);
    if (tight.length) fails.push(`${P} section spacing < ${minGap}px before: ${tight.map(t => t.join('=')).join(', ')}`);
    if (r.lowContrast.length) fails.push(`${P} text below WCAG AA contrast: ${[...new Set(r.lowContrast)].slice(0, 6).join(' | ')}`);
    if (r.smallTargets.length) fails.push(`${P} tap targets < 44px tall: ${[...new Set(r.smallTargets)].slice(0, 6).join(' | ')}`);
    if (want.head && vp === 'desktop') {
      const hd = r.head;
      if (!hd.title.includes(BY_ISSUE[1].text[0])) fails.push(`[head] <title> must include "${BY_ISSUE[1].text[0]}"`);
      if (!hd.desc) fails.push('[head] missing meta description'); if (!hd.og) fails.push('[head] missing og:image'); if (!hd.icon) fails.push('[head] missing favicon');
      const ld = hd.ld.join(' '); if (!/LocalBusiness/.test(ld) || !/telephone/.test(ld)) fails.push('[head] missing LocalBusiness JSON-LD with phone');
      try { hd.ld.forEach(s => JSON.parse(s)); } catch (e) { fails.push('[head] JSON-LD does not parse'); }
    }
    await page.close();
  }
  await browser.close(); server.close();
  if (fails.length) { console.log(`FAIL (${fails.length})\n- ` + fails.join('\n- ')); process.exit(1); }
  console.log(`PASS: all checks for issues 1..${ISSUE}. Renders in renders/`);
})();
