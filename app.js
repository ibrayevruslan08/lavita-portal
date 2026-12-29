/* Lavita Beach Resort · agent portal. The skeleton (accounts, offer panel, admin) is the one of the Dashad Group portal, ../app.js. */
(() => {
'use strict';
const D = window.LV;
const I18 = window.CCI18N || {LANGS:[['ru', 'Русский', 'RU']], tr:s => s, lang:'ru', watch(){}, set(){}};
const PC = v => I18.pct ? I18.pct(v) : String(v).replace('.', ',') + '%';
/* currency of the offer: fx.js */
const FX = window.KPFX || {init(){}, box:() => '', attr:() => '', wa:s => s, pick(){}};
const kpLang = () => (OFFER && OFFER.lang) || I18.lang;
const langSel = (cls = '') => I18.LANGS.length > 1 ? `<label class="lsel ${cls}" data-notr><span class="sr">Language</span><select data-lang aria-label="Language">${I18.LANGS.map(([k, n, c]) => `<option value="${k}"${I18.lang === k ? ' selected' : ''}>${c}</option>`).join('')}</select></label>` : '';
const langHtml = (cls = '') => I18.LANGS.length > 1 ? `<div class="lng ${cls}" data-notr role="group" aria-label="Language">${I18.LANGS.map(([k, n, c]) => `<button type="button" data-act="lang" data-l="${k}" title="${n}" aria-pressed="${I18.lang === k}">${c}</button>`).join('')}</div>` : '';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const num = v => {const n = parseFloat(String(v ?? '').replace(/\s/g, '').replace(',', '.')); return isFinite(n) ? n : 0};
const money = n => '£\u202f' + Math.round(n || 0).toLocaleString('ru-RU');
const pad = n => String(n).padStart(2, '0');
const ymd = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const today = () => ymd(new Date());
const dmy = d => pad(d.getDate()) + '.' + pad(d.getMonth() + 1) + '.' + d.getFullYear();
const fdate = s => {if (!s) return ''; const [y, m, d] = s.slice(0, 10).split('-'); return (d ? d + '.' : '') + m + '.' + y};
const uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const img = (n, s) => n ? (n.includes('/') ? n : 'img/' + n + (s ? '-s' : '') + '.jpg') : '';
const plural = (n, a, b, c) => {n = Math.abs(n) % 100; const d = n % 10; return n > 10 && n < 20 ? c : d > 1 && d < 5 ? b : d === 1 ? a : c};
const store = {
  get(k, d) {try {const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v)} catch (e) {return d}},
  set(k, v) {try {localStorage.setItem(k, JSON.stringify(v)); return true} catch (e) {return false}},
  del(k) {try {localStorage.removeItem(k)} catch (e) {}}
};
const toast = (s, ms = 2600) => {const e = $('#toast'); e.textContent = s; e.hidden = false; clearTimeout(e._t); e._t = setTimeout(() => e.hidden = true, ms)};
const IC = {
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  doc:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  calc:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h2M12 11h2M16 11h0M8 15h2M12 15h2M16 15v3"/>',
  folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  out:'<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l5-5-5-5M15 12H4"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', check:'<path d="M5 12l5 5 9-10"/>', x:'<path d="M6 6l12 12M18 6L6 18"/>',
  pdf:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 11v6M9 14l3 3 3-3"/>',
  wa:'<path d="M4 20l1.3-4A8 8 0 1 1 8 19z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-2-2l.8-1-1-2z"/>',
  eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  pin:'<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>', back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
  copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>', edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  play:'<circle cx="12" cy="12" r="9"/><path d="M10 8.5l5 3.5-5 3.5z"/>', tour:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
  chat:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>', down:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>', cal:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>', alert:'<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.2v.1"/>', share:'<circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.4 10.8l7.2-4.4M8.4 13.2l7.2 4.4"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>', sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', img:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>'
};
const ic = n => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IC[n] || '') + '</svg>';


/* ---------- data ---------- */
const CATS = Object.fromEntries(D.cats.map(c => [c.id, c])), MEMS = Object.fromEntries(D.mems.map(m => [m.id, m]));
/* six programmes: three categories, each as Silver (fixed week) and Gold (flexible week) */
const UNITS = D.cats.flatMap(c => D.mems.map(m => ({id:c.id + '-' + m.id, pid:'lav', key:'lav:' + c.id + '-' + m.id, t:c.id, mem:m.id, price:Math.round(c.price), st:'a', st0:'a', area:c.m2, rooms:c.rooms})));
const UK = Object.fromEntries(UNITS.map(u => [u.key, u]));
const PJ = {lav:{id:'lav', name:D.company.name, short:'Lavita', units:UNITS}};
D.projects = [PJ.lav];
const typeOf = u => CATS[u.t], memOf = u => MEMS[u.mem], ulabel = u => memOf(u).name, cover = u => typeOf(u).cover;
const uname = u => typeOf(u).name + ' ' + ulabel(u);
const ST = {a:'Свободна', r:'Резерв', s:'Продана', n:'Не отмечена'};
const guestsText = n => 'до ' + n + ' взрослых';

/* ---------- weeks ----------
   Week 1 starts on 1 January. The dates are approximate: the exact calendar is in the contract. */
const MONF = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
const MONN = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
const SEAS = {w:'Зима', s:'Весна', u:'Лето', o:'Осень'};
const WEEKS = Array.from({length:52}, (_, i) => {
  const a = new Date(2030, 0, 1 + i * 7, 12), b = new Date(2030, 0, 8 + i * 7, 12), m = new Date(2030, 0, 4 + i * 7, 12).getMonth();
  return {n:i + 1, a, b, m:a.getMonth(), s:m < 2 || m === 11 ? 'w' : m < 5 ? 's' : m < 8 ? 'u' : 'o'};
});
/* "≈ 9–16 июля" or "≈ 30 июля – 6 августа" */
const weekDates = n => {const w = WEEKS[n - 1]; if (!w) return ''; return '≈ ' + (w.a.getMonth() === w.b.getMonth() ? w.a.getDate() + '–' + w.b.getDate() + ' ' + MONF[w.a.getMonth()] : w.a.getDate() + ' ' + MONF[w.a.getMonth()] + ' – ' + w.b.getDate() + ' ' + MONF[w.b.getMonth()])};
const weekKey = (c, n) => c + ':w' + n;
const weekSt = (c, n) => STATUS[weekKey(c, n)] || 'n';
/* act: what a click on a week does (a data-act name); on: chosen weeks */
function calHtml(c, act, on = [], admin){
  return `<div class="cal" data-notr-n>${MONN.map((m, i) => `<div class="cal-m"><span>${m}</span><div>${WEEKS.filter(w => w.m === i).map(w => {const st = weekSt(c, w.n), off = !admin && st === 's';
    return `<button type="button" class="wk s-${w.s} st-${st}" data-act="${act}" data-c="${c}" data-w="${w.n}" aria-pressed="${on.includes(w.n)}" title="Неделя ${w.n} · ${weekDates(w.n)}${st === 'n' ? '' : ' · ' + ST[st].toLowerCase()}"${off ? ' disabled' : ''}><b>${w.n}</b></button>`}).join('')}</div></div>`).join('')}</div>`;
}
const calLegend = () => `<div class="cal-l">${Object.entries(SEAS).map(([k, n]) => `<span><i class="s-${k}"></i>${n}</span>`).join('')}<span><i class="st-r"></i>Резерв</span><span><i class="st-s"></i>Продана</span></div>`;

/* ---------- sums ---------- */
const itemTotal = it => Math.max(0, num(it.price)) * Math.max(1, num(it.n) || 1);
const schedule = price => ({total:num(price), net:num(price), downTotal:0, rows:[], inst:[]});
const offerTotal = o => (o.items || []).reduce((s, i) => s + itemTotal(i), 0);
const offerName = o => o.title || (o.items || []).map(i => UK[i.key] ? uname(UK[i.key]) : '').filter(Boolean).join(', ') || 'Без названия';
/* a week in a hotel for any number of guests: the presentation gives 2, 4 and 6, the rest is the middle between them */
function hotelWeek(id, g){
  const p = (D.hotels.find(h => h.id === id) || D.hotels[0]).p, i = Math.min(4, Math.max(0, g - 2)) / 2, k = Math.floor(i);
  return Math.round(k >= 2 ? p[2] : p[k] + (p[k + 1] - p[k]) * (i - k));
}
/* the whole comparison in one place: page, offer, PDF and advertising count the same way */
function sums(o){
  const n = Math.max(1, num(o.n) || 1), total = Math.max(0, num(o.price)) * n, nights = D.years * D.nights * n, g = Math.max(1, num(o.guests) || 2), hw = hotelWeek(o.hotel || 'avg', g) * n, k = 1 + Math.max(0, num(o.growth)) / 100;
  const cum = [0]; for (let y = 1; y <= D.years; y++) cum.push(cum[y - 1] + hw * k ** (y - 1));
  return {n, total, g, hw, cum, year:total / D.years, night:total / nights, guest:total / nights / g, hotel25:cum[D.years], save:cum[D.years] - total, times:hw ? total / hw : 0, even:cum.findIndex((c, i) => i && c >= total)};
}
/* forecast from the presentation: 5 years, ry of them the week is rented out */
function forecast(c, n, ry, grow, price){
  const rent = c.rent5 / 5 * ry * n, up = grow ? c.grow5 * n : 0, base = (num(price) || c.price) * n;
  return {rent, up, all:rent + up, pct:base ? (rent + up) / base * 100 : 0, base};
}
const dec = (v, d = 1) => v.toFixed(d).replace('.', ',');
const fg = (o, u) => Math.min(typeOf(u).guests, num(o.guests) || typeOf(u).guests);

/* ---------- auth & storage ---------- */
let ME = store.get('lv-me', null);
let OFFERS = [];
const blankOffer = () => ({id:uid('KP'), title:'', items:[], brand:'cc', lang:I18.lang, show:{project:true, plans:true, schedule:true, extras:false}, note:'', status:'draft', created:today(), updated:today()});
let OFFER = null;
const okey = () => 'lv-offers-' + (ME ? ME.phone : '');
function loadMine(){OFFERS = store.get(okey(), []); OFFER = store.get('lv-draft-' + (ME ? ME.phone : ''), null) || KP.fresh()}
const saveDraft = () => {if (ME) store.set('lv-draft-' + ME.phone, OFFER)};
const saveOffers = () => store.set(okey(), OFFERS);
const normPhone = s => String(s || '').replace(/[^\d+]/g, '').replace(/^00/, '+');
async function sha(s){
  try {const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('cc:' + s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('')}
  catch (e) {let h = 0; for (const c of 'cc:' + s) h = (h * 31 + c.charCodeAt(0)) | 0; return 'x' + h}
}
const API_ERR = {
  net:'Нет связи с сервером. Проверьте интернет и попробуйте ещё раз.', server:'Сервер временно недоступен. Попробуйте через минуту.',
  exists:'Этот номер уже зарегистрирован. Нажмите «Войти» и введите пароль.', not_found:'Агент с таким номером не найден. Проверьте номер или зарегистрируйтесь.',
  password:'Неверный пароль. Если забыли его, напишите администратору — он сбросит пароль.', blocked:'Доступ к порталу приостановлен. Свяжитесь с администратором.',
  phone:'Укажите телефон полностью, с кодом страны.', fields:'Заполните имя и агентство.', auth:'Сессия устарела. Войдите ещё раз.',
  google:'Google не подтвердил вход. Нажмите кнопку Google ещё раз.', google_off:'Вход через Google сейчас выключен. Войдите по номеру и паролю.', google_only:'У этого кабинета нет пароля. Войдите через Google.'
};
/* the demo answers from this browser (demo.js); with D.api set everything goes to the Google Sheet */
const SRV = !!(D.api || D.demo);
async function api(action, body = {}, tries = 2){
  if (!D.api) return D.demo ? window.LVDemo(action, body) : null;
  for (let t = 0; t < tries; t++) {
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 25000);
    try {
      const r = await fetch(D.api, {method:'POST', headers:{'Content-Type':'text/plain;charset=utf-8'}, body:JSON.stringify({action, ...body}), signal:ctl.signal, redirect:'follow'});
      clearTimeout(timer);
      const j = await r.json(); if (j && j.error === 'server' && t < tries - 1) {await new Promise(r => setTimeout(r, 1200)); continue} return j;
    } catch (e) {clearTimeout(timer); if (t < tries - 1) {await new Promise(r => setTimeout(r, 1200)); continue} return {ok:false, error:'net'}}
  }
}
const phoneKey = p => {let d = String(p || '').replace(/\D/g, ''); if (d.length === 11 && d[0] === '8') d = '7' + d.slice(1); return d};
const errText = r => API_ERR[r && r.error] || API_ERR.server;
function mergeOffers(phone, list){if (!Array.isArray(list)) return; list = KP.alive(phone, list); const k = 'lv-offers-' + phone, loc = store.get(k, []), ids = new Set(loc.map(o => o.id)); store.set(k, [...loc, ...list.filter(o => o && !ids.has(o.id))])}
async function register(f){
  const phone = '+' + phoneKey(f.phone), hash = await sha(phoneKey(f.phone) + ':' + f.pass);
  const prof = {fn:f.fn.trim(), ln:(f.ln || '').trim(), agency:f.agency.trim(), city:(f.city || '').trim(), email:(f.email || '').trim(), phone, created:today()};
  const r = await api('register', {agent:prof, hash});
  if (!r || !r.ok) return errText(r);
  ME = {...prof, ...r.agent, phone}; store.set('lv-me', ME); if (r.units) applyStatus(r.units); return '';
}
async function login(phoneIn, pass){
  const phone = '+' + phoneKey(phoneIn), hash = await sha(phoneKey(phoneIn) + ':' + pass);
  const r = await api('login', {phone, hash});
  if (!r || !r.ok) return errText(r);
  signedIn(r); return '';
}
function signedIn(r){
  const phone = '+' + phoneKey(r.agent.phone);
  ME = {...r.agent, phone}; store.set('lv-me', ME); mergeOffers(phone, r.offers); if (r.units) applyStatus(r.units);
}

