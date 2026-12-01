// node run/section-shots.js <selector,...> <prefix>  -> run/renders/<prefix>-<vp>.png (element shots, scale 0.5)
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const [sels, prefix] = [process.argv[2].split(','), process.argv[3]]; const S = process.env.SITE || path.join(__dirname, '..');
const T = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png' };
const srv = http.createServer((q, r) => { let p = q.url.split('?')[0]; if (p.endsWith('/')) p += 'index.html'; const f = path.join(S, p);
  if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': T[path.extname(f)] || 'application/octet-stream' }); r.end(fs.readFileSync(f)); })
.listen(0, async () => { const b = await chromium.launch();
  for (const [vp, w] of [['mobile', 390], ['desktop', 1280]]) { const pg = await b.newPage({ viewport: { width: w, height: 900 }, deviceScaleFactor: 0.5 });
    await pg.goto(`http://localhost:${srv.address().port}/`, { waitUntil: 'networkidle' });
    const H = await pg.evaluate(() => document.body.scrollHeight); for (let y = 0; y < H; y += 450) { await pg.evaluate(v => scrollTo(0, v), y); await pg.waitForTimeout(60); }
    await pg.addStyleTag({ content: 'header,.nav,[class*=nav]{position:static !important}' });
    const box = await pg.evaluate(sels => { const els = sels.map(s => document.querySelector(s)).filter(Boolean); const rs = els.map(e => e.getBoundingClientRect());
      return { y: Math.min(...rs.map(r => r.top)) + scrollY, h: Math.max(...rs.map(r => r.bottom)) - Math.min(...rs.map(r => r.top)) }; }, sels);
    await pg.screenshot({ path: path.join(__dirname, 'renders', `${prefix}-${vp}.png`), fullPage: true, clip: { x: 0, y: box.y, width: w, height: box.h } }); }
  await b.close(); srv.close(); });
