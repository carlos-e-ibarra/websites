const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  for (const [name, w, h] of [['desktop',1280,800],['mobile',390,844]]) {
    const p = await b.newPage({ viewport:{width:w,height:h}, deviceScaleFactor:1, userAgent:'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36' });
    await p.goto('https://www.glossier.com/', { waitUntil:'domcontentloaded', timeout:45000 });
    await p.waitForTimeout(4000); for (let y=0;y<4000;y+=400){await p.evaluate(v=>window.scrollTo(0,v),y);await p.waitForTimeout(250);} await p.evaluate(()=>window.scrollTo(0,0)); await p.waitForTimeout(2500);
    // dismiss popups
    for (const sel of ['button[aria-label*="lose"]','button:has-text("Accept")','[aria-label="Close"]']) { try { await p.click(sel,{timeout:1500}); } catch {} }
    await p.screenshot({ path:`bar-captures/glossier-${name}-top.png` });
    await p.evaluate(()=>window.scrollTo(0, window.innerHeight*1.5)); await p.waitForTimeout(1500);
    await p.screenshot({ path:`bar-captures/glossier-${name}-mid.png` });
    await p.close();
  }
  await b.close();
})();
