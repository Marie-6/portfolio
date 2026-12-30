// Late Show Box Office: set the mood desk, get a ticket, print another, save it, see related.
// Real controls only. A drawn arrow stands in for the system pointer, which headless Chrome doesn't record.
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const url = process.argv[2] || 'https://marie-6.github.io/hello-world/week8-tool/';
const out = path.resolve('out', 'lateshow-' + Date.now());
fs.mkdirSync(path.join(out, 'frames'), { recursive: true });
const viewport = { width: 1280, height: 800 }, report = { url, checks: [], errors: [], marks: [] };
const browser = await chromium.launch({ channel: 'chrome', args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-gpu-rasterization', '--force-device-scale-factor=2', '--hide-scrollbars'] });
const context = await browser.newContext({ viewport, deviceScaleFactor: 2, colorScheme: 'dark' });
const page = await context.newPage();
page.on('pageerror', e => report.errors.push(String(e)));
const wait = ms => page.waitForTimeout(ms), check = (name, pass, detail) => report.checks.push({ name, pass: !!pass, detail });
const title = () => page.locator('#ticket h2, #ticket h3, #ticket .t-title').first().textContent();
let mx = 700, my = 210;
async function go(x, y, ms = 420) { const n = Math.round(ms / 16), x0 = mx, y0 = my;
  for (let i = 1; i <= n; i++) { const t = i / n, k = t * t * (3 - 2 * t); await page.mouse.move(x0 + (x - x0) * k, y0 + (y - y0) * k); await wait(12); } mx = x; my = y; }
async function click(sel) { const b = await page.locator(sel).boundingBox(); await go(b.x + b.width / 2, b.y + b.height / 2); await wait(160); await page.mouse.down(); await wait(70); await page.mouse.up(); }
async function slide(sel, to) { const l = page.locator(sel), b = await l.boundingBox(), v = +await l.inputValue(), at = n => b.x + 9 + (b.width - 18) * n / 10, y = b.y + b.height / 2;
  await go(at(v), y); await page.mouse.down(); await go(at(to), y, 650); await page.mouse.up(); check(`${sel} moved to ${to}`, +await l.inputValue() === to, await l.inputValue()); }

await page.goto(url, { waitUntil: 'networkidle' });
await page.mouse.click(700, 210); // close the "Who's watching?" menu that greets a first visit
await page.evaluate(() => { const c = document.createElement('div'); c.id = 'rec-cur'; c.popover = 'manual';
  c.innerHTML = '<svg width="24" height="28" viewBox="0 0 24 28"><path d="M2 2v20l5.4-4.8 3.5 8 3.8-1.7-3.5-7.8H19z" fill="#fff" stroke="#000" stroke-width="1.6"/></svg>';
  c.style.cssText = 'position:fixed;inset:auto;left:0;top:0;margin:0;padding:0;border:0;background:none;overflow:visible;pointer-events:none;transform:translate(700px,210px)';
  document.body.append(c); c.showPopover();
  addEventListener('mousemove', e => { c.style.transform = `translate(${e.clientX - 2}px,${e.clientY - 2}px)`; }, true);
  // dialogs open in the top layer: lift the arrow back above them
  new MutationObserver(() => { c.hidePopover(); c.showPopover(); }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] }); });
await wait(1200);

const cdp = await context.newCDPSession(page), frames = []; let fn = 0, cap = true;
cdp.on('Page.screencastFrame', ({ data, metadata, sessionId }) => { cdp.send('Page.screencastFrameAck', { sessionId }).catch(() => {}); if (!cap) return; const f = String(++fn).padStart(5, '0') + '.jpg'; fs.writeFileSync(path.join(out, 'frames', f), Buffer.from(data, 'base64')); frames.push([f, metadata.timestamp]); });
await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: 2560, maxHeight: 1600, everyNthFrame: 1 });
const t0 = Date.now(), mark = n => report.marks.push([n, (Date.now() - t0) / 1000]);
try {
  await wait(900);
  mark('sliders'); await slide('#w', 7); await wait(700); await slide('#s', 8); await wait(700); await slide('#p', 3); await wait(1100);
  mark('print'); const a = await title(); await click('#next'); await wait(1300); const b = await title(); check('Print another gives a new title', a !== b, `${a} → ${b}`);
  mark('tv'); await click('label[for=f-tv]'); await wait(1500); await page.screenshot({ path: path.join(out, 'tv.png') });
  mark('save'); await click('#save'); await wait(900); check('Saved to my list', await page.locator('#rows li').count() === 1);
  mark('related'); await click('#rel-btn'); await wait(2200); check('Related opens', await page.locator('#rel-pop').evaluate(d => d.open)); await page.screenshot({ path: path.join(out, 'related.png') });
  await click('#rel-close'); await wait(900); mark('end');
} catch (e) { report.errors.push(String(e)); await page.screenshot({ path: path.join(out, 'failed.png') }); }
cap = false; await cdp.send('Page.stopScreencast').catch(() => {});
let l = 'ffconcat version 1.0\n'; frames.forEach(([f, t], i) => { l += `file 'frames/${f}'\nduration ${(i + 1 < frames.length ? Math.max(.001, frames[i + 1][1] - t) : .5).toFixed(4)}\n`; });
fs.writeFileSync(path.join(out, 'frames.ffconcat'), l);
report.frames = frames.length; fs.writeFileSync(path.join(out, 'report.json'), JSON.stringify(report, null, 2));
await browser.close(); console.log(out, JSON.stringify(report, null, 1));
