// Records the Twinyl phone mockup video on stage.html (served with the app from one local server).
// Scene 1: a tilted table of phones with app screens. Scene 2: three phones; the middle one runs the
// live app: Home → search "kind of blue" → product → Used tab → add a graded copy → cart → checkout,
// while the side phones show the screen before and after each step.
// Input is touch only: taps (Input.dispatchTouchEvent via Playwright) and touch scroll
// gestures (Input.synthesizeScrollGesture). No prototype code changes. The stage adds the phone
// mockups, the status bar and a touch marker, so viewers can see where each tap and swipe lands.
// Frames come from the browser's screencast at 2× density, saved with their timestamps.
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const url = process.argv[2] || 'http://127.0.0.1:8765/stage.html';
const out = path.resolve(process.argv[3] || '.', 'mockup-' + Date.now());
fs.mkdirSync(path.join(out, 'frames'), { recursive: true });
const viewport = { width: 1280, height: 800 };
const report = { project: url, viewport, deviceScaleFactor: 1.5, input: 'Touch only: taps and touch scroll gestures, plus typing. No prototype code changed. Phone mockups, status bar and touch marker are drawn by the stage page.', checks: [], errors: [], marks: [] };

const browser = await chromium.launch({args:['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--enable-gpu-rasterization','--force-device-scale-factor=1.5','--hide-scrollbars']});
const context = await browser.newContext({ viewport, deviceScaleFactor: 1.5, hasTouch: true, colorScheme: 'light' });
const page = await context.newPage();
page.on('pageerror', e => report.errors.push(String(e)));
const cdp = await context.newCDPSession(page);

// ---- screencast capture
const frames = [];
let n = 0, capturing = true;
cdp.on('Page.screencastFrame', async ({ data, metadata, sessionId }) => {
  if (capturing) {
    const f = path.join(out, 'frames', String(++n).padStart(5, '0') + '.jpg');
    fs.writeFileSync(f, Buffer.from(data, 'base64'));
    frames.push([path.basename(f), metadata.timestamp]);
  }
  cdp.send('Page.screencastFrameAck', { sessionId }).catch(() => {});
});

const wait = ms => page.waitForTimeout(ms);
let t0 = 0;
const mark = name => report.marks.push([name, +((Date.now() - t0) / 1000).toFixed(2)]);
let shot = 0;
const still = async name => page.screenshot({ path: path.join(out, `0${++shot}-${name}.png`) });
const check = (name, pass, detail) => report.checks.push({ name, pass: !!pass, detail });

await page.goto(url, { waitUntil: 'networkidle' });
const fr = page.frame({ url: /index\.html/ });
const app = page.frameLocator('#live');
await fr.waitForFunction(() => document.readyState === 'complete');
await wait(1500);

await page.waitForFunction(() => window.__ready);
const T = (fn, ...a) => page.evaluate(([fn, a]) => window.stage.touch[fn](...a), [fn, a]);
const sides = (l, r) => page.evaluate(([l, r]) => window.stage.sides(l, r), [l, r]);

let phone, cx;

// Bring an element into a comfortable spot on the phone screen with touch swipes.
async function into(loc, yFrac = 0.5) {
  await loc.waitFor({ state: 'visible' });
  for (let i = 0; i < 6; i++) {
    const b = await loc.boundingBox();
    const top = phone.y + 100, bottom = phone.y + phone.height - 40;
    if (b.y > top && b.y + b.height < bottom) return;
    const target = phone.y + phone.height * yFrac;
    await swipe(b.y + b.height / 2 - target);
  }
}
// Finger swipe: positive dy scrolls the content up (finger moves up).
async function swipe(dy, speed = 900) {
  const max = phone.height * 0.62;
  while (Math.abs(dy) > 4) {
    const step = Math.sign(dy) * Math.min(Math.abs(dy), max);
    const y0 = step > 0 ? phone.y + phone.height * 0.78 : phone.y + phone.height * 0.22;
    const y1 = y0 - step;
    const ms = Math.max(260, Math.abs(step) / speed * 1000);
    await T('at', cx, y0); await T('on');
    await wait(90);
    await T('move', cx, y0, cx, y1, ms);
    await cdp.send('Input.synthesizeScrollGesture', { x: Math.round(cx), y: Math.round(y0), yDistance: -Math.round(step), speed, gestureSourceType: 'touch', preventFling: true });
    await T('off');
    await wait(220);
    dy -= step;
  }
}
async function tap(loc, opts = {}) {
  if (opts.pinned) await loc.waitFor({ state: 'visible' }); else await into(loc, opts.y ?? 0.5);
  await wait(200);
  const b = await loc.boundingBox();
  const x = b.x + b.width / 2, y = b.y + b.height / 2;
  await T('at', x, y); await T('on'); await wait(opts.hover ?? 260);
  await T('press', true); await wait(90);
  await page.touchscreen.tap(x, y);
  await T('press', false); await wait(140); await T('off');
}
const cartCount = () => app.locator('[data-cartn]').locator('visible=true').first().textContent();

