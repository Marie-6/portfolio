// Records a real playthrough of Pigeons in New York with Playwright.
// The script plays with the game's one real control (Space); it reads page state only to decide when to press.
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const url = process.argv[2] || 'https://marie-6.github.io/fun-games/pigeons-in-new-york/';
const seconds = +(process.argv[3] || 75);
const out = path.resolve('out', 'pigeons-' + Date.now());
fs.mkdirSync(out, { recursive: true });
const viewport = { width: 1280, height: 800 };
const report = { project: url, viewport, input: 'Keyboard Space only, Medium mode; a read-only probe line exposes game state so the script can decide when to press', checks: [], errors: [], log: [] };

const browser = await chromium.launch({args:['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--enable-gpu-rasterization','--force-device-scale-factor=2','--hide-scrollbars']});
const context = await browser.newContext({ viewport, deviceScaleFactor: 2 });
const page = await context.newPage();
const cdp = await context.newCDPSession(page); fs.mkdirSync(path.join(out,'frames'),{recursive:true}); const frames=[]; let fn=0, cap=true;
cdp.on('Page.screencastFrame', ({data,metadata,sessionId}) => { cdp.send('Page.screencastFrameAck',{sessionId}).catch(()=>{}); if(!cap)return; const f=String(++fn).padStart(5,'0')+'.jpg'; fs.writeFile(path.join(out,'frames',f),Buffer.from(data,'base64'),()=>{}); frames.push([f,metadata.timestamp]); });
await cdp.send('Page.startScreencast',{format:'jpeg',quality:92,maxWidth:viewport.width*2,maxHeight:viewport.height*2,everyNthFrame:1});
// Read-only probe: append one line inside the game's closure that exposes its state for reading. Game logic is untouched.
await page.route('**/pigeons-in-new-york/sketch.js', async route => {
  const res = await route.fetch(); let body = await res.text();
  const i = body.lastIndexOf('})();');
  body = body.slice(0, i) + 'window.__probe = () => ({ state, P, strips, ROW, LV, WALK, score, lives, curDistrict });\n' + body.slice(i);
  await route.fulfill({ response: res, body });
});
page.on('pageerror', e => report.errors.push(String(e)));
const t0 = Date.now();
try {
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.click('.mode[data-level="medium"]');
  await page.waitForTimeout(1200); // title screen visible at the start of the take
  await page.screenshot({ path: path.join(out, '01-title.png') });
  report.log.push(['start', (Date.now() - t0) / 1000]);
  await page.click('#startBtn', { force: true });
  await page.waitForFunction(() => window.__probe().state === 'play');
  report.checks.push({ name: 'Start begins play', pass: true });

  let holding = false, shots = 0, last = {};
  const end = Date.now() + seconds * 1000;
  while (Date.now() < end) {
    const d = await page.evaluate(() => {
      const { state, P, strips, ROW, LV, WALK, score, lives } = window.__probe();
      if (state !== 'play') return { st: state };
      const px = P.x, py = ROW - 6, r = (LV.hit || 9) + 5;
      let danger = false, inLane = false, bus = false;
      for (const s of strips) {
        if (s.type !== 'road') continue;
        for (const ln of s.lanes) {
          if (ln.x + ln.w + 8 < px || ln.x > px + 170) continue;
          const here = px > ln.x - 8 && px < ln.x + ln.w + 8;
          const tIn = Math.max(0, (ln.x - 10 - px) / WALK), tOut = Math.max(0, (ln.x + ln.w + 12 - px) / WALK) + 0.15;
          for (const v of ln.vehicles) {
            for (let t = tIn; t <= tOut; t += 0.05) {
              const y = v.y + ln.dir * ln.speed * t;
              if (Math.abs(y - py) < v.len / 2 + r) { danger = true; if (here) { inLane = true; if (v.kind === 'bus') bus = true; } break; }
            }
          }
        }
      }
      return { st: state, mode: P.mode, danger, inLane, bus, stamina: P.stamina, score, lives };
    });
    if (d.st === 'over') {
      report.log.push(['gameover', (Date.now() - t0) / 1000, d]);
      await page.waitForTimeout(1500);
      await page.keyboard.press('Space');
      continue;
    }
    if (d.st !== 'play') { await page.waitForTimeout(50); continue; }
    if (holding) {
      if (!d.danger || d.stamina < 6) { await page.keyboard.up('Space'); holding = false; }
    } else if (d.danger && d.inLane && d.bus) {
      if (d.mode === 'stop') await page.keyboard.press('Space'); // a bus can't be flown over: hurry across
    } else if (d.danger && d.inLane && d.stamina > 20 && d.mode !== 'hit') {
      await page.keyboard.down('Space'); holding = true; // hold = fly over the traffic
    } else if (d.danger && d.mode === 'walk') {
      await page.keyboard.press('Space'); // tap = stop
    } else if (!d.danger && d.mode === 'stop') {
      await page.keyboard.press('Space'); // tap = walk on
    }
    const ts = +((Date.now() - t0) / 1000).toFixed(1);
    if (d.score !== last.score || d.lives !== last.lives || (d.mode === 'fly') !== last.fly) { report.log.push([ts, 'streets', d.score, 'lives', d.lives, d.mode]); last = { score: d.score, lives: d.lives, fly: d.mode === 'fly' }; }
    if (shots < 2 && d.score >= (shots + 1) * 3) {
      shots++; await page.screenshot({ path: path.join(out, `0${shots + 1}-play.png`) });
    }
    await page.waitForTimeout(30);
  }
  const fin = await page.evaluate(() => { const g = window.__probe(); return { state: g.state, score: g.score, lives: g.lives, district: g.curDistrict?.name }; });
  report.final = fin;
} catch (e) {
  report.errors.push(String(e));
} finally {
  report.seconds = (Date.now() - t0) / 1000;
  cap=false; await cdp.send('Page.stopScreencast').catch(()=>{}); await new Promise(r=>setTimeout(r,500));
  { let l='ffconcat version 1.0\n'; frames.forEach(([f,t],i)=>{l+=`file 'frames/${f}'\nduration ${(i+1<frames.length?Math.max(.001,frames[i+1][1]-t):.5).toFixed(4)}\n`}); l+=`file 'frames/${frames.at(-1)[0]}'\n`; fs.writeFileSync(path.join(out,'frames.ffconcat'),l); report.frames=frames.length; report.t0=frames[0][1]; report.span=frames.at(-1)[1]-frames[0][1]; }
  await context.close();
  await browser.close();
  fs.writeFileSync(path.join(out, 'report.json'), JSON.stringify(report, null, 2));
  console.log(out);
  console.log(JSON.stringify({ final: report.final, errors: report.errors, log: report.log }, null, 1));
}
