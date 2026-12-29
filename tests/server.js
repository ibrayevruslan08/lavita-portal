// The same portal with the server (backend/Code.gs in Node, see tests/mock/server.js). Run: node tests/server.js (site on :8765)
const {chromium} = require('playwright'), {spawn} = require('child_process'), fs = require('fs'), path = require('path');
const B = process.env.BASE || 'http://localhost:8765/', PORT = process.env.PORT || 8796, API = 'http://localhost:' + PORT + '/', dir = path.join(__dirname, '..');
const gs = path.join(dir, 'backend/Code.gs'), srv = spawn('node', [path.join(dir, 'tests/mock/server.js'), gs, PORT]), ADMIN = process.env.MOCK_ADMIN || 'mock-admin-pass';
const LOGIN = fs.readFileSync(path.join(__dirname, '..', 'backend', 'Code.gs'), 'utf8').match(/ADMIN_LOGIN = '([^']*)'/)[1];
const data = fs.readFileSync(path.join(dir, 'data.js'), 'utf8').replace(/api: *'[^']*'/, "api:'" + API + "'");
let fails = 0; const errs = [], ok = (c, m) => {if (!c) fails++; console.log((c ? 'OK   ' : 'FAIL ') + m)};
const TEL = '+90 500 000 00 77';
(async () => {
  await new Promise(r => srv.stdout.once('data', r)); const b = await chromium.launch();
  const mk = async () => {const c = await b.newContext({viewport:{width:1440, height:900}, locale:'ru-RU'}); await c.route('**/data.js*', r => r.fulfill({body:data, contentType:'application/javascript'})); const p = await c.newPage(); p.on('pageerror', e => errs.push(e.message)); return p};
  const login = async (p, pass) => {await p.goto(B + '?t=' + Date.now() + '#/login'); await p.waitForSelector('#authf'); await p.fill('#authf [name=phone]', TEL); await p.fill('#authf [name=pass]', pass); await p.click('#authf button.gold'); await p.waitForTimeout(900)};
  const inside = p => p.evaluate(() => location.hash === '#/units'), err = p => p.textContent('#autherr');
  const [A, C, D] = await Promise.all([mk(), mk(), mk()]);
  await A.goto(B + '#/register'); await A.waitForSelector('#authf');
  for (const [k, v] of Object.entries({fn:'Test', ln:'Agent', agency:'Test Travel', phone:TEL, pass:'first-pass', email:'agent@example.com'})) await A.fill('#authf [name=' + k + ']', v);
  await A.click('#authf button.gold'); await A.waitForTimeout(900); ok(await inside(A), 'registration goes to the server');
  await A.goto(B + '#/u/lav/jun-s'); await A.waitForSelector('#calbox .wk'); await A.click('#calbox .wk[data-w="30"]'); await A.click('[data-act=addcalc]'); await A.waitForTimeout(2500);
  await login(C, 'wrong-pass'); ok(/Неверный пароль/.test(await err(C)), 'a wrong password is refused'); await login(C, 'first-pass'); ok(await inside(C), 'login on the second device');
  await C.goto(B + '?o=1#/offers'); await C.waitForTimeout(900); ok((await C.textContent('#app')).includes('Junior Silver'), 'the offer is on the second device');
  await D.goto(B + '#/admin'); await D.waitForSelector('#admf'); ok(!(await D.inputValue('#admf [name=key]')), 'no password hint when the server is on'); await D.fill('[name=login]', LOGIN); await D.fill('#admf [name=key]', ADMIN); await D.click('#admf button.gold'); await D.waitForSelector('.adm-t');
  const row = await D.textContent('.adm-t'); ok(row.includes('agent@example.com') && row.includes('500'), 'the admin sees the agent with phone and email');
  await D.click('[data-act=atab][data-k=units]'); for (const [v, w] of [['r', 28], ['s', 30]]) {await D.click('[data-act=abrush][data-v=' + v + ']'); await D.click('[data-act=awk][data-w="' + w + '"]'); await D.waitForTimeout(500)}
  await C.goto(B + '?o=2#/u/lav/jun-s'); await C.waitForTimeout(1200); ok(await C.locator('#calbox .st-r[data-w="28"]').count() === 1 && await C.locator('#calbox .st-s[data-w="30"]').count() === 1, 'agents see the marked weeks');
  await D.click('[data-act=atab][data-k=agents]'); await D.click('[data-act=areset]'); await D.fill('#resetf [name=np]', 'second-pass'); await D.click('#resetf button.gold'); await D.waitForTimeout(700);
  const E = await mk(); await login(E, 'first-pass'); ok(!(await inside(E)), 'the old password no longer works'); await login(E, 'second-pass'); ok(await inside(E), 'the new password works');
  await D.evaluate(() => {const d = document.querySelector('#dlg'); if (d && d.open) d.close()}); await D.click('[data-act=ablock]'); await D.waitForTimeout(700);
  const F = await mk(); await login(F, 'second-pass'); ok(/приостановлен/.test(await err(F)), 'a blocked agent cannot log in');
  ok(!errs.length, 'no script errors ' + errs.join(' | ')); await b.close();
})().catch(e => ok(false, e.message)).finally(() => {srv.kill(); process.exit(fails ? 1 : 0)});