/* ---------- sign in with Google ----------
   The server tells the site its OAuth client ID ("status", "me"). Until it does, there is no Google button.
   A Google account the server does not know yet goes through one more step: GOOG keeps it while the agent fills in the form (greg: new agent, glink: agent who already has a password). */
let GID = store.get('lv-gid', ''), GOOG = null, GSI = null, GSI_ID = '';
/* Google refuses to sign in inside the browsers built into other apps */
const INAPP = /; wv\)|FBAN|FBAV|Instagram/.test(navigator.userAgent);
const googleOn = () => !!(D.api && GID && !INAPP);
function setGid(v){v = v || ''; if (v === GID) return; GID = v; store.set('lv-gid', v); googleBtn()}
const loadGsi = () => GSI || (GSI = new Promise((ok, no) => {
  const s = document.createElement('script'); s.src = 'https://accounts.google.com/gsi/client'; s.async = true; s.onload = ok;
  s.onerror = () => {GSI = null; s.remove(); no(new Error('gsi'))}; document.head.append(s);
}));
async function googleBtn(){
  const box = $('#gbox'); if (!box) return;
  box.hidden = !googleOn(); if (box.hidden) return;
  try {
    await loadGsi();
    if (GSI_ID !== GID) {google.accounts.id.initialize({client_id:GID, callback:r => googleIn(r.credential)}); GSI_ID = GID}
    const el = $('#gbtn'); if (!el) return;
    google.accounts.id.renderButton(el, {type:'standard', theme:'outline', size:'large', shape:'rectangular', logo_alignment:'center', text:'continue_with', locale:I18.lang, width:Math.min(400, Math.floor(el.clientWidth))});
  } catch (e) {const b = $('#gbox'); if (b) b.hidden = true}
}
async function googleIn(credential){
  const say = t => {const e = $('#autherr'); if (e) e.textContent = t; else if (t) toast(t, 5000)};
  const box = $('#gbox'); say(''); if (box) box.classList.add('busy');
  const r = await api('google', {credential}); if (box) box.classList.remove('busy');
  if (r && r.ok) {signedIn(r); return welcome()}
  if (r && r.error === 'google_new') {GOOG = {credential, ...r.profile, known:r.known, step:r.known ? 'glink' : 'greg'}; return authDlg()}
  say(errText(r));
}
/* the second step; returns an error text or '' */
async function googleFinish(fd){
  const phone = '+' + phoneKey(fd.phone), credential = GOOG.credential;
  const r = GOOG.step === 'greg' ? await api('googleRegister', {credential, agent:{fn:fd.fn.trim(), ln:(fd.ln || '').trim(), agency:fd.agency.trim(), city:(fd.city || '').trim(), phone}})
    : await api('googleLink', {credential, phone, hash:await sha(phoneKey(fd.phone) + ':' + fd.pass)});
  if (r && r.ok) {signedIn(r); return ''}
  const err = errText(r);
  if (r && r.error === 'google') {GOOG = null; authDlg('login')}
  if (r && r.error === 'exists') {GOOG = {...GOOG, step:'glink', phone:fd.phone}; authDlg(); return 'Этот номер уже зарегистрирован. Введите пароль от кабинета.'}
  return err;
}
function authDlg(mode){showDlg(authHtml(GOOG ? GOOG.step : mode), 'authd'); googleBtn()}
function welcome(isNew){
  GOOG = null; dlgClose(); loadMine(); location.hash = PENDING || '#/units'; PENDING = null; render();
  toast(isNew ? 'Кабинет создан. Добро пожаловать!' : 'Здравствуйте, ' + ME.fn + '!');
}
/* statuses set by the admin: programmes ("lav:jun-s") and single weeks ("jun:w28") */
let STATUS = store.get('lv-status', {});
function applyStatus(map){
  if (!map || typeof map !== 'object') return false;
  const ch = JSON.stringify(map) !== JSON.stringify(STATUS);
  STATUS = map; store.set('lv-status', map); UNITS.forEach(u => u.st = map[u.key] || u.st0); return ch;
}
async function syncServer(){
  if (!SRV) return;
  if (ME && ME.token) {
    const r = await api('me', {phone:ME.phone, token:ME.token}, 1);
    if (r && r.ok) {ME = {...ME, ...r.agent, logo:r.agent.logo || ME.logo}; store.set('lv-me', ME); mergeOffers(ME.phone, r.offers); OFFERS = store.get(okey(), []); setGid(r.google); if (applyStatus(r.units) || true) rerender()}
    else if (r && (r.error === 'auth' || r.error === 'blocked')) {toast(errText(r), 5000); logout()}
  } else {
    const r = await api('status', {}, 1); if (r && r.ok) {setGid(r.google); if (applyStatus(r.units)) rerender()}
  }
}
function rerender(){if (route().v !== 'admin') redraw()}
function logout(){ME = null; store.del('lv-me'); KP.reset(); location.hash = '#/'; render()}
/* draws the page again and stays at the same place */
function redraw(){const y = window.scrollY; render(); window.scrollTo(0, y)}
function saveProfile(p){
  ME = {...ME, ...p}; store.set('lv-me', ME);
  api('profile', {agent:ME, phone:ME.phone, token:ME.token});
}

/* ---------- offer ---------- */
const inOffer = key => OFFER.items.some(i => i.key === key);
/* calc: take the price and the weeks from the open programme page */
function addToOffer(key, calc){
  const u = UK[key], c = calc && CALC && CALC.key === key ? CALC : null; if (!u || inOffer(key)) return;
  OFFER.items.push(c ? {key, price:c.price, n:c.n, weeks:[...c.weeks]} : {key, price:u.price, n:1, weeks:[]});
}
const weeksText = it => {const u = UK[it.key], n = Math.max(1, num(it.n) || 1); if (u.mem === 'g') return n + ' ' + plural(n, 'гибкая неделя', 'гибкие недели', 'гибких недель') + ' в год'; const w = (it.weeks || []).slice(0, n); return w.length ? w.map(x => 'неделя ' + x).join(', ') : n + ' ' + plural(n, 'фиксированная неделя', 'фиксированные недели', 'фиксированных недель') + ' в год'};

/* ---------- render: landing ---------- */
const brandHtml = light => '<a class="brand' + (light ? ' light' : '') + '" href="#/"><img src="img/' + (light ? 'logo-w' : 'logo') + '.png" alt="Lavita Beach Resort"><span data-notr>' + esc(I18.tr('Портал агента')).replace(' ', ' <br>') + '</span></a>';
const orn = c => `<div class="orn ${c || ''}" aria-hidden="true"></div>`;
function pcard(c){
  const s = sums({price:c.price, n:1, guests:c.guests});
  return `<a class="pcard" href="${ME ? '#/u/lav/' + c.id + '-s' : '#/login'}"><div class="ph" style="background-image:url(${img(c.cover, 1)})"><span class="chip">${guestsText(c.guests)}</span></div><div class="pc-b"><div class="eyebrow dk">${c.m2} м² · ${c.rooms}</div><h3>${esc(c.name)}</h3><p>${esc(c.desc)}</p><div class="pc-f"><div><b>${money(c.price)}</b><span>средняя цена за 25 лет</span></div><div><b>${money(s.night)}</b><span>за ночь на всю компанию</span></div></div></div></a>`;
}
function landing(){
  const go = (t, h) => ME ? `<a class="btn gold" href="${h}">${t} ${ic('arrow')}</a>` : `<button class="btn gold" data-act="reg">${t} ${ic('arrow')}</button>`, kex = CATS.kex, s = sums({price:kex.price, n:1, guests:4});
  return `<div class="pub">
  <header class="nav" id="nav"><div class="wrap">${brandHtml(true)}
    <nav class="links"><a href="#idea">Концепция</a><a href="#cats">Категории</a><a href="#adv">Реклама</a><a href="#how">Как это работает</a><a href="#contacts">Контакты</a></nav>
    <div class="nav-r">${langSel('dk')}${ME ? `<a class="btn sm gold" href="#/units">Мой кабинет</a>` : `<button class="btn sm ghost-w" data-act="login">Войти</button><button class="btn sm gold" data-act="reg">Регистрация</button>`}</div>
  </div></header>
  <section class="hero">
    <div class="hero-bg" style="background-image:url(${img('lagoon')})"></div>
    <div class="wrap hero-in">
      <div class="eyebrow">Портал партнёров · Северный Кипр</div>
      <h1>Продавайте <i>отпуск</i><br>на 25 лет вперёд</h1>
      <p>Lavita Beach Resort продаёт не квартиры, а отдых: 7 ночей у моря каждый год по одному договору. В портале всё для работы агента: расчёт выгоды, КП в PDF и WhatsApp, готовая реклама для соцсетей.</p>
      <div class="cta">${ME ? go('Открыть подбор', '#/units') : `<button class="btn gold" data-act="reg">Стать агентом ${ic('arrow')}</button><button class="btn ghost-w" data-act="login">У меня есть аккаунт</button>`}</div>
    </div>
    <div class="hero-band"><div class="wrap">
      <div><b>25 лет</b><span>право пользования по договору</span></div>
      <div><b>7 ночей</b><span>каждый год, своя или гибкая неделя</span></div>
      <div><b>${money(CATS.jun.price)}</b><span>средняя цена Junior за весь срок</span></div>
      <div><b>≈ ${money(sums({price:CATS.jun.price}).night)}</b><span>выходит за ночь на троих</span></div>
    </div></div>
  </section>
  ${orn('o')}
  <section id="idea" class="sec idea"><div class="wrap">
    <div class="sh"><div><div class="eyebrow dk">Концепция</div><h2>Одна неделя, <i>три возможности</i></h2></div><p>Клиент платит один раз и получает неделю на курорте каждый год. Что с ней делать, он решает сам, каждый год заново.</p></div>
    <div class="ways">${D.ways.map((w, i) => `<article><div class="arch" style="background-image:url(${img(w.img, 1)})"></div><em>${i + 1}</em><h3>${w.n}</h3><p>${esc(w.t)}</p></article>`).join('')}</div>
  </div></section>
  <section class="sec cmp"><div class="wrap cmp-in"><div><div class="eyebrow">Главный аргумент</div><h2>25 лет отдыха <i>дешевле двух недель</i> в отеле</h2><p>Неделя в июле в отеле 5★ на четверых стоит в среднем ${money(s.hw)}. King Exclusive на 25 лет стоит ${money(s.total)}. Портал посчитает это для любой семьи и любого отеля.</p>${go('Посчитать выгоду', '#/calc')}</div>
    <div class="cmp-b"><div><span>2 недели в отеле, июль</span><i class="h" style="width:100%"></i><b>${money(s.hw * 2)}</b></div><div><span>King Exclusive на 25 лет</span><i class="l" style="width:${Math.round(s.total / s.hw / 2 * 100)}%"></i><b>${money(s.total)}</b></div><small>Цены отелей: средние по рынку, из презентации застройщика.</small></div></div></section>
  <section id="cats" class="sec"><div class="wrap">
    <div class="sh"><div><div class="eyebrow dk">Программы</div><h2>Три категории <i>размещения</i></h2></div><p>Каждая есть в двух форматах: Silver с фиксированной неделей и Gold с гибкой.</p></div>
    <div class="pcards">${D.cats.map(pcard).join('')}</div>
  </div></section>
  <section id="adv" class="sec feat-ev"><div class="wrap fe">
    <div class="adv-ph"><canvas data-ad="two:story:arch"></canvas><canvas data-ad="sea:post:full"></canvas><canvas data-ad="three:story:tile"></canvas></div>
    <div class="fe-t"><div class="eyebrow dk">Реклама без дизайнера</div><h2>Готовые посты <i>с вашим номером</i></h2>
      <p>Выберите тему, фото и язык. Портал соберёт картинку для сторис или поста с вашими контактами и напишет текст к ней.</p>
      <ul class="fe-l"><li><b>8 тем</b><span>от цены до локации</span></li><li><b>3 формата</b><span>сторис, пост, квадрат</span></li><li><b>5 языков</b><span>картинка и текст</span></li><li><b>1 минута</b><span>от темы до публикации</span></li></ul>
      ${go('Создать рекламу', '#/ads')}
    </div>
  </div></section>
  <section id="how" class="sec how"><div class="wrap">
    <div class="sh"><div><div class="eyebrow dk">Как это работает</div><h2>КП в два клика</h2></div></div>
    <ol class="steps">
      <li><b>Регистрация</b><span>Имя, агентство, WhatsApp и email. Вход по номеру и паролю.</span></li>
      <li><b>Программа</b><span>Категория по числу гостей, Silver или Gold, неделя в календаре.</span></li>
      <li><b>Расчёт</b><span>Цена ночи, сравнение с отелями и год, когда программа окупает себя.</span></li>
      <li><b>КП и реклама</b><span>PDF и WhatsApp с логотипом Lavita или вашего агентства. Картинки для соцсетей.</span></li>
    </ol>
  </div></section>
  ${orn('r')}
  <footer class="foot" id="contacts"><div class="wrap">
    ${brandHtml(true)}
    <div class="fc"><b>Отдел продаж Lavita</b>${D.company.phones.map(([p]) => `<a href="tel:${p.replace(/\s/g, '')}">${p}</a>`).join('')}${D.company.emails.map(e => `<a href="mailto:${e}">${e}</a>`).join('')}</div>
    <div class="fc"><b>Курорт</b><span>${esc(D.company.address)}</span><a href="${D.company.site}" target="_blank" rel="noopener">lavitabeachresort.com</a><span>Проект Dashad Group</span></div>
    <div class="fc"><b>Данные</b><a href="#/admin">Вход для менеджера</a><span>Цены и условия из презентации застройщика и с сайта Lavita, ${fdate(D.updated)}.</span></div>
  </div></footer></div>`;
}

