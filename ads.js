/* Advertising: pictures for stories and posts, drawn in the browser, with the agent's contacts, and the text of the post.
   Texts are in ads-text.js. The page creates it once: LVAds({...helpers}) → {view, paint, set, click, input}. */
window.LVAds = function(a){
'use strict';
const {D, I18, FX, CATS, sums, money, dec, img, ic, esc, store, toast, head, saveFile, latin} = a, T = window.LVADT;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const FMT = {story:[1080, 1920, 'Сторис 9:16'], post:[1080, 1350, 'Пост 4:5'], sq:[1080, 1080, 'Квадрат 1:1']}, LAY = {full:'Фото', arch:'Арка', tile:'Орнамент'};
const TH = Object.fromEntries(T.themes.map(t => [t.id, t]));
const SERIF = '"Noto Serif Display", Georgia, serif', SANS = 'Montserrat, Arial, sans-serif';
const C = {deep:'#26230F', olive:'#8B7A0D', olive2:'#5D5209', red:'#D90C47', cream:'#F7F4E9', gold:'#E3D27A', ink:'#2A2712', mut:'#6F6A55'};
let A = {th:'sea', fmt:'post', lay:'full', ph:'lagoon', cat:'kex', cur:'GBP', brand:'lav', me:1, h:null, s:null, p:null, ...store.get('lv-ads', {})};
if (!TH[A.th]) A.th = 'sea';
const lang = o => o.lang || I18.lang, keep = () => store.set('lv-ads', A);

/* ---------- texts ---------- */
function vals(o){
  const c = CATS[o.cat], L = lang(o), s = sums({price:Math.round(c.price), guests:c.guests}), r = FX.rates || {}, cur = o.cur && o.cur !== 'GBP' && r[o.cur] ? {cur:o.cur, fx:r[o.cur]} : null;
  const m = v => {const t = cur ? FX.conv(money(v), cur) : money(v); return L === 'en' ? t.replace(/(\d)[\s\u00a0\u202f](?=\d{3})/g, '$1,') : t}, d = v => L === 'en' ? v.toFixed(1) : dec(v);
  return {cat:c.name, m2:c.m2, g:c.guests, price:m(c.price), night:m(s.night), hotel:m(s.hw), x:d(s.times)};
}
const fill = (t, v) => t.replace(/\{(\w+)\}/g, (m, k) => v[k] != null ? v[k] : m);
function texts(o){
  const L = lang(o), t = TH[o.th].t[L] || TH[o.th].t.en, v = vals(o), u = T.ui[L] || T.ui.en, h = t.h.map(x => fill(x, v));
  return {h:o.h != null ? o.h.split('\n').concat('').slice(0, 2) : h, s:o.s != null ? o.s : fill(t.s, v), p:fill(t.p, v), u, v};
}
/* the text for the post: agent's own version if it was edited */
function post(o){
  if (o.p != null) return o.p;
  const x = texts(o), me = a.me(), own = o.me && me;
  return x.p + '\n\n👉 ' + (own ? x.u.cta : x.u.cta2) + '\n' + (own ? [me.fn, me.ln].filter(Boolean).join(' ') + (me.agency ? ', ' + me.agency : '') + '\n📲 WhatsApp ' + me.phone : '📲 ' + D.company.phones[0][0]) + '\n\n' + x.u.law + '\n\n' + x.u.tags;
}

/* ---------- drawing ---------- */
const IMG = {}, load = src => !src ? Promise.resolve(null) : IMG[src] || (IMG[src] = new Promise(res => {const i = new Image(); i.onload = () => res(i); i.onerror = () => {delete IMG[src]; res(null)}; i.src = src}));
let F = null;
const fonts = () => F || (F = (async () => {
  if (!document.fonts || !document.fonts.load) return; const probe = 'Аа Яя £€$₺₸0 ĞğŞşİı ąęłżńść ÄäÖöÜüß';
  try {await Promise.race([Promise.all(['500 80px "Noto Serif Display"', 'italic 500 80px "Noto Serif Display"', '500 30px Montserrat', '600 30px Montserrat', '700 30px Montserrat'].map(f => document.fonts.load(f, probe))), new Promise(r => setTimeout(r, 4000))])} catch (e) {}
})());
function cover(c, im, x, y, w, h, fy = .5){if (!im) {c.fillStyle = C.olive; c.fillRect(x, y, w, h); return} const s = Math.max(w / im.width, h / im.height), sw = w / s, sh = h / s; c.drawImage(im, (im.width - sw) / 2, (im.height - sh) * fy, sw, sh, x, y, w, h)}
function put(c, im, x, y, h, al){if (!im) return 0; const w = im.width / im.height * h; c.drawImage(im, al === 'c' ? x - w / 2 : al === 'r' ? x - w : x, y, w, h); return w}
const font = (c, w, s, f, it) => c.font = (it ? 'italic ' : '') + w + ' ' + s + 'px ' + f;
function wrap(c, s, w){const out = []; let l = ''; for (const x of String(s).split(/[^\S\u00a0\u202f]+/).filter(Boolean)) {const t = l ? l + ' ' + x : x; if (c.measureText(t).width > w && l) {out.push(l); l = x} else l = t} if (l) out.push(l); return out}
/* headline in two voices: the first part upright, the second in italics; the size is chosen to fit width and height */
function headline(c, h, w, maxH, size){
  /* one line for each part looks best, down to 70% of the size */
  for (let s = size; s >= size * .7; s -= 3) {font(c, 500, s, SERIF); if (c.measureText(h[0]).width > w) continue; font(c, 500, s, SERIF, 1); if (c.measureText(h[1]).width > w) continue; return {s, l:[[h[0], 0], [h[1], 1]].filter(x => x[0]), h:(h[1] ? 2 : 1) * s * 1.08}}
  for (let s = size; ; s -= 3) {
    font(c, 500, s, SERIF); const a1 = wrap(c, h[0], w), wide1 = Math.max(0, ...a1.map(l => c.measureText(l).width)); font(c, 500, s, SERIF, 1); const a2 = wrap(c, h[1], w), wide2 = Math.max(0, ...a2.map(l => c.measureText(l).width)), n = a1.length + a2.length;
    if ((n * s * 1.08 <= maxH && Math.max(wide1, wide2) <= w && n <= 4) || s < 40) return {s, l:[...a1.map(t => [t, 0]), ...a2.map(t => [t, 1])], h:n * s * 1.08};
  }
}
function drawHead(c, H, x, y, col, col2, al){c.textAlign = al || 'left'; H.l.forEach(([t, it], i) => {font(c, 500, H.s, SERIF, it); c.fillStyle = it ? col2 : col; c.fillText(t, x, y + H.s * .92 + i * H.s * 1.08)}); return y + H.h}
function para(c, s, x, y, w, size, col, al, max = 3, weight = 500){font(c, weight, size, SANS); let L = wrap(c, s, w); while (L.length > max && size > 18) {size -= 1; font(c, weight, size, SANS); L = wrap(c, s, w)} c.fillStyle = col; c.textAlign = al || 'left'; L.forEach((l, i) => c.fillText(l, x, y + size + i * size * 1.38)); return y + L.length * size * 1.38}
const paraH = (c, s, w, size, max = 3) => {font(c, 500, size, SANS); let L = wrap(c, s, w); while (L.length > max && size > 18) {size -= 1; font(c, 500, size, SANS); L = wrap(c, s, w)} return L.length * size * 1.38};
function rr(c, x, y, w, h, r){c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath()}
function strip(c, im, y, W, h, al){if (!im) return; c.save(); c.globalAlpha = al; const w = im.width / im.height * h; for (let x = 0; x < W; x += w) c.drawImage(im, x, y, w, h); c.restore()}
/* who to write to: name and number on one line, a crimson pill with the number */
function contact(c, o, x, y, w, dark, al){
  const me = a.me(), own = o.me && me, name = own ? [me.fn, me.ln].filter(Boolean).join(' ') : 'Lavita Beach Resort', tel = own ? me.phone : D.company.phones[0][0], sub = own ? me.agency || '' : 'lavitabeachresort.com';
  font(c, 700, 32, SANS); const pw = c.measureText(tel).width + 64, px = al === 'c' ? x + w / 2 - pw / 2 : x + w - pw;
  c.fillStyle = C.red; rr(c, px, y, pw, 68, 34); c.fill(); c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText(tel, px + pw / 2, y + 45);
  c.fillStyle = dark ? '#fff' : C.ink; const cut = (s, m) => {while (c.measureText(s).width > m && s.length > 3) s = s.slice(0, -2) + '…'; return s};
  if (al === 'c') {font(c, 500, 24, SANS); c.fillText(cut([name, sub].filter(Boolean).join(', '), w), x + w / 2, y + 106)}
  else {c.textAlign = 'left'; font(c, 600, 28, SANS); c.fillText(cut(name, w - pw - 24), x, y + 28); font(c, 400, 23, SANS); c.globalAlpha = .8; c.fillText(cut(sub, w - pw - 24), x, y + 62); c.globalAlpha = 1}
}
function logo(c, im, ag, x, y, h, al, dark){
  if (ag) {const k = Math.min(h / ag.height, h * 2.6 / ag.width), w = ag.width * k, hh = ag.height * k, xx = al === 'c' ? x - w / 2 : x; if (dark) {c.fillStyle = 'rgba(255,255,255,.94)'; rr(c, xx - 18, y - 14, w + 36, hh + 28, 14); c.fill()} c.drawImage(ag, xx, y, w, hh); return}
  put(c, im, x, y, h, al);
}
async function draw(cv, o, scale = 1){
  const [W, H] = FMT[o.fmt], id = cv._id = (cv._id || 0) + 1; await fonts();
  const me = a.me(), agency = o.brand === 'ag' && me && me.logo;
  const [ph, lw, lo, ow, or, ag] = await Promise.all([load(img(o.ph, scale < .5)), load('img/logo-w.png'), load('img/logo.png'), load('img/orn-w.png'), load('img/orn-r.png'), load(agency)]);
  if (cv._id !== id) return; cv.width = Math.round(W * scale); cv.height = Math.round(H * scale);
  const c = cv.getContext('2d'); c.scale(scale, scale); c.imageSmoothingQuality = 'high'; c.textBaseline = 'alphabetic';
  const x = texts(o), M = 76, w = W - 2 * M, story = o.fmt === 'story', sq = o.fmt === 'sq', top = story ? 150 : 64, bot = story ? 190 : 60, small = y => para(c, x.u.small, W / 2, y, w, 19, o.lay === 'arch' ? C.mut : 'rgba(255,255,255,.72)', 'center', 1, 400);
  if (o.lay === 'arch') {
    c.fillStyle = C.cream; c.fillRect(0, 0, W, H);
    const sh = sq ? 62 : 84; strip(c, or, H - sh, W, sh, .95);
    const cy = H - sh - (story ? 214 : 176), hd = headline(c, x.h, w, story ? 330 : sq ? 170 : 236, story ? 104 : sq ? 74 : 88), sH = paraH(c, x.s, w - 60, 30, 2), tY = cy - 26 - sH - 14 - hd.h;
    const lh = story ? 190 : sq ? 104 : 140, ly = story ? 110 : 40, aw = story ? 760 : sq ? 620 : 690, ay = ly + lh + (story ? 46 : 26), ah = tY - (story ? 40 : 22) - ay, r = aw / 2;
    logo(c, lo, ag, W / 2, ly, lh, 'c');
    c.save(); c.beginPath(); if (ah > r + 40) {c.moveTo(W / 2 - r, ay + ah); c.lineTo(W / 2 - r, ay + r); c.arc(W / 2, ay + r, r, Math.PI, 0); c.lineTo(W / 2 + r, ay + ah)} else {const q = ah - 30; c.moveTo(W / 2 - r, ay + ah); c.lineTo(W / 2 - r, ay + q); c.ellipse(W / 2, ay + q, r, q, 0, Math.PI, 0); c.lineTo(W / 2 + r, ay + ah)} c.closePath(); c.clip(); cover(c, ph, W / 2 - r, ay, aw, ah); c.restore();
    drawHead(c, hd, W / 2, tY, C.ink, C.red, 'center'); para(c, x.s, W / 2, cy - 26 - sH, w - 60, 30, C.mut, 'center', 2);
    contact(c, o, M, cy + 6, w, 0, 'c'); small(cy + 120);
  } else if (o.lay === 'tile') {
    const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, C.olive); g.addColorStop(1, C.olive2); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const hd = headline(c, x.h, w, story ? 400 : sq ? 210 : 290, story ? 124 : sq ? 84 : 104), sH = paraH(c, x.s, w, 32, 2), band = story ? 110 : sq ? 60 : 84, cy = H - bot - 104, tY = cy - 40 - sH - 18 - hd.h, py = tY - (story ? 44 : 30) - band;
    cover(c, ph, 0, 0, W, py); const s = c.createLinearGradient(0, 0, 0, 320); s.addColorStop(0, 'rgba(31,28,11,.62)'); s.addColorStop(1, 'rgba(31,28,11,0)'); c.fillStyle = s; c.fillRect(0, 0, W, 320);
    logo(c, lw, ag, M, top - 10, story ? 170 : sq ? 110 : 136, 'l', 1); strip(c, ow, py, W, band, .3);
    drawHead(c, hd, M, tY, '#fff', C.gold); para(c, x.s, M, cy - 40 - sH, w, 32, 'rgba(255,255,255,.88)', 'left', 2); contact(c, o, M, cy, w, 1); small(H - bot - 20);
  } else {
    cover(c, ph, 0, 0, W, H, .45);
    let g = c.createLinearGradient(0, 0, 0, H * .3); g.addColorStop(0, 'rgba(31,28,11,.6)'); g.addColorStop(1, 'rgba(31,28,11,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H * .3);
    g = c.createLinearGradient(0, H * .34, 0, H); g.addColorStop(0, 'rgba(31,28,11,0)'); g.addColorStop(.55, 'rgba(31,28,11,.8)'); g.addColorStop(1, 'rgba(31,28,11,.96)'); c.fillStyle = g; c.fillRect(0, H * .34, W, H * .66);
    logo(c, lw, ag, M, top, story ? 190 : sq ? 120 : 150, 'l', 1);
    const hd = headline(c, x.h, w, story ? 460 : sq ? 260 : 340, story ? 136 : sq ? 96 : 116), sH = paraH(c, x.s, w, 34, 2), cy = H - bot - 108, y = cy - 44 - sH - 20 - hd.h;
    c.fillStyle = C.red; c.fillRect(M, y - 26, 96, 6); drawHead(c, hd, M, y, '#fff', C.gold); para(c, x.s, M, cy - 44 - sH, w, 34, 'rgba(255,255,255,.9)', 'left', 2); contact(c, o, M, cy, w, 1); small(H - bot - 22);
  }
  cv.classList.add('ok');
}

/* ---------- page ---------- */
const chips = (k, l) => `<div class="seg" data-ad-set="${k}">${l.map(([v, n]) => `<button type="button" data-v="${v}" aria-pressed="${String(A[k]) === String(v)}">${n}</button>`).join('')}</div>`;
const sharable = () => {try {return !!(navigator.canShare && navigator.canShare({files:[new File([''], 'a.jpg', {type:'image/jpeg'})]}))} catch (e) {return false}};
function ctl(){
  const x = texts(A), me = a.me();
  return `<label class="fl"><span>Заголовок (вторая строка курсивом)</span><textarea rows="2" data-ad-i="h" data-notr>${esc(A.h != null ? A.h : x.h.join('\n'))}</textarea></label>
  <label class="fl"><span>Подпись</span><textarea rows="2" data-ad-i="s" data-notr>${esc(x.s)}</textarea></label>
  ${A.h != null || A.s != null ? `<button type="button" class="lnk" data-act="ad-reset">${ic('back')} Вернуть готовый текст</button>` : ''}
  <div class="adp"><span class="lb2">Фото</span><div>${T.photos.map(p => `<button type="button" data-act="ad-ph" data-v="${p}" aria-pressed="${A.ph === p}" style="background-image:url(${img(p, 1)})" aria-label="Фото"></button>`).join('')}</div></div>
  <div class="xf"><span>Оформление</span>${chips('lay', Object.entries(LAY))}</div>
  <div class="xf"><span>Категория в тексте</span>${chips('cat', D.cats.map(c => [c.id, c.name]))}</div>
  <div class="xf"><span>Валюта цен</span>${chips('cur', [['GBP', '£'], ['EUR', '€'], ['USD', '$'], ['TRY', '₺'], ['KZT', '₸']])}</div>
  <div class="xf"><span>Логотип</span>${chips('brand', [['lav', 'Lavita'], ['ag', 'Моё агентство']])}${A.brand === 'ag' && !(me && me.logo) ? '<small>Загрузите логотип в <a href="#/me">профиле</a>, пока стоит логотип Lavita.</small>' : ''}</div>
  <div class="xf"><span>Контакты на картинке</span>${chips('me', [[1, 'Мои'], [0, 'Отдел продаж']])}</div>`;
}
function view(){
  return head('Реклама', 'Выберите тему, проверьте картинку и текст, скачайте и публикуйте', `<div class="seg" data-ad-set="lang" data-notr>${I18.LANGS.map(([k, , n]) => `<button type="button" data-v="${k}" aria-pressed="${lang(A) === k}">${n}</button>`).join('')}</div>`) + `
  <div class="adth">${T.themes.map(t => `<button type="button" data-act="ad-th" data-v="${t.id}" aria-pressed="${A.th === t.id}"><canvas data-ad="${t.id}:post:${t.lay}"></canvas><span>${t.n}</span></button>`).join('')}</div>
  <div class="adw"><section class="card adv"><div class="ch">${chips('fmt', Object.entries(FMT).map(([k, v]) => [k, v[2]]))}</div><div class="adcv f-${A.fmt}"><canvas id="adc"></canvas></div>
    <div class="ada">${sharable() ? `<button type="button" class="btn go" data-act="ad-share">${ic('share')} Поделиться</button>` : ''}<button type="button" class="btn ${sharable() ? 'line' : 'go'}" data-act="ad-dl">${ic('down')} Скачать картинку</button><button type="button" class="btn line" data-act="ad-all">Все 3 формата</button></div></section>
  <section class="card adctl"><h3>Что на картинке</h3><div id="adctl">${ctl()}</div></section>
  <section class="card adtx"><div class="ch"><h3>Текст к посту</h3><button type="button" class="btn sm line" data-act="ad-copy">${ic('copy')} <span>Скопировать</span></button></div><textarea rows="16" id="adp" data-ad-i="p" data-notr>${esc(post(A))}</textarea>
    <p class="hint">${ic('alert')} <span>Не обещайте доход в рекламе. В ЕС и Великобритании таймшер нельзя рекламировать как инвестицию, поэтому в готовых текстах только отдых и цена.</span></p></section></div>`;
}
const spec = s => {const [th, fmt, lay] = s.split(':'), t = TH[th]; return {th, fmt, lay, ph:t.ph, cat:'kex', cur:'GBP', brand:'lav', me:1}};
/* draws every canvas on the page: the big one from A, small ones from their data-ad */
function paint(){
  const m = $('#adc'); if (m) draw(m, A, .66);
  $$('canvas[data-ad]').forEach(cv => {const o = spec(cv.dataset.ad); draw(cv, m ? {...o, lang:A.lang, cat:A.cat, cur:A.cur, brand:A.brand, me:A.me} : o, m ? .3 : .42)});
}
let tm = 0;
const again = () => {clearTimeout(tm); tm = setTimeout(() => {const m = $('#adc'); if (m) draw(m, A, .66)}, 120)};
function text(){const p = $('#adp'); if (p && A.p == null) p.value = post(A)}
function set(k, v){
  A[k] = k === 'me' ? +v : v; if (/^(lang|cat|cur)$/.test(k)) {A.h = A.s = A.p = null} if (k === 'me') A.p = null; keep();
  $$('[data-ad-set="' + k + '"] button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === String(v)));
  if (k === 'fmt') $('.adcv').className = 'adcv f-' + v;
  $('#adctl').innerHTML = ctl(); text(); if (/^(fmt|lay)$/.test(k)) again(); else paint();
}
const blob = async fmt => {const cv = document.createElement('canvas'); await draw(cv, {...A, fmt}, 1); return new Promise(r => cv.toBlob(r, 'image/jpeg', .92))};
const name = fmt => 'Lavita_' + A.th + '_' + fmt + '_' + lang(A) + '.jpg';
async function click(act, t){
  if (act === 'ad-th') {const h = TH[t.dataset.v]; Object.assign(A, {th:h.id, lay:h.lay, ph:h.ph, h:null, s:null, p:null}); keep(); $$('.adth button').forEach(b => b.setAttribute('aria-pressed', b === t)); $('#adctl').innerHTML = ctl(); text(); again(); if (matchMedia('(max-width:900px)').matches) $('.adv').scrollIntoView({behavior:'smooth', block:'start'}); return}
  if (act === 'ad-ph') {A.ph = t.dataset.v; keep(); $$('[data-act="ad-ph"]').forEach(b => b.setAttribute('aria-pressed', b === t)); again(); return}
  if (act === 'ad-reset') {A.h = A.s = null; keep(); $('#adctl').innerHTML = ctl(); again(); return}
  if (act === 'ad-copy') {let ok = false; try {await navigator.clipboard.writeText($('#adp').value); ok = true} catch (e) {} toast(ok ? 'Текст скопирован' : 'Не удалось скопировать'); return}
  if (act === 'ad-dl') {t.disabled = true; try {toast(await saveFile(await blob(A.fmt), name(A.fmt)) ? 'Картинка скачана' : 'Скачивание отменено')} catch (e) {toast('Не удалось собрать картинку')} t.disabled = false; return}
  if (act === 'ad-all') {t.disabled = true; try {let ok = true; for (const f of Object.keys(FMT)) if (ok) ok = await saveFile(await blob(f), name(f)); toast(ok ? 'Все форматы скачаны' : 'Скачивание отменено')} catch (e) {toast('Не удалось собрать картинку')} t.disabled = false; return}
  if (act === 'ad-share') {try {const f = new File([await blob(A.fmt)], name(A.fmt), {type:'image/jpeg'}); await navigator.share({files:[f], text:$('#adp').value})} catch (e) {if (!e || e.name !== 'AbortError') toast('Меню «Поделиться» недоступно, скачайте картинку', 4000)}}
}
function input(el){
  const k = el.dataset.adI; if (k === 'p') {A.p = el.value; keep(); return}
  A[k] = el.value; keep(); again();
}
return {view, paint, set, click, input, draw, texts, post};
};
