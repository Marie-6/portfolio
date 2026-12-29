// Records a real playthrough of Off The Table with Playwright, using the mouse mode.
// Hold the button = paw out; sweep = push; release = act innocent; M = meow.
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const url = process.argv[2] || 'https://marie-6.github.io/fun-games/off-the-table/';
const seconds = +(process.argv[3] || 70);
const out = path.resolve('out', 'cat-' + Date.now());
fs.mkdirSync(out, { recursive: true });
const viewport = { width: 1280, height: 800 };
const report = { project: url, viewport, input: 'Fullscreen request stubbed (headless); mouse mode (hold, sweep, release) and M key; reads the page-level game state S to decide when to swipe or freeze', checks: [], errors: [], log: [] };

const browser = await chromium.launch({args:['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--enable-gpu-rasterization','--force-device-scale-factor=2','--hide-scrollbars']});
const context = await browser.newContext({ viewport, deviceScaleFactor: 2 });
const page = await context.newPage();
const cdp = await context.newCDPSession(page); fs.mkdirSync(path.join(out,'frames'),{recursive:true}); const frames=[]; let fn=0, cap=true;
cdp.on('Page.screencastFrame', ({data,metadata,sessionId}) => { cdp.send('Page.screencastFrameAck',{sessionId}).catch(()=>{}); if(!cap)return; const f=String(++fn).padStart(5,'0')+'.jpg'; fs.writeFile(path.join(out,'frames',f),Buffer.from(data,'base64'),()=>{}); frames.push([f,metadata.timestamp]); });
await cdp.send('Page.startScreencast',{format:'jpeg',quality:92,maxWidth:viewport.width*2,maxHeight:viewport.height*2,everyNthFrame:1});
// Headless Chromium cannot show full screen; the game asks for it on "Be a cat", so let that request do nothing.
await page.addInitScript(() => { Element.prototype.requestFullscreen = () => Promise.resolve(); Element.prototype.webkitRequestFullscreen = () => {}; });
page.on('pageerror', e => report.errors.push(String(e)));
const t0 = Date.now();
const W = 900, TL = 140, TR = 700, TY = 330;
let rect;
const at = (x, y) => [rect.x + x * rect.width / W, rect.y + y * rect.height / 560];
const game = () => page.evaluate(() => ({ phase: S.phase, owner: S.owner.s, score: S.score, level: S.level, strikes: S.strikes,
  objs: S.objs.filter(o => o.delay <= 0).map(o => o.x), falling: S.falling.length }));
let down = false;
async function release() { if (down) { await page.mouse.up(); down = false; } }
async function safe() { const g = await game(); if (g.owner !== 'away' || g.phase !== 'play') { await release(); return false; } return true; }

try {
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(out, '01-menu.png') });
  await page.click('#oB');
  await page.waitForFunction(() => S && S.phase === 'play');
  rect = await page.evaluate(() => { const r = document.getElementById('c').getBoundingClientRect(); return { x: r.left, y: r.top, width: r.width, height: r.height }; });
  report.canvas = rect;
  report.checks.push({ name: '"Be a cat" starts play', pass: true });
  let shots = 1, meowed = false;
  const end = Date.now() + seconds * 1000;
  while (Date.now() < end) {
    const g = await game();
    if (g.phase === 'over') {
      report.log.push(['gameover', (Date.now() - t0) / 1000, g]);
      await release(); await page.waitForTimeout(1500); await page.click('#oB'); continue;
    }
    if (g.phase !== 'play') { await page.waitForTimeout(100); continue; }
    if (g.owner !== 'away') {
      await release();
      // Act innocent; meow once while they are watching.
      if (g.owner === 'watching' && !meowed) { await page.waitForTimeout(300); await page.keyboard.press('m'); meowed = true;
        if (shots < 3) { shots++; await page.screenshot({ path: path.join(out, `0${shots}-watching.png`) }); } }
      await page.waitForTimeout(60); continue;
    }
    meowed = false;
    if (!g.objs.length) { await release(); await page.waitForTimeout(150); continue; }
    // Rightmost object first: wind up on its left, then sweep right past the edge.
    const x = Math.max(...g.objs);
    if (!down) { await page.mouse.move(...at(160, 465)); await page.mouse.down(); down = true; }
    await page.mouse.move(...at(x - 55, TY - 14), { steps: 14 });
    await page.waitForTimeout(320);
    if (!(await safe())) continue;
    await page.mouse.move(...at(Math.min(TR + 140, x + 260), TY - 14), { steps: 5 });
    await page.waitForTimeout(700);
    if (shots < 2 && g.score > 0) { shots++; await page.screenshot({ path: path.join(out, '02-swipe.png') }); }
  }
  await release();
  report.final = await game();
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