/* ---------- auth modal ---------- */
function authHtml(mode){
  const reg = mode === 'reg', greg = mode === 'greg', glink = mode === 'glink', step2 = greg || glink, g = GOOG || {};
  const head = {reg:['Регистрация агента', 'Создайте кабинет'], login:['Вход для агентов', 'С возвращением'], greg:['Вход через Google', 'Осталось чуть-чуть'], glink:['Вход через Google', 'Подключите Google к кабинету']}[mode];
  return `<div class="auth"><div class="auth-ph" style="background-image:url(${img(reg || greg ? 'arches' : 'walk')})"><div><img src="img/logo-w.png" alt=""><ul><li>Расчёт выгоды против отелей</li><li>КП в PDF и WhatsApp</li><li>Готовая реклама для соцсетей</li></ul></div></div>
  <form class="auth-f" id="authf" novalidate data-mode="${mode}">
    <div class="eyebrow dk">${head[0]}</div>
    <h3>${head[1]}</h3>
    ${step2 ? `<p class="gacc">${ic('check')}<b data-notr>${esc(g.email)}</b></p><p class="gnote">${greg ? 'Заполните данные один раз. Дальше вход будет в одно нажатие, без пароля.' : g.known ? 'Кабинет с этой почтой уже есть. Введите его телефон и пароль один раз, дальше входите через Google.' : 'Введите телефон и пароль от кабинета один раз, дальше входите через Google.'}</p>`
      : `<div class="gbox" id="gbox"${googleOn() ? '' : ' hidden'}><div id="gbtn" data-notr></div><div class="gor"><span>или по номеру телефона</span></div></div>`}
    ${reg || greg ? `<div class="two"><label class="fl"><span>Имя</span><input name="fn" autocomplete="given-name" value="${esc(g.fn)}" required></label><label class="fl"><span>Фамилия</span><input name="ln" autocomplete="family-name" value="${esc(g.ln)}" required></label></div>
    <label class="fl"><span>Агентство</span><input name="agency" autocomplete="organization" placeholder="Или «частный агент»" required></label>
    ${greg ? '<label class="fl"><span>Город / страна</span><input name="city"></label>' : '<div class="two"><label class="fl"><span>Город / страна</span><input name="city"></label><label class="fl"><span>Email</span><input name="email" type="email" autocomplete="email" required></label></div>'}` : ''}
    <label class="fl"><span>Телефон / WhatsApp</span><input name="phone" type="tel" autocomplete="tel" placeholder="+7 900 000 00 00" value="${esc(g.phone)}" required></label>
    ${greg ? '' : `<label class="fl"><span>Пароль${reg ? ' (минимум 6 символов)' : ''}</span><span class="pw"><input name="pass" type="password" autocomplete="${reg ? 'new-password' : 'current-password'}" minlength="6" required><button type="button" class="eyeb" data-act="eyepass" aria-label="Показать пароль">${ic('eye')}</button></span></label>`}
    ${reg || greg ? '<label class="cons"><input type="checkbox" name="ok" checked> Согласен на передачу моих контактов застройщику Lavita Beach Resort</label>' : ''}
    <div class="err" id="autherr"></div>
    <button class="btn gold wide">${AUTH_BTN[mode]}</button>
    ${reg || greg ? '' : '<p class="forgot">Забыли пароль? Напишите менеджеру Lavita: он сбросит пароль, и вы войдёте с новым.</p>'}
    <p class="switch">${greg ? 'Уже есть кабинет? <a href="#" data-act="gstep" data-s="glink">Подключить его</a>' : glink ? 'Нет кабинета? <a href="#" data-act="gstep" data-s="greg">Создать новый</a>' : reg ? 'Уже есть аккаунт? <a href="#/login">Войти</a>' : 'Нет аккаунта? <a href="#/register">Зарегистрироваться</a>'}</p>
  </form></div>`;
}
const AUTH_BTN = {reg:'Создать кабинет', login:'Войти', greg:'Создать кабинет', glink:'Подключить и войти'};
async function submitAuth(f){
  const fd = Object.fromEntries(new FormData(f)); const err = $('#autherr'); err.textContent = '';
  const mode = f.dataset.mode, step2 = mode === 'greg' || mode === 'glink', reg = mode === 'reg' || mode === 'greg';
  if (phoneKey(fd.phone).length < 9) return err.textContent = 'Укажите телефон полностью, с кодом страны, например +90 533 123 45 67.';
  if (mode !== 'greg' && (fd.pass || '').length < 6) return err.textContent = 'Пароль — минимум 6 символов.';
  if (reg && fd.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(fd.email.trim())) return err.textContent = 'Проверьте email.';
  if (reg && (!fd.fn.trim() || !fd.agency.trim())) return err.textContent = 'Заполните имя и агентство.';
  if (mode === 'reg' && !(fd.email || '').trim()) return err.textContent = 'Укажите email — по нему менеджер сможет связаться с вами.';
  if (reg && !fd.ok) return err.textContent = 'Нужно согласие на передачу контактов.';
  const b = $('button.gold', f); b.disabled = true; b.textContent = 'Подождите…';
  const e = step2 ? await googleFinish(fd) : reg ? await register(fd) : await login(fd.phone, fd.pass);
  b.disabled = false; b.textContent = AUTH_BTN[mode];
  if (e) return $('#autherr').textContent = e;
  welcome(reg);
}

/* ---------- shell ---------- */
const VIEWS = [['units', 'Подбор', 'grid'], ['p', 'О Lavita', 'home'], ['calc', 'Расчёт выгоды', 'calc'], ['offer', 'Конструктор КП', 'doc'], ['offers', 'Мои КП', 'folder'], ['ads', 'Реклама', 'img'], ['faq', 'Вопросы клиентов', 'chat'], ['docs', 'Материалы', 'down'], ['me', 'Профиль', 'user']];
function shell(view, body){
  return `<div class="app">
  <aside class="side" id="side">${brandHtml(true)}
    <nav>${VIEWS.map(([v, n, i]) => `<a href="#/${v}" class="${view === v ? 'on' : ''}"${v === 'offer' ? ' data-act="kp-open"' : ''}>${ic(i)}<span>${n}</span>${v === 'offer' ? `<em id="kpn"${OFFER.items.length ? '' : ' hidden'}>${OFFER.items.length}</em>` : ''}</a>`).join('')}
    <div class="side-sec">Категории</div>${D.cats.map(c => `<a class="pj" href="#/u/lav/${c.id}-s"><i></i><span>${esc(c.name)}</span><small>${c.m2} м²</small></a>`).join('')}</nav>
    ${langHtml('side-l')}
    <div class="side-me"><div class="av">${esc(((ME.fn || '')[0] || '') + ((ME.ln || '')[0] || ''))}</div><div><b data-notr>${esc(ME.fn + ' ' + (ME.ln || ''))}</b><span data-notr>${esc(ME.agency || '')}</span></div><button data-act="logout" title="Выйти" aria-label="Выйти">${ic('out')}</button></div>
  </aside>
  <div class="main"><div class="topm"><button class="burger" data-act="menu" aria-label="Меню">${ic('menu')}</button>${brandHtml(true)}${langSel('top-l')}<a href="#/offer" class="kpbtn" data-act="kp-open" aria-label="Открыть КП">${ic('doc')}<em>${OFFER.items.length}</em></a></div>${body}</div></div>`;
}
function navBadge(){const e = $('#kpn'); if (e) {e.textContent = OFFER.items.length; e.hidden = !OFFER.items.length} const m = $('.kpbtn em'); if (m) m.textContent = OFFER.items.length}
const head = (title, sub, right = '') => `<header class="vh"><div><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</div>${right}</header>`;

/* ---------- programmes ---------- */
let F = {g:'all', m:'all', c:'jun', ...store.get('lv-filter', {})};
function unitCard(u){
  const c = typeOf(u), m = memOf(u), s = sums({price:u.price, n:1, guests:c.guests}), on = inOffer(u.key), h = '#/u/lav/' + u.id;
  return `<article class="uc st-${u.st}"><a class="uc-ph" href="${h}" style="background-image:url(${img(c.cover, 1)})"><span class="tag m-${m.id}">${m.name} · ${m.t}</span>${u.st !== 'a' ? `<span class="tag st st-${u.st}">${ST[u.st]}</span>` : ''}</a>
    <div class="uc-b"><div class="uc-t"><a href="${h}"><b>${esc(c.name)}</b> <span>${m.name}</span></a><em>${c.rooms}</em></div>
      <div class="uc-k">${c.m2} м² · ${guestsText(c.guests)}</div>
      <div class="uc-n"><span><b>${money(s.year)}</b> в год</span><span><b>${money(s.night)}</b> за ночь</span><span><b>${money(s.guest)}</b> с гостя за ночь</span></div>
      <div class="uc-f"><div class="pr">${money(u.price)}<small>за все 25 лет</small></div>
      ${u.st === 'a' ? `<button class="btn sm ${on ? 'on' : 'line'}" data-act="add" data-key="${u.key}">${on ? ic('check') + 'В КП' : ic('plus') + 'В КП'}</button>` : ''}</div>
    </div></article>`;
}
function unitsView(){
  const us = UNITS.filter(u => (F.g === 'all' || typeOf(u).guests >= +F.g) && (F.m === 'all' || u.mem === F.m)), j = sums({price:CATS.jun.price, guests:3});
  const seg = (f, l) => `<div class="seg" data-f="${f}">${l.map(([v, n]) => `<button aria-pressed="${F[f] === v}" data-v="${v}">${n}</button>`).join('')}</div>`;
  return head('Подбор программы', 'Право на 7 ночей в год у моря, на 25 лет. Средние цены первых 3 000 контрактов') +
  `<div class="kpis"><div class="k"><span>Вход от</span><b>${money(CATS.jun.price)}</b><em>за все 25 лет</em></div><div class="k"><span>Ночь от</span><b>${money(j.night)}</b><em>на троих</em></div><div class="k"><span>Открытие</span><b>2029</b><em>${D.opening.toLowerCase()}, план</em></div><a class="k" href="#/offers"><span>Мои КП</span><b>${OFFERS.length}</b><em>${OFFER.items.length ? 'в текущем КП: ' + OFFER.items.length : 'соберите первое КП'}</em></a></div>
  <div class="flt">${seg('g', [['all', 'Сколько гостей: любое'], ['3', 'до 3'], ['4', 'до 4'], ['6', 'до 6']])}${seg('m', [['all', 'Silver и Gold'], ['s', 'Silver: своя неделя'], ['g', 'Gold: гибкая неделя']])}</div>
  <div class="ugrid three">${us.map(unitCard).join('')}</div>
  <section class="card calcard"><div class="ch"><h3>Календарь недель Silver</h3><div class="seg sm" data-f="c">${D.cats.map(c => `<button aria-pressed="${F.c === c.id}" data-v="${c.id}">${esc(c.name)}</button>`).join('')}</div></div>
    <p class="muted">Нажмите на неделю, чтобы открыть расчёт с ней. Даты примерные, точный календарь закрепляется в договоре.</p>
    ${calHtml(F.c, 'week-go')}${calLegend()}</section>`;
}