try {
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: 1920, maxHeight: 1200, everyNthFrame: 1 });
  t0 = Date.now();
  mark('table');
  await page.evaluate(() => window.stage.table(5200));
  mark('lineup');
  await sides('grading', 'jazz');
  await page.evaluate(() => window.stage.lineup());
  phone = await page.locator('#live').boundingBox();
  cx = phone.x + phone.width / 2;
  report.livePhone = phone;
  mark('home');
  await wait(1600);
  await still('home');
  const before = (await cartCount()).trim();
  report.cartBefore = before;

  // Browse the home page.
  await swipe(760, 800); await wait(1000);
  // Swipe back up until the page is at the top.
  for (let i = 0; i < 6 && await fr.evaluate(() => scrollY) > 2; i++) await swipe(-Math.min(450, await fr.evaluate(() => scrollY) + 60), 1400);
  await wait(600);

  // Search.
  mark('search');
  await sides('home-genres', 'product');
  await tap(app.locator('button.sbtn').locator('visible=true').first(), { pinned: true });
  await wait(500);
  const q = app.locator('form.hsearch input[type="search"]').locator('visible=true').first();
  check('Search button opens the search field', await q.evaluate(e => e === document.activeElement));
  await q.pressSequentially('kind of blue', { delay: 95 });
  await wait(500);
  await q.press('Enter');
  await fr.waitForFunction(() => location.hash === '#jazz');
  await wait(1600);
  const hit = app.locator('#resultsView').getByText('Kind of Blue', { exact: true }).locator('visible=true').first();
  check('Searching "kind of blue" lists the album', await hit.count() > 0);
  await still('results');

  // Product.
  mark('product');
  await tap(hit, { hover: 380 });
  await fr.waitForFunction(() => location.hash.startsWith('#p-'));
  await wait(1700);
  check('Result opens the product page', true, await fr.evaluate(() => location.hash));
  await swipe(260, 700); await wait(700);

  // Used tab.
  mark('used');
  await sides('search', 'versions');
  await tap(app.locator('button[role="tab"][data-m="used"]'));
  await wait(1600);
  const addLabel = (await app.locator('#buyAdd .tx').textContent()).trim();
  check('Used tab switches the main offer to a used copy', /used/i.test(addLabel), addLabel);
  await still('used-offer');

  // Compare versions: open a version row and add a graded copy.
  mark('versions');
  await tap(app.locator('#vt .vrow[data-k="0"]'), { y: 0.35, hover: 380 });
  await wait(1900);
  check('Opening a version row lists its graded copies', await app.locator('#vt .vrow[data-k="0"]').evaluate(e => e.classList.contains('open')));
  await still('versions');
  mark('add');
  await sides('product-used', 'cart');
  const addCopy = app.locator('#vt [data-add]').locator('visible=true').first();
  await tap(addCopy, { y: 0.55, hover: 380 });
  await wait(2000);
  const after = (await cartCount()).trim();
  check('Adding a graded used copy updates the cart count', +after === +before + 1, `${before} → ${after}`);
  await still('added');

  // Cart.
  mark('cart');
  await sides('added', 'checkout');
  await tap(app.locator('a.cartpill').locator('visible=true').first(), { pinned: true });
  await fr.waitForFunction(() => location.hash === '#cart');
  await wait(1800);
  const sub = (await app.locator('#cartView').innerText()).match(/\d+ records[^\n]*/)?.[0];
  check('Cart lists the added copy (4 records)', /^4 records/.test(sub || ''), sub);
  await still('cart');
  await swipe(320, 700); await wait(1000);

  // Checkout with the prototype's demo address.
  mark('checkout');
  await sides('cart', 'track');
  await tap(app.locator('#cartView').getByRole('button', { name: /check out/i }).locator('visible=true').first(), { hover: 380, pinned: true });
  await fr.waitForFunction(() => location.hash === '#checkout');
  await wait(1500);
  check('Check out opens the guest checkout', true, await fr.evaluate(() => location.hash));
  const demo = app.getByText('Fill a demo address').locator('visible=true').first();
  if (await demo.count()) { await tap(demo); await wait(1800); }
  await still('checkout');
  mark('end');
  await wait(1200);
} catch (e) {
  report.errors.push(String(e));
  await page.screenshot({ path: path.join(out, 'failed.png') }).catch(() => {});
} finally {
  await cdp.send('Page.stopScreencast').catch(() => {});
  capturing = false;
  report.seconds = (Date.now() - t0) / 1000;
  await browser.close();
  // ffconcat list with each frame's real duration.
  let list = 'ffconcat version 1.0\n';
  for (let i = 0; i < frames.length; i++) {
    const d = i + 1 < frames.length ? frames[i + 1][1] - frames[i][1] : 0.5;
    list += `file 'frames/${frames[i][0]}'\nduration ${d.toFixed(4)}\n`;
  }
  list += `file 'frames/${frames.at(-1)[0]}'\n`;
  fs.writeFileSync(path.join(out, 'frames.ffconcat'), list);
  report.frames = frames.length;
  report.screencastStart = frames[0]?.[1];
  fs.writeFileSync(path.join(out, 'report.json'), JSON.stringify(report, null, 2));
  console.log(out);
  console.log(JSON.stringify({ ...report, project: undefined }, null, 1));
}
