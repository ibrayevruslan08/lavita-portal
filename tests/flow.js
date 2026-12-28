// Demo portal in the browser: registration, offer, currencies, ads, downloads, 5 languages, phone widths. Run: node tests/flow.js (site on :8765)
const {chromium} = require('playwright'), fs = require('fs'), path = require('path');
const B = process.env.BASE || 'http://localhost:8765/';
let fails = 0; const errs = [], ok = (c, m) => {if (!c) fails++; console.log((c ? 'OK   ' : 'FAIL ') + m)};
/* the live site talks to the server; here the address is removed, so the portal answers from the browser (demo.js) and nothing reaches the real sheet */
const data = fs.readFileSync(path.join(__dirname, '../data.js'), 'utf8').replace(/api: *'[^']*'/, "api:''");
const local = c => c.route('**/data.js*', r => r.fulfill({body:data, contentType:'application/javascript'}));
const watch = p => p.on('pageerror', e => errs.push(e.message));
async function register(p){
  await p.goto(B + '#/register'); await p.waitForSelector('#authf');
  for (const [k, v] of Object.entries({fn:'Test', ln:'Agent', agency:'Test Travel', phone:'+905000000099', pass:'test-pass', email:'agent@example.com'})) await p.fill('#authf [name=' + k + ']', v);
  await p.click('#authf button.gold'); await p.waitForFunction(() => location.hash === '#/units');
}
async function agent(b){
  const c = await b.newContext({viewport:{width:1280, height:620}, locale:'ru-RU', acceptDownloads:true}); await local(c); const p = await c.newPage(); watch(p);
  await p.goto(B); await p.waitForSelector('.hero h1'); ok(!(await p.content()).includes('Пока сервер'), 'no "server not connected" text'); await register(p);
  ok(await p.locator('.uc').count() === 6, 'six programmes'); await p.click('[data-act=gf], .bar button >> nth=1').catch(() => {});
  await p.goto(B + '#/u/lav/kex-s'); await p.waitForSelector('#calbox .wk'); await p.click('#calbox .wk[data-w="28"]'); await p.click('[data-act=addcalc]'); await p.waitForSelector('#drw.on .drw');
  const t = await p.evaluate(() => {const o = LVAPP.offer, out = {base:LVAPP.waText()}; for (const c of ['EUR', 'USD', 'TRY', 'KZT']) {KPFX.pick(o, c); out[c] = LVAPP.waText()} KPFX.pick(o, 'GBP'); return out});
  ok(/Неделя 28/.test(t.base) && /£\s?13\s614/.test(t.base), 'WhatsApp text has the week and the price');
  ok(!/прогноз/i.test(t.base), 'the income forecast is off by default');
  for (const [c, s] of [['EUR', '€'], ['USD', '$'], ['TRY', '₺'], ['KZT', '₸']]) ok(t[c].includes(s), 'price in ' + c);
  const [d] = await Promise.all([p.waitForEvent('download', {timeout:30000}), p.click('.drw [data-ch=pdf], .drw :text("Скачать PDF")')]), f = await d.path();
  ok(fs.readFileSync(f).subarray(0, 5).toString() === '%PDF-' && fs.statSync(f).size > 5e5, 'PDF is saved: ' + d.suggestedFilename());
  await p.goto(B + '#/ads'); await p.waitForSelector('#adc'); await p.waitForTimeout(1200); const [a] = await Promise.all([p.waitForEvent('download', {timeout:15000}), p.click('.ada .btn')]);
  ok(fs.statSync(await a.path()).size > 1e5, 'advert is saved: ' + a.suggestedFilename());
  await p.goto(B + '?a=1#/admin'); await p.click('#admf button.gold'); await p.waitForSelector('.adm-t'); ok((await p.textContent('.adm-t')).includes('+905000000099'), 'the agent is in the admin panel');
  await c.close();
}
async function phone(b, lang){
  const c = await b.newContext({viewport:{width:390, height:844}, isMobile:true, hasTouch:true, locale:'ru-RU'}); await local(c); await c.addInitScript(l => localStorage.setItem('lv-lang', l), lang);
  const p = await c.newPage(); watch(p); await register(p); const bad = [], ru = new Set();
  for (const h of ['units', 'p', 'calc', 'ads', 'faq', 'docs', 'me', 'offers', 'u/lav/jun-s', 'u/lav/kco-g']) {
    await p.evaluate(h => {location.hash = '#/' + h}, h); await p.waitForTimeout(250);
    const r = await p.evaluate(() => ({w:document.documentElement.scrollWidth, m:CCI18N.missing()})); if (r.w > 391) bad.push(h + ' ' + r.w); r.m.forEach(x => ru.add(x));
  }
  ok(!bad.length, lang + ' phone: nothing sticks out ' + bad.join(', ')); if (lang !== 'ru') ok(!ru.size, lang + ': everything is translated ' + [...ru].slice(0, 5).join(' | ')); await c.close();
}
(async () => {
  const b = await chromium.launch();
  await Promise.all([agent(b), (async () => {for (const l of ['ru', 'en']) await phone(b, l)})(), (async () => {for (const l of ['tr', 'pl', 'de']) await phone(b, l)})()]);
  ok(!errs.length, 'no script errors ' + errs.join(' | ')); await b.close(); process.exit(fails ? 1 : 0);
})().catch(e => {console.log('FAIL ' + e.message); process.exit(1)});