/* ---------- programme page ---------- */
function gallery(list, cls = ''){
  return `<div class="gal ${cls}">${list.map((g, i) => `<button class="g${i === 0 ? ' big' : ''}" data-act="lb" data-list="${esc(list.join(','))}" data-i="${i}" style="background-image:url(${img(g, i ? 1 : 0)})" aria-label="Фото ${i + 1}"></button>`).join('')}</div>`;
}
let CALC = null, WEEK0 = 0;
function unitView(id){
  const u = UK['lav:' + id]; if (!u) return head('Программа не найдена', '<a href="#/units">Вернуться к подбору</a>');
  const c = typeOf(u), m = memOf(u), other = UNITS.find(x => x.t === u.t && x.mem !== u.mem);
  if (!CALC || CALC.key !== u.key) {const it = OFFER.items.find(i => i.key === u.key); CALC = it ? {key:u.key, price:it.price, n:it.n || 1, weeks:[...(it.weeks || [])], guests:c.guests} : {key:u.key, price:u.price, n:1, weeks:WEEK0 && u.mem === 's' ? [WEEK0] : [], guests:c.guests}}
  WEEK0 = 0;
  return `<div class="crumbs"><a href="#/units">${ic('back')} Подбор</a> / ${esc(uname(u))}</div>
  <div class="uhead"><div><div class="eyebrow dk">${m.name} · ${m.t}</div><h1>${esc(c.name)} <span>${m.name}</span></h1><p>${c.m2} м² · ${c.rooms} · ${guestsText(c.guests)} · ${esc(c.desc)}</p></div>
  <div class="seg mt">${[u, other].sort((a, b) => a.mem < b.mem ? 1 : -1).map(x => `<a href="#/u/lav/${x.id}" class="mb m-${x.mem}${x === u ? ' on' : ''}">${ulabel(x)}</a>`).join('')}</div></div>
  ${gallery(c.pics, 'g5')}
  <div class="ucols">
    <div class="ucol-l">
      ${u.mem === 's' ? `<section class="card"><div class="ch"><h3>Неделя клиента</h3></div><p class="muted">Она закрепляется на все 25 лет. Даты примерные, наличие и цену конкретной недели подтверждает отдел продаж.</p><div id="calbox">${calHtml(u.t, 'week', CALC.weeks)}</div>${calLegend()}</section>`
      : `<section class="card"><h3>Как выбрать неделю в Gold</h3><ol class="g3s"><li><b>Клиент выбирает даты</b><span>Каждый год новые: летом, на майские или зимой.</span></li><li><b>Запрос минимум за 3 месяца</b><span>Чем раньше, тем больше выбор в высокий сезон.</span></li><li><b>Курорт подтверждает</b><span>Бронь зависит от наличия свободных дат.</span></li></ol></section>`}
      <section class="card mcard"><img src="${img(m.img, 1)}" alt=""><div><h3>Что получает участник ${m.name}</h3><ul class="feat one">${m.list.map(f => `<li>${ic('check')}${esc(f)}</li>`).join('')}</ul><p class="muted"><b>Кому подойдёт.</b> <span>${esc(m.who)}</span></p></div></section>
      <section class="card"><h3>${esc(c.name)}: что внутри</h3><ul class="feat">${c.feat.map(f => `<li>${ic('check')}${esc(f)}</li>`).join('')}</ul>${gallery(c.int, 'g3')}<p class="muted">Визуализации концепции интерьеров Lavita. Планировка и отделка конкретной категории могут отличаться.</p></section>
      <section class="card"><h3>Три способа использовать неделю</h3><ul class="inv">${D.ways.map(w => `<li><b>${w.n}</b><span>${esc(w.t)}</span></li>`).join('')}</ul></section>
    </div>
    <div class="ucol-r"><section class="card calc" id="calc">${calcHtml(u)}</section></div>
  </div>`;
}
function calcHtml(u){
  const k = CALC, c = typeOf(u), s = sums({...k, hotel:'avg'}), P = [[Math.round(c.price), 'Средняя'], [c.from, 'Стартовая']];
  return `<div class="calc-h"><h3>Расчёт для клиента</h3><span>Одна оплата за весь срок договора</span></div>
  <div class="presets">${P.map(([v, n]) => `<button data-act="price" data-v="${v}" aria-pressed="${k.price === v}">${n} ${money(v)}</button>`).join('')}</div>
  <div class="cgrid">
    <label class="fl sm"><span>Цена за неделю, £</span><input data-c="price" type="number" min="0" step="100" value="${k.price}"></label>
    <label class="fl sm"><span>Недель в год</span><select data-c="n">${[1, 2, 3, 4].map(n => `<option${k.n === n ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
    <label class="fl sm wide2"><span>Гостей в поездке</span><select data-c="guests">${Array.from({length:c.guests - 1}, (_, i) => i + 2).map(n => `<option${k.guests === n ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
  </div>
  <p class="hint">Средняя цена взята из презентации (первые 3 000 контрактов), стартовая с сайта Lavita. Перед отправкой КП подтвердите цену в отделе продаж.</p>
  ${u.mem === 's' ? `<div class="wkline">${ic('cal')}<span>${k.weeks.length ? k.weeks.map(w => `<b>Неделя ${w}</b> <em>${weekDates(w)}</em>`).join('<br>') : 'Неделя не выбрана: отметьте её в календаре или оставьте «подберём вместе».'}</span></div>` : ''}
  <div class="sumbox">
    <div class="big"><span>Стоимость на 25 лет</span><b>${money(s.total)}</b></div>
    <div class="kv"><span>В год</span><b>${money(s.year)}</b></div>
    <div class="kv"><span>За ночь на всех</span><b>${money(s.night)}</b></div>
    <div class="kv"><span>За ночь на гостя</span><b>${money(s.guest)}</b></div>
    <div class="kv hl"><span>Те же ${D.nights * s.n} ночей в отеле 5★, июль</span><b>${money(s.hw)}</b></div>
    <div class="kv hl"><span>25 лет стоят как</span><b>${dec(s.times)} отпуска в отеле</b></div>
  </div>
  <a class="lnk" href="#/calc" data-act="calc-go">Подробное сравнение с отелями ${ic('arrow')}</a>
  <div class="calc-a">${u.st === 'a' ? KP.calcEnd(u) : '<div class="muted">Программа сейчас не продаётся</div>'}</div>`;
}
/* what is chosen on the programme page goes straight to the offer if the programme is already there */
function calcSync(){
  const it = OFFER.items.find(i => i.key === CALC.key);
  if (it) {Object.assign(it, {price:CALC.price, n:CALC.n, weeks:[...CALC.weeks]}); KP.touch(); KP.paintPill()}
}
function refreshCalc(focusEl){
  const box = $('#calc'), u = CALC && UK[CALC.key]; if (!box || !u) return;
  const k = focusEl && focusEl.dataset.c; box.innerHTML = calcHtml(u);
  const cb = $('#calbox'); if (cb) cb.innerHTML = calHtml(u.t, 'week', CALC.weeks);
  if (k) {const el = $('[data-c="' + k + '"]', box); if (el) el.focus()}
  calcSync();
}
function calcInput(e){
  const k = e.target.dataset.c, v = num(e.target.value); if (!CALC) return;
  if (k === 'price') {CALC.price = Math.max(0, v); if (e.type === 'input') {calcSync(); return}}
  else if (k === 'n') {CALC.n = v; CALC.weeks = CALC.weeks.slice(0, v)}
  else CALC[k] = v;
  if (e.type === 'change') refreshCalc(e.target);
}
function pickWeek(w){
  const i = CALC.weeks.indexOf(w);
  if (i >= 0) CALC.weeks.splice(i, 1); else {if (CALC.weeks.length >= CALC.n) CALC.weeks.shift(); CALC.weeks.push(w); CALC.weeks.sort((a, b) => a - b)}
  if (i < 0 && weekSt(UK[CALC.key].t, w) === 'r') toast('Неделя в резерве. Уточните её в отделе продаж.', 4000);
  refreshCalc();
}

/* ---------- comparison with hotels ---------- */
let X = {cat:'kex', mem:'g', n:1, price:0, guests:4, hotel:'avg', growth:0, ry:2, grow:1, ...store.get('lv-calc', {})};
const xPrice = () => X.price || Math.round(CATS[X.cat].price);
const nice = v => {const p = 10 ** Math.floor(Math.log10(v)), k = v / p; return (k <= 1 ? 1 : k <= 2 ? 2 : k <= 2.5 ? 2.5 : k <= 5 ? 5 : 10) * p};
/* two lines over 25 years: what hotels cost in total and the one payment for Lavita */
const chartBox = () => innerWidth < 640 ? {W:340, H:240, L:46, R:8, T:14, B:30} : {W:720, H:300, L:62, R:18, T:18, B:34};
function chart(s){
  const {W, H, L, R, T, B} = chartBox(), step = nice(s.hotel25 / 4), top = Math.ceil(s.hotel25 / step) * step, x = y => L + (W - L - R) * y / D.years, y = v => H - B - (H - T - B) * v / top;
  const tick = v => v >= 1000 ? '£' + dec(v / 1000, v % 1000 ? 1 : 0) + 'K' : '£' + v, pts = s.cum.map((v, i) => x(i).toFixed(1) + ',' + y(v).toFixed(1)).join(' ');
  return `<div class="chart" id="chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Расходы на отдых за 25 лет: отели и Lavita">
    ${Array.from({length:Math.round(top / step) + 1}, (_, i) => `<line x1="${L}" x2="${W - R}" y1="${y(i * step)}" y2="${y(i * step)}" class="gr"/><text x="${L - 10}" y="${y(i * step) + 4}" text-anchor="end">${tick(i * step)}</text>`).join('')}
    ${[1, 5, 10, 15, 20, 25].map(i => `<text x="${x(i)}" y="${H - 10}" text-anchor="middle">${i}</text>`).join('')}
    <polygon points="${x(0)},${y(0)} ${pts} ${x(25)},${y(0)}" class="ar"/>
    <polyline points="${pts}" class="lh"/><line x1="${x(0)}" x2="${x(25)}" y1="${y(s.total)}" y2="${y(s.total)}" class="ll"/>
    ${s.even > 0 ? `<circle cx="${x(s.even)}" cy="${y(s.cum[s.even])}" r="5" class="dt"/>` : ''}
    <g id="chx" hidden><line y1="${T}" y2="${H - B}" class="cx"/><circle r="5" class="dh"/><circle r="5" class="dl"/></g>
    <rect x="${L}" y="${T}" width="${W - L - R}" height="${H - T - B}" fill="transparent" id="chz"/></svg><div class="tip" id="tip" hidden></div></div>
  <div class="ch-l"><span><i class="h"></i>Отели, нарастающим итогом</span><span><i class="l"></i>Lavita, одна оплата</span><em>год поездки</em></div>`;
}
let CS = null;
function chartMove(e){
  const svg = $('#chart svg'); if (!svg || !CS) return; const r = svg.getBoundingClientRect(), {W, H, L, R, T, B} = chartBox(), k = W / r.width, px = (e.clientX - r.left) * k, i = Math.min(25, Math.max(1, Math.round((px - L) / (W - L - R) * 25)));
  const top = (() => {const st = nice(CS.hotel25 / 4); return Math.ceil(CS.hotel25 / st) * st})(), x = L + (W - L - R) * i / 25, y = v => H - B - (H - T - B) * v / top, g = $('#chx'), t = $('#tip');
  g.removeAttribute('hidden'); const l = $('line', g); l.setAttribute('x1', x); l.setAttribute('x2', x); const [a, b] = $$('circle', g); a.setAttribute('cx', x); a.setAttribute('cy', y(CS.cum[i])); b.setAttribute('cx', x); b.setAttribute('cy', y(CS.total));
  t.hidden = false; t.innerHTML = `<b>Год ${i}</b><span><i class="h"></i>Отели <em>${money(CS.cum[i])}</em></span><span><i class="l"></i>Lavita <em>${money(CS.total)}</em></span>`; t.style.left = Math.min(r.width - 190, Math.max(0, x / k + 12)) + 'px';
}
function calcView(){
  return head('Расчёт выгоды', 'Покажите клиенту, сколько стоит тот же отдых в отелях') + `<div id="xbox">${xHtml()}</div>`;
}
function xHtml(){
  const c = CATS[X.cat], price = xPrice(), s = CS = sums({...X, price}), f = forecast(c, X.n, X.ry, X.grow, price), h = D.hotels.find(x => x.id === X.hotel) || D.hotels[0], key = 'lav:' + X.cat + '-' + X.mem;
  const seg = (k, l) => `<div class="seg" data-x="${k}">${l.map(([v, n]) => `<button type="button" aria-pressed="${String(X[k]) === String(v)}" data-v="${v}">${n}</button>`).join('')}</div>`;
  const fld = (l, h) => `<div class="xf"><span>${l}</span>${h}</div>`;
  return `<div class="xcols"><section class="card xin"><h3>Кто едет</h3>
    ${fld('Категория', seg('cat', D.cats.map(c => [c.id, c.name])))}
    ${fld('Формат', seg('mem', D.mems.map(m => [m.id, m.name])))}
    ${fld('Гостей', seg('guests', Array.from({length:c.guests - 1}, (_, i) => [i + 2, i + 2])))}
    ${fld('Недель в год', seg('n', [1, 2, 3, 4].map(n => [n, n])))}
    <div class="cgrid"><label class="fl sm"><span>Цена за неделю, £</span><input data-xi="price" type="number" min="0" step="100" value="${price}"></label>
    <label class="fl sm"><span>Отель растёт в цене, % в год</span><input data-xi="growth" type="number" min="0" max="15" step="1" value="${X.growth}"></label></div>
    <label class="fl sm"><span>С чем сравниваем (июль, 7 ночей)</span><select data-xi="hotel">${D.hotels.map(x => `<option value="${x.id}"${X.hotel === x.id ? ' selected' : ''}>${esc(x.n)} · ${money(hotelWeek(x.id, X.guests))}</option>`).join('')}</select></label>
    <button type="button" class="btn go wide" data-act="x-add" data-key="${key}">${ic('plus')} ${inOffer(key) ? 'Обновить в КП' : 'Добавить в КП'}</button></section>
  <div class="xout"><section class="xhero"><div class="eyebrow">${esc(c.name)} ${MEMS[X.mem].name}</div><h2>25 лет в Lavita стоят как <i>${I18.lang === 'en' ? s.times.toFixed(1) : dec(s.times)}</i> ${s.times < 1.05 && s.times > .95 ? 'поездка' : 'поездки'} в отель</h2>
    <div class="xk"><div><b>${money(s.night)}</b><span>ночь на всех</span></div><div><b>${money(s.guest)}</b><span>ночь на гостя</span></div><div><b>${s.even > 0 ? s.even + '-й год' : 'нет'}</b><span>с него дешевле отелей</span></div><div><b>${money(Math.max(0, s.save))}</b><span>экономия за 25 лет</span></div></div></section>
  <section class="card"><h3>Расходы на отдых за 25 лет</h3>${chart(s)}
    <details class="xt"><summary>Показать таблицей</summary><table class="st"><thead><tr><th>Год</th><th></th><th>Отели</th><th>Lavita</th></tr></thead><tbody>${[1, 2, 3, 5, 10, 15, 20, 25].map(i => `<tr><td>${i}</td><td></td><td>${money(s.cum[i])}</td><td>${money(s.total)}</td></tr>`).join('')}</tbody></table></details>
    <p class="muted"><span>Сравнение по июльским ценам из презентации застройщика.</span> <span>${esc(h.n)}</span>: <span>${money(s.hw)} за поездку.</span> <span>Питание, услуги отеля и возможный ежегодный взнос Lavita в расчёт не входят.</span></p></section>
  <section class="card fc-box"><div class="ch"><h3>Если неделю сдавать</h3><span class="chip-w">прогноз застройщика, не гарантия</span></div>
    <label class="fl"><span>Сколько лет из первых пяти клиент сдаёт неделю: <b>${X.ry}</b></span><input type="range" min="0" max="5" step="1" data-xi="ry" value="${X.ry}"></label>
    <div class="xk lt"><div><b>${money(f.rent)}</b><span>чистая аренда за 5 лет</span></div><div><b>${money(c.grow5 * X.n)}</b><span>рост стоимости 45% за 5 лет</span></div><div><b>${money(f.rent + c.grow5 * X.n)}</b><span>вместе за 5 лет</span></div><div><b>${PC(dec((f.rent + c.grow5 * X.n) / f.base * 100, 0))}</b><span>от цены программы</span></div></div>
    <p class="hint">${ic('alert')} <span>Клиентам из ЕС и Великобритании этот блок не показывайте: там запрещено рекламировать таймшер как инвестицию. В КП он выключен, пока вы сами его не включите.</span></p></section></div></div>`;
}
function xPaint(focus){store.set('lv-calc', X); const b = $('#xbox'); if (!b) return; b.innerHTML = xHtml(); if (focus) {const e = $('[data-xi="' + focus + '"]', b); if (e) e.focus()}}

/* ---------- about the resort ---------- */
let MAPF = 'all', MAPP = -1;
function mapHtml(){
  const P = D.map.places, [lx, ly] = D.map.lav;
  return `<div class="lmap"><div class="lm-p"><img src="${img('map')}" alt="Lavita на карте побережья"><span class="lpin me" style="left:${lx}%;top:${ly}%"><img src="img/sun-w.png" alt=""><b>Lavita</b></span>
    ${P.map(([n, km, , k, x, y], i) => MAPF !== 'all' && MAPF !== k ? '' : `<button type="button" class="lpin k-${k}${MAPP === i ? ' on' : ''}${x > 70 ? ' er' : x < 25 ? ' el' : ''}" style="left:${x}%;top:${y}%" data-act="mp" data-i="${i}" title="${esc(n)}"><i></i><b>${esc(n)}</b></button>`).join('')}</div>
  <div class="lm-l"><div class="seg sm">${[['all', 'Все'], ['hotel', 'Отели'], ['see', 'Марины, гольф, замок']].map(([v, n]) => `<button type="button" data-act="mpf" data-v="${v}" aria-pressed="${MAPF === v}">${n}</button>`).join('')}</div>
    <ul class="dist">${P.map(([n, km, min, k], i) => MAPF !== 'all' && MAPF !== k ? '' : `<li class="${MAPP === i ? 'on' : ''}"><button type="button" data-act="mp" data-i="${i}">${esc(n)}</button><b>${km} км · ${min} мин</b></li>`).join('')}</ul></div></div>`;
}
function lavView(){
  return `<section class="phero" style="background-image:linear-gradient(180deg,rgba(31,28,11,.05),rgba(31,28,11,.78)),url(${img('sunset')})"><div><img class="plogo" src="img/logo-w.png" alt="Lavita Beach Resort"><h1>Курорт, в который <i>возвращаются</i></h1><p>Каплыджа, восточное побережье Северного Кипра: впереди море, позади горы Бешпармак. Первая линия, свой пляж, отель, спа, рестораны и казино на одной территории.</p>
  <div class="pacts"><a class="btn sm gold" href="#/units">${ic('grid')} Подобрать программу</a><a class="btn sm ghost-w" href="#/ads">${ic('img')} Сделать рекламу</a></div></div></section>
  <div class="pfacts">${D.facts.map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>
  <div class="pcols"><section class="card"><h3>Что это за проект</h3><p>Lavita продаёт не недвижимость, а право пользования (RTU). Клиент один раз платит и 25 лет получает на курорте 7 ночей в год.</p><p>За курорт отвечает управляющая компания: уборка, ремонт, бронирования, аренда. Участнику не нужно содержать квартиру ради двух недель отпуска.</p><p>Плановое открытие: декабрь 2029 года. Первое лето на курорте: 2030 год.</p></section>
  <section class="card"><h3>Почему клиенту стоит купить</h3><ul class="inv"><li><b>Проживание оплачено на 25 лет вперёд</b><span>Отели дорожают каждый год, а неделя клиента уже куплена.</span></li><li><b>Уровень отеля 5★</b><span>Ресепшен, уборка, рестораны, спа и пляж, а не съёмная квартира.</span></li><li><b>Неделя не пропадёт</b><span>Не едете в этом году: обменяйте её или сдайте.</span></li><li><b>Право можно передать</b><span>По данным сайта Lavita его можно передать, продать и унаследовать.</span></li></ul></section></div>
  <section class="card"><h3>Silver или Gold</h3><div class="sg">${D.mems.map(m => `<article class="m-${m.id}"><img src="${img(m.img, 1)}" alt=""><div><h4>${m.name}</h4><em>${m.lead}</em><ul class="feat one">${m.list.map(f => `<li>${ic('check')}${esc(f)}</li>`).join('')}</ul><p><b>Кому подойдёт.</b> <span>${esc(m.who)}</span></p></div></article>`).join('')}</div></section>
  <section class="card"><h3>Всё на одной территории</h3><div class="am">${D.amen.map(([n, p, l]) => `<article><div style="background-image:url(${img(p, 1)})"></div><h4>${n}</h4><ul>${l.map(x => `<li>${x}</li>`).join('')}</ul></article>`).join('')}</div></section>
  <section class="card"><h3>Что рядом</h3><p class="muted">Расстояния примерные, из презентации. До Кирении около 40 минут, до аэропорта Эрджан около 55 минут.</p><div id="lmap">${mapHtml()}</div></section>
  <section class="card"><h3>Галерея</h3>${gallery(D.gallery, 'g8')}<p class="muted">Визуализации застройщика.</p></section>
  <section class="card open"><h3>Что ещё уточнить у застройщика</h3><p class="muted">Этого нет ни в презентации, ни на сайте. Клиент об этом спросит, поэтому узнайте заранее в отделе продаж.</p><ul class="feat one">${D.open.map(x => `<li>${ic('alert')}${esc(x)}</li>`).join('')}</ul></section>`;
}

/* ---------- questions of clients ---------- */
function faqView(){
  return head('Вопросы клиентов', 'Готовые ответы и короткие речи под разных клиентов. Нажмите «Скопировать» и отправьте') + `
  <div class="pitch">${window.LVFAQ.pitch.map(([n, p, t], i) => `<article class="card"><div class="arch sm" style="background-image:url(${img(p, 1)})"></div><h3>${n}</h3><p id="pt${i}">${t}</p><button class="btn sm line" data-act="cpt" data-t="pt${i}">${ic('copy')} <span>Скопировать</span></button></article>`).join('')}</div>
  <section class="card"><h3>Частые вопросы</h3><div class="faq">${window.LVFAQ.qa.map(([q, a, o], i) => `<details${i ? '' : ' open'}><summary><b>${q}</b>${o ? '<em>уточнить у застройщика</em>' : ''}</summary><p id="qa${i}">${a}</p><button class="lnk" data-act="cpt" data-t="qa${i}">${ic('copy')} <span>Скопировать ответ</span></button></details>`).join('')}</div></section>
  <section class="card open"><h3>Как говорить о доходе</h3><p>Доход от аренды и рост стоимости это прогноз застройщика, а не обещание. Говорите «по прогнозу» и не называйте сумму гарантированной.</p><p>В Евросоюзе и Великобритании закон запрещает рекламировать и продавать таймшер как инвестицию. Клиентам оттуда рассказывайте про отдых и экономию, а блок с прогнозом в КП не включайте.</p></section>`;
}

/* ---------- offer panel: kp.js ---------- */
/* price, number of weeks and the week itself, inside the card of a programme */
function kpUnit(it, u){
  const c = typeOf(u), n = Math.max(1, num(it.n) || 1);
  return `<div class="kw"><div class="kw-r"><label><span>Цена за неделю, £</span><input type="number" min="0" step="100" inputmode="numeric" data-it="price" data-key="${u.key}" value="${it.price}"></label><label><span>Недель в год</span><select data-it="n" data-key="${u.key}">${[1, 2, 3, 4].map(x => `<option${n === x ? ' selected' : ''}>${x}</option>`).join('')}</select></label></div>
  ${u.mem === 's' ? Array.from({length:n}, (_, i) => `<select class="kw-w" data-it="w${i}" data-key="${u.key}" aria-label="Неделя"><option value="0">Неделю подберём вместе</option>${WEEKS.map(w => {const st = weekSt(u.t, w.n); return `<option value="${w.n}"${(it.weeks || [])[i] === w.n ? ' selected' : ''}${st === 's' ? ' disabled' : ''}>Неделя ${w.n} · ${weekDates(w.n)}${st === 'n' ? '' : ' · ' + ST[st].toLowerCase()}</option>`}).join('')}</select>`).join('') : '<small>Даты клиент выбирает каждый год</small>'}</div>`;
}
/* under the switch «Прогноз дохода» */
function kpExtras(o){
  const ry = o.ry == null ? 5 : o.ry, f = o.items.reduce((a, it) => {const u = UK[it.key]; return u ? a + forecast(typeOf(u), Math.max(1, num(it.n) || 1), ry, o.grow !== false, it.price).all : a}, 0);
  return `<div class="kx"><div class="kx-t"><span>Прогноз за 5 лет ≈</span><b>${money(f)}</b></div>
    <label class="fl sm"><span>Сколько лет из пяти клиент сдаёт неделю</span><select data-of="ry">${[5, 4, 3, 2, 1, 0].map(n => `<option value="${n}"${ry === n ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
    <div class="seg sm" data-ofg><button type="button" data-v="1" aria-pressed="${o.grow !== false}">С ростом стоимости 45%</button><button type="button" data-v="0" aria-pressed="${o.grow === false}">Только аренда</button></div>
    <p class="fxhint warn">В КП будет написано, что это прогноз, а не гарантия. Клиентам из ЕС и Великобритании этот блок не отправляйте: таймшер там нельзя рекламировать как инвестицию.</p></div>`;
}
/* what the comparison with hotels is counted for */
function kpFields(o){
  if (!o.show.schedule) return '';
  const max = Math.max(2, ...o.items.map(it => UK[it.key] ? typeOf(UK[it.key]).guests : 2));
  return `<h4>Сравнение с отелем</h4><div class="two"><label class="fl sm"><span>Гостей в поездке</span><select data-of="guests"><option value="0">максимум в категории</option>${Array.from({length:max - 1}, (_, i) => i + 2).map(n => `<option value="${n}"${+o.guests === n ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
  <label class="fl sm"><span>Отель</span><select data-of="hotel">${D.hotels.map(h => `<option value="${h.id}"${(o.hotel || 'avg') === h.id ? ' selected' : ''}>${esc(h.n)}</option>`).join('')}</select></label></div>`;
}

/* ---------- my offers ---------- */
function offersView(){
  return head('Мои КП', OFFERS.length ? OFFERS.length + ' ' + plural(OFFERS.length, 'предложение', 'предложения', 'предложений') : 'Сохранённые предложения появятся здесь') +
  (OFFERS.length ? `<div class="olist">${OFFERS.map(o => `<article class="oc"><div class="oc-ph" style="background-image:url(${img(UK[o.items[0] && o.items[0].key] ? cover(UK[o.items[0].key]) : 'lagoon', 1)})"></div><div class="oc-b"><b>${esc(offerName(o))}</b><span${FX.attr(o)}>${o.items.length} ${plural(o.items.length, 'программа', 'программы', 'программ')} · ${money(offerTotal(o))} · ${o.brand !== 'agent' ? 'логотип Lavita' : 'логотип агентства'}</span><small><span data-notr>${fdate(o.updated)}</span> · ${KP.sentLine(o)}</small></div>
  <div class="oc-a"><button class="btn sm line" data-act="open" data-id="${o.id}">${ic('edit')} Открыть</button><button class="btn sm line" data-act="dup" data-id="${o.id}">${ic('copy')} Копия</button><button class="mini" data-act="del" data-id="${o.id}" title="Удалить">${ic('trash')}</button></div></article>`).join('')}</div>`
  : `<div class="emptybig">${ic('doc')}<h3>Пока нет сохранённых КП</h3><p>Нажмите «В КП» на карточке программы, и предложение сохранится само.</p><a class="btn gold" href="#/units">Начать подбор</a></div>`);
}

/* ---------- materials & profile ---------- */
function docsView(){
  const f = (n, t, p) => `<article class="card dc"><div class="dc-ph" style="background-image:url(${img(p, 1)})"></div><h3>${n}</h3><p>${t}</p>`;
  const link = (u, t, i = 'down') => `<button type="button" class="dl" data-act="dl" data-u="${u}">${ic(i)} <span>${t}</span></button>`;
  return head('Материалы', 'Презентации застройщика, рендеры и логотипы') + `<div class="docs">
  ${f('Презентация', '22 страницы: концепция, форматы, инфраструктура, цены', 'entrance')}<div class="dc-l">${link('files/Lavita-presentation-RU.pdf', 'Русская версия, 8 МБ')}${link('files/Lavita-presentation-EN.pdf', 'Английская версия, 8 МБ')}</div></article>
  ${f('Логотипы', 'PNG на прозрачном фоне', 'aerial')}<div class="dc-l">${link('img/logo.png', 'Логотип, оливковый')}${link('img/logo-w.png', 'Логотип, белый')}${link('img/orn-r.png', 'Фирменный орнамент')}</div></article>
  ${f('Готовая реклама', 'Картинки и тексты с вашими контактами', 'walk')}<div class="dc-l"><a href="#/ads">${ic('img')} Открыть раздел рекламы</a><a href="#/faq">${ic('chat')} Ответы на вопросы клиентов</a></div></article></div>
  <p class="hint">${ic('alert')} <span>В презентации есть страница с прогнозом дохода. Клиентам из ЕС и Великобритании её не отправляйте, вместо неё соберите КП.</span></p>
  <section class="card"><h3>Рендеры в полном размере</h3><p class="muted">Нажмите на фото, чтобы скачать.</p><div class="phg">${['lagoon', 'sunset', 'terrace', 'entrance', 'porte', 'balcony', 'arches', 'walk', 'coast', 'aerial', 'living', 'kitchen', 'bed', 'bed2', 'bed3', 'reception', 'casino2', 'family'].map(n => `<button type="button" data-act="dl" data-u="img/${n}.jpg" style="background-image:url(${img(n, 1)})" aria-label="Скачать фото"><i>${ic('down')}</i></button>`).join('')}</div></section>
  <section class="card"><h3>Отдел продаж Lavita</h3><div class="contacts">${D.company.phones.map(([p, l]) => `<a href="https://wa.me/${p.replace(/\D/g, '')}" target="_blank" rel="noopener">${ic('wa')} ${p}</a>`).join('')}${D.company.emails.map(e => `<a href="mailto:${e}">${ic('doc')} ${e}</a>`).join('')}<a href="${D.company.site}" target="_blank" rel="noopener">${ic('tour')} lavitabeachresort.com</a></div></section>`;
}
function meView(){
  return head('Профиль', 'Эти данные попадают в КП как ваши контакты') + `<section class="card prof"><form id="proff">
  <div class="two"><label class="fl"><span>Имя</span><input name="fn" value="${esc(ME.fn)}"></label><label class="fl"><span>Фамилия</span><input name="ln" value="${esc(ME.ln)}"></label></div>
  <div class="two"><label class="fl"><span>Агентство</span><input name="agency" value="${esc(ME.agency)}"></label><label class="fl"><span>Должность</span><input name="role" value="${esc(ME.role || '')}" placeholder="Эксперт по отдыху и недвижимости"></label></div>
  <div class="two"><label class="fl"><span>Телефон / WhatsApp (логин)</span><input value="${esc(ME.phone)}" disabled></label><label class="fl"><span>Email</span><input name="email" value="${esc(ME.email || '')}"></label></div>
  <div class="two"><label class="fl"><span>Город / страна</span><input name="city" value="${esc(ME.city || '')}"></label><label class="fl"><span>Сайт или Instagram</span><input name="web" value="${esc(ME.web || '')}"></label></div>
  <div class="logo-up"><div class="lp">${ME.logo ? `<img src="${ME.logo}" alt="Логотип">` : ic('img')}</div><div><b>Логотип агентства</b><span>Для КП и рекламы с логотипом агентства. PNG или JPG, лучше на прозрачном фоне.</span><label class="btn sm line"><input type="file" accept="image/*" id="logof" hidden> Загрузить</label>${ME.logo ? '<button type="button" class="btn sm ghost" data-act="rmlogo">Убрать</button>' : ''}</div></div>
  <button class="btn gold">Сохранить</button></form></section>`;
}

/* ---------- PDF / share ---------- */
let DL = null; try {if (window.claude && window.claude.use) window.claude.use('downloads').then(x => DL = x).catch(() => {})} catch (e) {}
const TR = {а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'e',ж:'zh',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'h',ц:'ts',ч:'ch',ш:'sh',щ:'sch',ъ:'',ы:'y',ь:'',э:'e',ю:'yu',я:'ya'};
const latin = s => String(s).replace(/[а-яё]/gi, c => {const l = TR[c.toLowerCase()] || ''; return c === c.toLowerCase() ? l : l.charAt(0).toUpperCase() + l.slice(1)}).replace(/№\s*/g, 'No ').replace(/[^\w.\- ]+/g, ' ').replace(/\s+/g, ' ').trim();
const fname = () => ('Lavita ' + latin(offerName(OFFER)).slice(0, 60) + ' ' + fdate(today())).trim().replace(/ /g, '_') + '.pdf';
const pdfCtx = () => ({D, UK, typeOf, memOf, ulabel, uname, guestsText, WEEKS, SEAS, weekDates, weeksText, itemTotal, sums, forecast, hotelWeek, fg, money, dec, plural, img, dmy, tr:s => I18.tr(s, kpLang()), pct:v => I18.pct ? I18.pct(v, kpLang()) : v + '%'});
async function saveFile(blob, name){
  if (DL) {try {await DL.save({filename:name, data:blob}); return true} catch (e) {if (e && /declin|cancel|abort|denied/i.test(e.code || e.name || e.message || '')) return false}}
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); return true;
}
const download = blob => saveFile(blob, fname());
async function dlFile(u){
  toast('Готовлю файл…', 20000);
  try {const r = await fetch(u); if (!r.ok) throw new Error(r.status); toast(await saveFile(await r.blob(), u.split('/').pop().replace(/^(?!Lavita)/, 'Lavita-')) ? 'Файл скачан' : 'Скачивание отменено')}
  catch (e) {toast('Не удалось скачать файл. Попробуйте ещё раз', 4000)}
}
function waText(){
  const KL = kpLang(), T = x => I18.tr(x, KL), cc = OFFER.brand !== 'agent', many = OFFER.items.length > 1, L = [], put = (...x) => L.push(...x);
  put('*' + T('Коммерческое предложение') + '*', 'Lavita Beach Resort · ' + T('Северный Кипр'));
  OFFER.items.forEach((it, i) => {
    const u = UK[it.key]; if (!u) return; const c = typeOf(u), s = sums({price:it.price, n:it.n, guests:fg(OFFER, u), hotel:OFFER.hotel});
    put('', (many ? (i + 1) + '. ' : '🏝 ') + '*' + uname(u) + '*', T(c.m2 + ' м²') + ' · ' + c.rooms + ' · ' + T(guestsText(c.guests)));
    const w = u.mem === 's' ? (it.weeks || []).slice(0, s.n) : [];
    if (w.length) w.forEach(x => put('📅 ' + T('Неделя ' + x) + ': ' + T(weekDates(x)) + ', ' + T('каждый год'))); else put('📅 ' + T(u.mem === 's' ? 'Своя неделя каждый год, подберём вместе' : 'Гибкая неделя: даты выбираете каждый год'));
    put('🔑 ' + T('Право пользования 25 лет по договору'), '', '💷 ' + T('Стоимость') + ': *' + money(s.total) + '*');
    if (s.n > 1) put('• ' + s.n + ' ' + T(plural(s.n, 'неделя', 'недели', 'недель') + ' в год') + ' × ' + money(it.price));
    put('• ' + money(s.year) + ' ' + T('в год'), '• ' + money(s.night) + ' ' + T('за ночь на всю компанию'));
    if (OFFER.show.schedule) put('', '🏨 ' + T('Столько же ночей в отеле 5★ в июле') + ': ≈ ' + money(s.hw), '• ' + T('25 лет в Lavita стоят как') + ' ' + T(dec(s.times) + ' поездки в отель'));
    if (OFFER.show.extras) {const f = forecast(c, s.n, OFFER.ry == null ? 5 : OFFER.ry, OFFER.grow !== false, it.price); put('', '📈 ' + T('Прогноз застройщика за 5 лет') + ': ≈ ' + money(f.all) + (I18.tr(' (не гарантия)', KL)))}
  });
  if (many) put('', T('Итого по предложению') + ': *' + money(offerTotal(OFFER)) + '*');
  if (OFFER.show.project) put('', '🌊 ' + T('На курорте: свой пляж, бассейны, аквапарк, спа, рестораны, детские зоны'));
  put('🔁 ' + T('Свою неделю можно прожить, обменять или сдать'));
  if (OFFER.note) put('', '💬 ' + OFFER.note);
  put('', '📎 ' + T('Фото и подробный расчёт в PDF.'));
  const me = KP.contact(), [tel, dep] = D.company.phones[0];
  if (me) put('', T('Ваш агент') + ': *' + [me.fn, me.ln].filter(Boolean).join(' ') + '*' + (me.agency ? ', ' + me.agency : ''), '📞 ' + me.phone + (me.email ? '\n✉️ ' + me.email : ''));
  if (cc) put('', D.company.name + ', ' + T(dep), '📞 ' + tel);
  return FX.wa(L.join('\n'), OFFER, {main:x => /^💷/.test(x) || x.startsWith(T('Итого по предложению'))});
}
/* ---------- dialogs & lightbox ---------- */
const dlg = $('#dlg');
let PENDING = null;
function showDlg(html, cls = ''){$('.dbody', dlg).innerHTML = html; dlg.className = 'dlg ' + cls; if (!dlg.open) dlg.showModal()}
function dlgClose(){if (dlg.open) dlg.close()}
function lightbox(list, i){
  const go = n => {i = (n + list.length) % list.length; $('#lbimg').src = img(list[i]); $('#lbn').textContent = (i + 1) + ' / ' + list.length};
  showDlg(`<div class="lb"><img id="lbimg" alt=""><button class="lbp" data-act="lbp" aria-label="Назад">${ic('back')}</button><button class="lbn" data-act="lbn" aria-label="Вперёд">${ic('arrow')}</button><span id="lbn"></span></div>`, 'lbd');
  go(i); dlg._lb = go; dlg._i = () => i;
}

/* ---------- admin ---------- */
let ADM = {login:sessionStorage.getItem('lv-admin-login') || '', key:sessionStorage.getItem('lv-admin') || '', tab:'agents', data:null, q:'', c:'jun', brush:'r', busy:false, err:''};
const fdt = v => {if (!v) return '—'; const d = new Date(v); return isNaN(d) ? esc(v) : pad(d.getDate()) + '.' + pad(d.getMonth() + 1) + '.' + d.getFullYear() + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes())};
async function adminLoad(){
  ADM.busy = true; ADM.err = ''; if (route().v === 'admin') render();
  const r = await api('admin', {adminLogin:ADM.login, admin:ADM.key});
  ADM.busy = false;
  if (r && r.ok) {ADM.data = r; applyStatus(r.units); sessionStorage.setItem('lv-admin-login', ADM.login); sessionStorage.setItem('lv-admin', ADM.key)}
  else {ADM.err = r && r.error === 'admin' ? 'Неверный логин или пароль.' : errText(r); if (r && r.error === 'admin') {ADM.key = ''; sessionStorage.removeItem('lv-admin')}}
  if (route().v === 'admin') render();
}
function adminView(){
  const top = `<header class="adm-top"><div class="wrap">${brandHtml(true)}<b class="adm-title">Админка</b>${ADM.data ? `<nav>${[['agents', 'Агенты'], ['offers', 'КП'], ['sends', 'Реестр'], ['units', 'Недели'], ['stats', 'Статистика']].map(([k, n]) => `<button aria-pressed="${ADM.tab === k}" data-act="atab" data-k="${k}">${n}</button>`).join('')}</nav><div class="adm-r">${langHtml('dk')}<button class="btn sm ghost-w" data-act="aload">Обновить</button><button class="btn sm ghost-w" data-act="aout">Выйти</button></div>` : `<div class="adm-r">${langHtml('dk')}<a class="btn sm ghost-w" href="#/">На сайт</a></div>`}</div></header>`;
  if (!SRV) return top + `<main class="wrap adm"><section class="card adm-login"><h3>Админка готовится</h3><p>Админка откроется, как только будет подключена база агентов.</p></section></main>`;
  if (!ADM.data) return top + `<main class="wrap adm"><form class="card adm-login" id="admf"><div class="eyebrow dk">Lavita · портал агента</div><h3>Вход администратора</h3><label class="fl"><span>Логин</span><input name="login" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" value="${esc(ADM.login || (D.demo && !D.api ? 'demo' : ''))}" required></label><label class="fl"><span>Пароль</span><span class="pw"><input name="key" type="password" autocomplete="current-password" value="${esc(ADM.key || (D.demo && !D.api ? window.LVDemo.password : ''))}" required><button type="button" class="eyeb" data-act="eyepass" aria-label="Показать пароль">${ic('eye')}</button></span></label>${D.demo && !D.api ? `<p class="hint">${ic('check')} Это демо: пароль уже вписан, нажмите «Войти».</p>` : ''}<div class="err">${esc(ADM.err)}</div><button class="btn gold wide"${ADM.busy ? ' disabled' : ''}>${ADM.busy ? 'Проверяю…' : 'Войти'}</button></form></main>`;
  const d = ADM.data, ag = d.agents || [], of = d.offers || [], wk = Date.now() - 7 * 864e5;
  const wks = D.cats.flatMap(c => WEEKS.map(w => weekSt(c.id, w.n))), cnt = k => wks.filter(x => x === k).length;
  const kpi = `<div class="adm-k"><div><b>${ag.length}</b><span>агентов</span></div><div><b>${ag.filter(a => new Date(a.created) > wk).length}</b><span>новых за 7 дней</span></div><div><b>${of.length}</b><span>КП собрано</span></div><div><b>${cnt('s')}</b><span>недель продано · в резерве ${cnt('r')}</span></div></div>`;
  let body = '';
  const q = ADM.q.toLowerCase();
  if (ADM.tab === 'agents') {
    const list = ag.filter(a => !q || Object.values(a).join(' ').toLowerCase().includes(q)).sort((a, b) => String(b.created).localeCompare(String(a.created)));
    body = `<div class="adm-bar"><label class="srch">${ic('eye')}<input type="search" data-adm="q" placeholder="Поиск: имя, агентство, телефон, email" value="${esc(ADM.q)}"></label><button class="btn sm line" data-act="acsv">${ic('copy')} Скопировать таблицу</button>${D.demo && !D.api ? `<button class="btn sm line" data-act="aseed">${ag.some(a => /^DEMO/.test(a.id)) ? 'Убрать примеры' : 'Показать на примерах'}</button>` : ''}</div>
    <div class="scroll"><table class="ut adm-t"><thead><tr><th>Агент</th><th>Агентство</th><th>Телефон</th><th>Email</th><th>Регистрация</th><th>Последний вход</th><th>КП</th><th></th></tr></thead><tbody>${list.map(a => {const ph = String(a.phone || '').replace(/\D/g, ''); return `<tr class="${a.blocked ? 'blk' : ''}"><td><b>${esc(a.fn + ' ' + a.ln)}</b>${a.role ? `<small>${esc(a.role)}</small>` : ''}${a.city ? `<small>${esc(a.city)}</small>` : ''}</td><td>${esc(a.agency)}</td><td class="nw"><a href="https://wa.me/${ph}" target="_blank" rel="noopener">${ic('wa')} ${esc(a.phone)}</a></td><td>${a.email ? `<a href="mailto:${esc(a.email)}">${esc(a.email)}</a>` : '—'}${a.google ? '<small>вход через Google</small>' : ''}</td><td class="nw">${fdt(a.created)}</td><td class="nw">${fdt(a.lastLogin)}${a.logins ? `<small>${esc(a.logins)} ${plural(+a.logins, 'вход', 'входа', 'входов')}</small>` : ''}</td><td>${esc(a.offers || 0)}</td><td class="nw"><button class="mini" title="Сбросить пароль" data-act="areset" data-id="${esc(a.id)}">${ic('lock')}</button> <button class="mini${a.blocked ? ' on' : ''}" title="${a.blocked ? 'Разблокировать' : 'Заблокировать'}" data-act="ablock" data-id="${esc(a.id)}" data-b="${a.blocked ? 0 : 1}">${ic('x')}</button> <button class="mini" title="Удалить агента" data-act="adel" data-id="${esc(a.id)}">${ic('trash')}</button></td></tr>`}).join('') || '<tr><td colspan="8" class="muted">Пока никто не зарегистрировался.</td></tr>'}</tbody></table></div>`;
  } else if (ADM.tab === 'offers') {
    const list = of.filter(o => !q || Object.values(o).join(' ').toLowerCase().includes(q)).sort((a, b) => String(b.updated).localeCompare(String(a.updated)));
    body = `<div class="adm-bar"><label class="srch">${ic('eye')}<input type="search" data-adm="q" placeholder="Поиск: агент, программа" value="${esc(ADM.q)}"></label><button class="btn sm line" data-act="ocsv">${ic('copy')} Скопировать таблицу</button></div>
    <div class="scroll"><table class="ut adm-t"><thead><tr><th>Обновлено</th><th>Агент</th><th>Программы</th><th>Сумма</th><th>Оформление</th><th>Статус</th></tr></thead><tbody>${list.map(o => `<tr><td class="nw">${fdt(o.updated)}</td><td><b>${esc(o.agent)}</b><small>${esc(o.phone)}</small></td><td>${esc(o.units.split(', ').map(k => UK[k] ? uname(UK[k]) : k).join('; '))}</td><td class="nw">${money(o.total)}</td><td>${esc(o.brand)}</td><td>${esc(o.status)}</td></tr>`).join('') || '<tr><td colspan="6" class="muted">КП пока нет.</td></tr>'}</tbody></table></div>`;
  } else if (ADM.tab === 'sends') body = KP.regView(d);
  else if (ADM.tab === 'stats') {
    const hot = {}; of.forEach(o => String(o.units || '').split(', ').filter(Boolean).forEach(k => hot[k] = (hot[k] || 0) + 1));
    const top = Object.entries(hot).sort((a, b) => b[1] - a[1]).slice(0, 12);
    const agTop = [...ag].sort((a, b) => (+b.offers || 0) - (+a.offers || 0)).slice(0, 10);
    body = `<h3>Недели Silver</h3><div class="scroll"><table class="ut adm-t sm"><thead><tr><th>Категория</th><th>Свободна</th><th>Резерв</th><th>Продана</th><th>Не отмечена</th></tr></thead><tbody>${D.cats.map(c => {const n = k => WEEKS.filter(w => weekSt(c.id, w.n) === k).length; return `<tr><td><b>${esc(c.name)}</b></td><td>${n('a')}</td><td>${n('r')}</td><td>${n('s')}</td><td>${n('n')}</td></tr>`}).join('')}</tbody></table></div>
    <div class="pcols"><div><h3>Чаще всего в КП</h3><table class="ut adm-t sm"><tbody>${top.map(([k, n]) => `<tr><td>${UK[k] ? esc(uname(UK[k])) : esc(k)}</td><td>${UK[k] ? ST[UK[k].st] : ''}</td><td><b>${n}</b></td></tr>`).join('') || '<tr><td class="muted">КП пока нет.</td></tr>'}</tbody></table></div>
    <div><h3>Самые активные агенты</h3><table class="ut adm-t sm"><tbody>${agTop.map(a => `<tr><td><b>${esc(a.fn + ' ' + a.ln)}</b><small>${esc(a.agency)}</small></td><td>${esc(a.phone)}</td><td><b>${esc(a.offers || 0)}</b> КП</td></tr>`).join('') || '<tr><td class="muted">Агентов пока нет.</td></tr>'}</tbody></table></div></div>`;
  } else {
    body = `<div class="adm-bar"><div class="seg">${D.cats.map(c => `<button aria-pressed="${ADM.c === c.id}" data-act="acat" data-c="${c.id}">${esc(c.name)}</button>`).join('')}</div></div>
    <h3>Отметка недель Silver</h3><p class="muted">Выберите отметку и нажимайте на недели. Агенты увидят её сразу.</p>
    <div class="seg brush">${[['a', 'Свободна'], ['r', 'Резерв'], ['s', 'Продана'], ['n', 'Снять отметку']].map(([v, n]) => `<button class="st-${v}" data-act="abrush" data-v="${v}" aria-pressed="${ADM.brush === v}">${n}</button>`).join('')}</div>
    ${calHtml(ADM.c, 'awk', [], 1)}<div class="cal-l"><span><i class="st-a"></i>Свободна</span><span><i class="st-r"></i>Резерв</span><span><i class="st-s"></i>Продана</span><span><i></i>Не отмечена</span></div>
    <h3>Программы целиком</h3><div class="scroll"><table class="ut adm-t sm"><thead><tr><th>Программа</th><th>Средняя цена</th><th>Статус на сайте</th></tr></thead><tbody>${UNITS.map(u => `<tr><td><b>${esc(uname(u))}</b><small>${memOf(u).t}</small></td><td class="nw">${money(u.price)}</td><td><div class="stbtns">${['a', 'r', 's'].map(k => `<button class="stb2 st-${k}" aria-pressed="${u.st === k}" data-act="ast" data-key="${u.key}" data-v="${k}">${ST[k]}</button>`).join('')}</div></td></tr>`).join('')}</tbody></table></div>`;
  }
  return top + `<main class="wrap adm">${ADM.tab === 'sends' ? '' : kpi}<section class="card">${body}</section></main>`;
}
function offersCsv(){
  const of = (ADM.data && ADM.data.offers) || [];
  return [['Дата', 'Агент', 'Телефон', 'Программы', 'Сумма', 'Оформление', 'Статус'].join('\t'), ...of.map(o => [fdt(o.updated), o.agent, o.phone, String(o.units || '').split(', ').map(k => UK[k] ? uname(UK[k]) : k).join('; '), Math.round(o.total || 0), o.brand, o.status].join('\t'))].join('\n');
}
function agentsCsv(){
  const ag = (ADM.data && ADM.data.agents) || [];
  return [['Имя', 'Фамилия', 'Агентство', 'Город', 'Телефон', 'Email', 'Регистрация', 'Последний вход', 'КП'].join('\t'), ...ag.map(a => [a.fn, a.ln, a.agency, a.city, a.phone, a.email, fdt(a.created), fdt(a.lastLogin), a.offers || 0].join('\t'))].join('\n');
}
async function adminAct(a, t){
  if (a === 'atab') {ADM.tab = t.dataset.k; ADM.q = ''; render(); return}
  if (a === 'acat') {ADM.c = t.dataset.c; redraw(); return}
  if (a === 'abrush') {ADM.brush = t.dataset.v; redraw(); return}
  if (a === 'awk') {
    const k = weekKey(t.dataset.c, +t.dataset.w), v = weekSt(t.dataset.c, +t.dataset.w) === ADM.brush ? 'n' : ADM.brush; if (t.dataset.busy) return; t.dataset.busy = 1; t.className = t.className.replace(/st-\w/, 'st-' + v);
    const r = await api('setStatus', {adminLogin:ADM.login, admin:ADM.key, key:k, status:v}); delete t.dataset.busy; if (r && r.ok) applyStatus(r.units); else toast(errText(r)); redraw(); return;
  }
  if (a === 'aseed') {await api('seed', {adminLogin:ADM.login, admin:ADM.key, on:!ADM.data.agents.some(x => /^DEMO/.test(x.id))}); adminLoad(); return}
  if (a === 'ast') {const k = t.dataset.key, v = t.dataset.v; if (UK[k].st === v) return; $$('[data-key="' + k + '"]').forEach(b => b.disabled = true); const r = await api('setStatus', {adminLogin:ADM.login, admin:ADM.key, key:k, status:v}); if (r && r.ok) {applyStatus(r.units); toast(uname(UK[k]) + ': ' + ST[v])} else toast(errText(r)); redraw(); return}
  if (a === 'ocsv') {try {await navigator.clipboard.writeText(offersCsv()); toast('Таблица КП скопирована')} catch (e) {toast('Не удалось скопировать')} return}
  if (a === 'aload') {adminLoad(); return}
  if (a === 'aout') {ADM = {...ADM, login:'', key:'', data:null}; sessionStorage.removeItem('lv-admin-login'); sessionStorage.removeItem('lv-admin'); render(); return}
  if (a === 'acsv') {try {await navigator.clipboard.writeText(agentsCsv()); toast('Таблица скопирована — вставьте в Excel или Google Таблицу')} catch (e) {toast('Не удалось скопировать')} return}
  const ag = ((ADM.data && ADM.data.agents) || []).find(x => x.id === t.dataset.id);
  if (a === 'areset' && ag) {showDlg(`<form class="wad" id="resetf" data-id="${esc(ag.id)}"><h3>Новый пароль</h3><p><b data-notr>${esc(ag.fn + ' ' + ag.ln)}, ${esc(ag.phone)}</b><br>Сообщите агенту новый пароль — он сможет поменять данные в профиле.</p><label class="fl"><span>Новый пароль (минимум 6 символов)</span><input name="np" minlength="6" required value="${Math.random().toString(36).slice(2, 10)}"></label><div class="err" id="reseterr"></div><div class="wad-a"><button class="btn gold">Сохранить пароль</button></div></form>`); return}
  if (a === 'ablock' && ag) {const r = await api('block', {adminLogin:ADM.login, admin:ADM.key, id:ag.id, blocked:t.dataset.b === '1'}); toast(r && r.ok ? (t.dataset.b === '1' ? 'Агент заблокирован' : 'Агент разблокирован') : errText(r)); adminLoad(); return}
  if (a === 'adel' && ag) {if (!t.classList.contains('sure')) {t.classList.add('sure'); toast('Нажмите ещё раз, чтобы удалить агента ' + ag.fn); setTimeout(() => t.classList.remove('sure'), 3000); return} const r = await api('deleteAgent', {adminLogin:ADM.login, admin:ADM.key, id:ag.id}); toast(r && r.ok ? 'Агент удалён' : errText(r)); adminLoad(); return}
}

/* ---------- router ---------- */
function route(){
  const h = location.hash.replace(/^#\/?/, '');
  const [v, a, b] = h.split('/').map(decodeURIComponent);
  return {v:v || '', a, b};
}
function render(){
  const r = route(), app = $('#app');
  if (r.v === 'admin') {dlgClose(); document.title = 'Админка · Lavita'; if (SRV && ADM.key && !ADM.data && !ADM.busy && !ADM.err) {adminLoad(); return} app.innerHTML = adminView(); return}
  document.title = 'Lavita · портал агента';
  if (r.v === 'login' || r.v === 'register') {
    if (ME) {location.hash = '#/units'; return}
    app.innerHTML = landing(); ADS.paint(); authDlg(r.v === 'register' ? 'reg' : 'login'); bindNav(); return;
  }
  /* the offer is a panel over the catalogue, not a page */
  if (ME && r.v === 'offer') {history.replaceState(null, '', '#/units'); render(); KP.open(); return}
  if (!ME || !r.v) {dlgClose(); app.innerHTML = landing(); bindNav(); ADS.paint(); if (r.v && !ME) {PENDING = location.hash; authDlg('login')} return}
  dlgClose();
  let body = '';
  const view = r.v === 'u' ? 'units' : r.v;
  if (r.v === 'units') body = unitsView();
  else if (r.v === 'u') body = unitView(r.b);
  else if (r.v === 'p') body = lavView();
  else if (r.v === 'calc') body = calcView();
  else if (r.v === 'offers') body = offersView();
  else if (r.v === 'ads') body = ADS.view();
  else if (r.v === 'faq') body = faqView();
  else if (r.v === 'docs') body = docsView();
  else if (r.v === 'me') body = meView();
  else {location.hash = '#/units'; return}
  app.innerHTML = shell(view, `<div class="view v-${r.v}">${body}</div>`);
  if (r.v !== 'u') CALC = null;
  window.scrollTo(0, 0);
  if (r.v === 'ads') ADS.paint();
  KP.after(r.v);
}
function bindNav(){const n = $('#nav'); if (!n) return; const f = () => n.classList.toggle('solid', scrollY > 40); f(); window.onscroll = f}
window.addEventListener('hashchange', render);

/* ---------- events ---------- */
document.addEventListener('click', async e => {
  const t = e.target.closest('[data-act],[data-f] button,[data-x] button,[data-ofg] button,[data-ad-set] button'); if (!t) return;
  if (!t.dataset.act) {
    const f = t.closest('[data-f]'), x = t.closest('[data-x]'), s = t.closest('[data-ad-set]');
    if (f) {F[f.dataset.f] = t.dataset.v; store.set('lv-filter', F); redraw(); return}
    if (x) {const k = x.dataset.x; X[k] = /cat|mem/.test(k) ? t.dataset.v : +t.dataset.v; if (k === 'cat') {X.price = 0; X.guests = CATS[X.cat].guests} xPaint(); return}
    if (s) {ADS.set(s.dataset.adSet, t.dataset.v); return}
    OFFER.grow = t.dataset.v === '1'; KP.touch(); KP.refresh(); return;
  }
  const a = t.dataset.act;
  if (/^a(tab|cat|brush|wk|seed|load|out|csv|reset|block|del|st)$/.test(a) || a === 'ocsv') return adminAct(a, t);
  if (KP.click(a, t, e)) return;
  if (/^ad-/.test(a)) return ADS.click(a, t);
  if (a === 'lang') return setLang(t.dataset.l);
  if (a === 'login') {location.hash = '#/login'; return}
  if (a === 'reg') {location.hash = '#/register'; return}
  if (a === 'gstep') {e.preventDefault(); if (GOOG) {GOOG.step = t.dataset.s; authDlg()} return}
  if (a === 'dclose') {dlgClose(); if (/^#\/(login|register)/.test(location.hash)) location.hash = '#/'; return}
  if (a === 'logout') return logout();
  if (a === 'menu') {$('#side').classList.toggle('open'); return}
  if (a === 'week-go') {WEEK0 = +t.dataset.w; CALC = null; const h = '#/u/lav/' + t.dataset.c + '-s'; if (location.hash === h) render(); else location.hash = h; return}
  if (a === 'week') return pickWeek(+t.dataset.w);
  if (a === 'price') {CALC.price = +t.dataset.v; refreshCalc(); return}
  if (a === 'calc-go') {if (CALC) {const u = UK[CALC.key]; X = {...X, cat:u.t, mem:u.mem, n:CALC.n, price:CALC.price, guests:CALC.guests}; store.set('lv-calc', X)} return}
  if (a === 'x-add') {const k = t.dataset.key, it = OFFER.items.find(i => i.key === k); if (it) Object.assign(it, {price:xPrice(), n:X.n}); OFFER.guests = X.guests; OFFER.hotel = X.hotel; if (it) {KP.touch(); KP.open(); return} CALC = {key:k, price:xPrice(), n:X.n, weeks:[]}; KP.click('addcalc', t, e); OFFER.guests = X.guests; OFFER.hotel = X.hotel; KP.touch(); return}
  if (a === 'mpf') {MAPF = t.dataset.v; MAPP = -1; $('#lmap').innerHTML = mapHtml(); return}
  if (a === 'mp') {MAPP = MAPP === +t.dataset.i ? -1 : +t.dataset.i; $('#lmap').innerHTML = mapHtml(); return}
  if (a === 'cpt') {const s = $('span', t), was = s.textContent; let ok = false; try {await navigator.clipboard.writeText($('#' + t.dataset.t).textContent); ok = true} catch (x) {} s.textContent = ok ? 'Скопировано' : 'Не удалось скопировать'; setTimeout(() => s.textContent = was, 1800); return}
  if (a === 'dl') return dlFile(t.dataset.u);
  if (a === 'lb') {lightbox(t.dataset.list.split(','), +t.dataset.i); return}
  if (a === 'lbp') {dlg._lb(dlg._i() - 1); return}
  if (a === 'lbn') {dlg._lb(dlg._i() + 1); return}
  if (a === 'eyepass') {const i = t.parentElement.querySelector('input'); i.type = i.type === 'password' ? 'text' : 'password'; return}
  if (a === 'del') {if (!t.classList.contains('sure')) {t.classList.add('sure'); t.title = 'Нажмите ещё раз, чтобы удалить'; toast('Нажмите ещё раз, чтобы удалить КП'); setTimeout(() => t.classList.remove('sure'), 3000); return} KP.remove(t.dataset.id); redraw(); return}
  if (a === 'rmlogo') {saveProfile({logo:''}); render(); return}
});
function setLang(L){if (L === I18.lang) return; const y = window.scrollY, reopen = dlg.open && /^#\/(login|register)/.test(location.hash); I18.set(L); if (!OFFER.items.length) {OFFER.lang = L; saveDraft()} if (dlg.open && !reopen) dlgClose(); render(); I18.watch(); window.scrollTo(0, y)}
document.addEventListener('input', e => {
  const el = e.target;
  if (el.dataset.c && el.closest('#calc')) return calcInput(e);
  if (el.dataset.xi === 'ry') {X.ry = +el.value; xPaint('ry'); return}
  if (el.dataset.adI) return ADS.input(el);
  if (el.dataset.adm === 'q') {ADM.q = el.value; const pos = el.selectionStart; redraw(); const i = $('[data-adm=q]'); i.focus(); i.setSelectionRange(pos, pos); return}
  KP.input(el);
});
/* week, price and number of weeks inside the offer panel */
function itemInput(el){
  const it = OFFER.items.find(i => i.key === el.dataset.key), k = el.dataset.it, v = Math.max(0, num(el.value)); if (!it) return;
  if (k === 'price') it.price = v || UK[it.key].price; else if (k === 'n') {it.n = v; it.weeks = (it.weeks || []).slice(0, v)}
  else {const i = +k.slice(1), w = it.weeks || []; while (w.length < i) w.push(0); w[i] = v; it.weeks = w.filter(Boolean)}
  if (CALC && CALC.key === it.key) CALC = null;
  KP.touch(); KP.refresh(); redraw();
}
document.addEventListener('change', e => {
  const el = e.target;
  if (el.dataset.c && el.closest('#calc')) return calcInput(e);
  if (el.dataset.xi && el.dataset.xi !== 'ry') {X[el.dataset.xi] = el.dataset.xi === 'hotel' ? el.value : Math.max(0, num(el.value)); xPaint(el.dataset.xi); return}
  if (el.dataset.it) return itemInput(el);
  if (el.dataset.of) {OFFER[el.dataset.of] = el.dataset.of === 'hotel' ? el.value : +el.value; KP.touch(); KP.refresh(); return}
  if (el.dataset.adI) return ADS.input(el);
  if (el.hasAttribute('data-lang')) return setLang(el.value);
  if (KP.change(el)) {if (el.dataset.kp === 'schedule') setTimeout(KP.refresh, 240); return}
  if (el.id === 'logof' && el.files[0]) {
    const f = el.files[0]; const r = new FileReader();
    r.onload = () => {const i = new Image(); i.onload = () => {let px = 420, d = ''; for (; px >= 120; px -= 60) {const c = document.createElement('canvas'), s = Math.min(1, px / Math.max(i.width, i.height)); c.width = Math.round(i.width * s); c.height = Math.round(i.height * s); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); d = c.toDataURL('image/png'); if (d.length > 46000) d = c.toDataURL('image/webp', .9); if (d.length < 46000) break} saveProfile({logo:d}); redraw(); toast('Логотип сохранён')}; i.src = r.result};
    r.readAsDataURL(f);
  }
});
document.addEventListener('submit', e => {
  e.preventDefault();
  if (e.target.id === 'authf') return submitAuth(e.target);
  if (e.target.id === 'admf') {const f = new FormData(e.target); ADM.login = String(f.get('login')).trim(); ADM.key = f.get('key'); adminLoad(); return}
  if (e.target.id === 'resetf') {const f = e.target, np = new FormData(f).get('np'), ag = ADM.data.agents.find(x => x.id === f.dataset.id); if (String(np).length < 6) {$('#reseterr').textContent = 'Минимум 6 символов.'; return} (async () => {const r = await api('resetPassword', {adminLogin:ADM.login, admin:ADM.key, id:ag.id, hash:await sha(phoneKey(ag.phone) + ':' + np)}); if (r && r.ok) {dlgClose(); toast('Пароль изменён: ' + np, 8000)} else $('#reseterr').textContent = errText(r)})(); return}
  if (e.target.id === 'proff') {const fd = Object.fromEntries(new FormData(e.target)); saveProfile(fd); toast('Профиль сохранён'); render()}
});
dlg.addEventListener('click', e => {if (e.target === dlg) {dlgClose(); if (/^#\/(login|register)/.test(location.hash)) location.hash = '#/'}});
dlg.addEventListener('close', () => {if (!dlg.open) GOOG = null; if (/^#\/(login|register)/.test(location.hash) && !ME) history.replaceState(null, '', '#/')});
document.addEventListener('keydown', e => {if (dlg.open && dlg._lb && dlg.classList.contains('lbd')) {if (e.key === 'ArrowLeft') dlg._lb(dlg._i() - 1); if (e.key === 'ArrowRight') dlg._lb(dlg._i() + 1)}});
document.addEventListener('pointermove', e => {if (e.target.closest && e.target.closest('#chart')) chartMove(e); else {const t = $('#tip'); if (t && !t.hidden) {t.hidden = true; $('#chx').setAttribute('hidden', '')}}});

const KP = window.KPPanel({D, UK, PJ, I18, FX, store, api, esc, ic, img, money, plural, today, toast, showDlg, dlgClose, typeOf, ulabel, cover, schedule, offerName, offerTotal, kpLang, fdt, fname, waText, pdfCtx, download, redraw, saveProfile, saveDraft, saveOffers,
  cfg:{key:'lv', brand:'cc', name:D.company.name, logo:'img/logo-w.png', phone:D.company.phones[0][0], server:SRV, pdf:window.LVPDF, note:'Например: ваша неделя выпадает на школьные каникулы.',
    unit:['программа', 'программы', 'программ'],
    words:{'Добавить ещё юнит':'Добавить ещё программу', 'В КП пока нет юнитов. Нажмите «В КП» на любой карточке':'В КП пока нет программ. Нажмите «В КП» на любой карточке', 'Впишите цену юнита. Её сообщает отдел продаж застройщика.':'Впишите цену недели. Её сообщает отдел продаж застройщика.', 'Юнит в КП':'Программа в КП', 'Начато новое КП: выберите юнит':'Начато новое КП: выберите программу', 'Поиск: агент, агентство, юнит':'Поиск: агент, агентство, программа'},
    sw:{project:['О курорте', 'Фото, инфраструктура, карта'], plans:['Интерьеры', 'Визуализации концепции номеров'], schedule:['Сравнение с отелями', 'Сколько стоит тот же отдых в отеле 5★'], extras:['Прогноз дохода', 'Аренда и рост стоимости за 5 лет']}},
  me:() => ME, offer:() => OFFER, setOffer:o => {OFFER = o; navBadge()}, setItems:l => {OFFER.items = l}, offers:() => OFFERS, setOffers:l => {OFFERS = l},
  blank:blankOffer, has:inOffer, add:addToOffer, unitPlan:kpUnit, extras:kpExtras, fields:kpFields, sig:o => [o.guests, o.hotel, o.ry, o.grow].join(), badge:navBadge, admin:() => ADM.data, signOut:r => {toast(errText(r), 5000); logout()}});
const ADS = window.LVAds({D, I18, FX, CATS, sums, money, dec, img, ic, esc, store, toast, head, saveFile, latin, me:() => ME, num});

applyStatus(STATUS);
if (ME) loadMine(); else OFFER = blankOffer();
KP.start();
FX.init({offer:() => OFFER, save:KP.touch, render:KP.refresh, tr:x => I18.tr(x), lang:() => I18.lang, kpLang, toast});
render();
I18.watch();
syncServer();
window.LVAPP = {pdfCtx, UNITS, UK, sums, forecast, hotelWeek, WEEKS, weekDates, waText, get offer(){return OFFER}};
})();
