/* Lavita Beach Resort · commercial offer (КП): A4 pages drawn on canvas and written into a PDF without libraries. Drawing tools and the PDF writer are those of ../pdf.js.
   Two looks: Lavita (its logo and sales contacts) and 'agent' (agency logo or name, only the agent's contacts). ME is null when the agent hides own contacts. */
{
const W = 1240, HH = 1754, M = 90;
const C = {navy:'#38330F', deep:'#1F1C0B', gold:'#D90C47', goldd:'#7A6C0A', goldl:'#E3D27A', cream:'#F7F4E9', line:'#E6DFCB', ink:'#2A2712', mut:'#6B6650'};
const SERIF = '"Noto Serif Display", Georgia, serif', SANS = 'Montserrat, "Segoe UI", Arial, sans-serif';
const IMG = {};
let LT = s => s; /* KP language: set per document from X.tr */
let FX = null; /* currency of the KP (fx.js); null when the offer is in pounds */
const load = src => !src ? Promise.resolve(null) : IMG[src] || (IMG[src] = new Promise(res => {const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src}));
let fontsReady = null;
const fonts = () => fontsReady || (fontsReady = (async () => {
  if (!document.fonts || !document.fonts.load) return;
  const probe = 'Аа Яя Жж £€$₺₸0 ĞğŞşİı ąęłżńść ÄäÖöÜüß';
  try {await Promise.race([Promise.all(['500 40px "Noto Serif Display"', 'italic 500 40px "Noto Serif Display"', '400 20px Montserrat', '500 20px Montserrat', '600 20px Montserrat', '700 20px Montserrat'].map(f => document.fonts.load(f, probe))), new Promise(r => setTimeout(r, 4000))])} catch (e) {}
})());
const font = (ctx, w, s, fam, it) => ctx.font = (it ? 'italic ' : '') + w + ' ' + s + 'px ' + fam;
function text(ctx, s, x, y, o = {}){
  const fam = o.f || SANS; font(ctx, o.w || (fam === SERIF ? 600 : 400), o.s || 22, fam, o.i); ctx.fillStyle = o.c || C.ink; ctx.textAlign = o.a || 'left'; ctx.textBaseline = 'alphabetic';
  s = String(s ?? ''); if (!o.raw) s = LT(s); if (o.ls) {try {ctx.letterSpacing = o.ls + 'px'} catch (e) {}}
  if (FX && o.max) FX.fit(ctx, s, o.max, o.s || 22, z => font(ctx, o.w || (fam === SERIF ? 600 : 400), z, fam, o.i));
  /* a long translation gets smaller letters first, the dots are the last resort */
  if (o.max) for (let z = (o.s || 22) - 1; z >= (o.s || 22) * .62 && ctx.measureText(s).width > o.max; z--) font(ctx, o.w || (fam === SERIF ? 600 : 400), z, fam, o.i);
  if (o.max) while (ctx.measureText(s).width > o.max && s.length > 2) s = s.slice(0, -2).trimEnd() + '…';
  ctx.fillText(s, x, y); const w = ctx.measureText(s).width; try {ctx.letterSpacing = '0px'} catch (e) {} return w;
}
function lines(ctx, s, maxW, o = {}){
  const fam = o.f || SANS; font(ctx, o.w || (fam === SERIF ? 600 : 400), o.s || 22, fam, o.i);
  const out = []; let line = '';
  for (const w of (o.raw ? String(s || '') : LT(String(s || ''))).split(FX ? FX.sp : /\s+/).filter(Boolean)) {const t = line ? line + ' ' + w : w; if (ctx.measureText(t).width > maxW && line) {out.push(line); line = w} else line = t}
  if (line) out.push(line); return out;
}
function wrap(ctx, s, x, y, maxW, lh, o = {}){
  let L = lines(ctx, s, maxW, o);
  if (FX && L.length > (o.lines || 99) && !o.raw && lines(ctx, FX.src(s), maxW, {...o, raw:1}).length <= o.lines) while (L.length > o.lines && o.s > 12) {o = {...o, s:o.s - .5}; L = lines(ctx, s, maxW, o)}
  if (o.lines && L.length > o.lines) {L = L.slice(0, o.lines); L[L.length - 1] = L[L.length - 1].replace(/[,.;:]?$/, '…')}
  L.forEach((l, i) => text(ctx, l, x, y + i * lh, {...o, raw:1})); return L.length * lh;
}
function cover(ctx, im, x, y, w, h, fy = .5){
  if (!im) {ctx.fillStyle = C.cream; ctx.fillRect(x, y, w, h); return}
  const s = Math.max(w / im.width, h / im.height), sw = w / s, sh = h / s;
  ctx.drawImage(im, (im.width - sw) / 2, (im.height - sh) * fy, sw, sh, x, y, w, h);
}
function contain(ctx, im, x, y, w, h, al = 'c'){
  if (!im) return null; const s = Math.min(w / im.width, h / im.height), dw = im.width * s, dh = im.height * s;
  const dx = al === 'l' ? x : x + (w - dw) / 2; ctx.drawImage(im, dx, y + (h - dh) / 2, dw, dh); return {w:dw, h:dh, x:dx};
}
function rr(ctx, x, y, w, h, r){ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath()}
function box(ctx, x, y, w, h, r, fill, stroke){rr(ctx, x, y, w, h, r); if (fill) {ctx.fillStyle = fill; ctx.fill()} if (stroke) {ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke()}}
function clipImg(ctx, im, x, y, w, h, r, fy){ctx.save(); rr(ctx, x, y, w, h, r); ctx.clip(); cover(ctx, im, x, y, w, h, fy); ctx.restore()}
function grad(ctx, y0, y1, a0, a1, rgb = '31,28,11'){const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(' + rgb + ',' + a0 + ')'); g.addColorStop(1, 'rgba(' + rgb + ',' + a1 + ')'); ctx.fillStyle = g; ctx.fillRect(0, y0, W, y1 - y0)}
function check(ctx, x, y, c){ctx.strokeStyle = c || C.gold; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 7, y + 7); ctx.lineTo(x + 19, y - 6); ctx.stroke()}
const lift = v => ({f:SERIF, w:500, ...v});

async function pages(O, ME, X){
  await fonts();
  FX = window.KPFX ? window.KPFX.pdf(O, X.tr) : null;
  LT = FX ? FX.lt : X.tr || (s => s);
  const own = O.brand === 'agent', S = O.show || {}, D = X.D, m = X.money;
  const items = (O.items || []).filter(i => X.UK[i.key]).map(it => {const u = X.UK[it.key], c = X.typeOf(u); return {it, u, c, m:X.memOf(u), s:X.sums({price:it.price, n:it.n, guests:X.fg(O, u), hotel:O.hotel})}});
  if (!items.length) throw new Error('В КП нет программ');
  const [logo, logoW, agLogo, ornR, ornW, sun] = await Promise.all([load('img/logo.png'), load('img/logo-w.png'), load(ME && ME.logo), load('img/orn-r.png'), load('img/orn-w.png'), load('img/sun-w.png')]);
  const out = [], links = [], today = X.dmy(new Date()), agency = (ME && ME.agency) || 'Lavita Beach Resort';
  const page = (bg = '#fff') => {const c = document.createElement('canvas'); c.width = W; c.height = HH; const ctx = c.getContext('2d'); ctx.imageSmoothingQuality = 'high'; ctx.fillStyle = bg; ctx.fillRect(0, 0, W, HH); out.push(c); return ctx};
  const link = (x, y, w, h, url) => links.push({pg:out.length - 1, x, y, w, h, url});
  const pics = l => Promise.all(l.map(n => load(X.img(n))));
  const hr = (ctx, x, y, w, c = C.line) => {ctx.fillStyle = c; ctx.fillRect(x, y, w, 1)};
  const strip = (ctx, im, y, h, al = 1) => {if (!im) return; ctx.save(); ctx.globalAlpha = al; const w = im.width / im.height * h; for (let x = 0; x < W; x += w) ctx.drawImage(im, x, y, w, h); ctx.restore()};
  /* photo with an arched top, as on the facade of the resort */
  const arch = (ctx, im, x, y, w, h, fy) => {ctx.save(); ctx.beginPath(); const r = w / 2; ctx.moveTo(x, y + h); ctx.lineTo(x, y + r); ctx.arc(x + r, y + r, r, Math.PI, 0); ctx.lineTo(x + w, y + h); ctx.closePath(); ctx.clip(); cover(ctx, im, x, y, w, h, fy); ctx.restore()};
  const label = (ctx, s, x, y, o = {}) => text(ctx, s.toUpperCase(), x, y, {s:14, w:600, c:C.goldd, ls:2.5, ...o});

  /* the mark of the offer: Lavita or the agency */
  function mark(ctx, x, y, h, al = 'l', light){
    const im = own ? agLogo : light ? logoW : logo;
    if (!im) return text(ctx, agency, x, y + h * .66, lift({s:Math.round(h * .42), c:light ? '#fff' : C.navy, a:al === 'c' ? 'center' : 'left', max:760}));
    const k = Math.min(h / im.height, h * 3.4 / im.width), w = im.width * k, hh = im.height * k, xx = al === 'c' ? x - w / 2 : x;
    if (own && light) box(ctx, xx - 16, y + (h - hh) / 2 - 12, w + 32, hh + 24, 10, 'rgba(255,255,255,.95)');
    ctx.drawImage(im, xx, y + (h - hh) / 2, w, hh);
  }
  function header(ctx){
    mark(ctx, M, 26, 84);
    label(ctx, 'Коммерческое предложение', W - M, 66, {a:'right'}); text(ctx, today, W - M, 94, {a:'right', s:16, c:C.mut, raw:1});
  }
  /* the headline gets one line if a slightly smaller size is enough for that */
  function title(ctx, eb, h, y = 196){
    label(ctx, eb, M, y, {max:W - 2 * M}); let z = 54; while (z > 42 && lines(ctx, h, W - 2 * M, lift({s:z})).length > 1) z -= 2;
    if (lines(ctx, h, W - 2 * M, lift({s:z})).length > 1) z = 50; return y + 16 + wrap(ctx, h, M, y + 66, W - 2 * M, 62, lift({s:z, c:C.navy, lines:2}));
  }
  const spec = x => [x.c.m2 + ' м²', x.c.rooms, X.guestsText(x.c.guests)].join(' · ');
  const total = items.reduce((a, x) => a + x.s.total, 0), one = items.length === 1, a0 = items[0];

  /* ---------- 1. cover ---------- */
  {
    const ctx = page(C.cream), [hero] = await pics([one ? {jun:'terrace', kex:'lagoon', kco:'sunset'}[a0.c.id] || 'lagoon' : 'lagoon']);
    mark(ctx, W / 2, 56, 196, 'c');
    arch(ctx, hero, 150, 290, 940, 800, .5);
    label(ctx, 'Коммерческое предложение', W / 2, 1158, {a:'center', s:16, ls:4, c:C.gold});
    text(ctx, one ? X.uname(a0.u) : 'Подборка из ' + items.length + ' ' + X.plural(items.length, 'программы', 'программ', 'программ'), W / 2, 1246, lift({a:'center', s:82, c:C.navy, max:W - 2 * M}));
    text(ctx, one ? spec(a0) : items.map(x => X.uname(x.u)).join(', '), W / 2, 1296, {a:'center', s:24, c:C.mut, max:W - 2 * M});
    const f = one ? [['Стоимость на 25 лет', m(a0.s.total)], ['В год', m(a0.s.year)], ['За ночь на всех', m(a0.s.night)], ['Ночей всего', String(D.years * D.nights * a0.s.n)]]
      : [['Программ', String(items.length)], ['Цены от', m(Math.min(...items.map(x => x.s.total)))], ['Ночь от', m(Math.min(...items.map(x => x.s.night)))], ['Срок', '25 лет']];
    const fw = (W - 2 * M) / 4; hr(ctx, M, 1346, W - 2 * M, '#D9D0B4');
    f.forEach(([l, v], i) => {const x = M + i * fw + fw / 2; if (i) {ctx.fillStyle = '#D9D0B4'; ctx.fillRect(M + i * fw, 1370, 1, 84)} text(ctx, v, x, 1412, lift({a:'center', s:42, c:C.navy, max:fw - 24})); text(ctx, l, x, 1448, {a:'center', s:16, c:C.mut, max:fw - 20})});
    hr(ctx, M, 1478, W - 2 * M, '#D9D0B4');
    if (FX) text(ctx, FX.cover(m(one ? a0.s.total : total), !one), W / 2, 1512, {a:'center', s:16, c:C.mut, max:W - 2 * M, raw:1});
    const who = ME ? [(ME.fn + ' ' + (ME.ln || '')).trim(), ME.role || '', ME.agency || ''].filter(Boolean).join(' · ') : 'Lavita Beach Resort · Каплыджа, Северный Кипр';
    text(ctx, who, W / 2, 1558, {a:'center', s:21, w:600, c:C.navy, max:W - 2 * M});
    text(ctx, [ME && ME.phone, ME && ME.email, today].filter(Boolean).join(' · '), W / 2, 1590, {a:'center', s:18, c:C.mut, max:W - 2 * M, raw:1});
    if (ME && ME.phone) link(M, 1534, W - 2 * M, 70, 'https://wa.me/' + String(ME.phone).replace(/\D/g, ''));
    strip(ctx, ornR, HH - 112, 112);
  }

  /* ---------- 2. how it works ---------- */
  {
    const ctx = page(); header(ctx);
    let y = title(ctx, 'Как это работает', 'Ваша неделя у моря, каждый год') + 20;
    y += wrap(ctx, 'Вы один раз оплачиваете программу и 25 лет подряд проводите на курорте 7 ночей в году. Это право пользования по договору, а не покупка квартиры: содержанием, ремонтом и сервисом занимается курорт.', M, y + 14, W - 2 * M, 37, {s:23, c:C.ink, lines:4}) + 34;
    const im = await pics(D.ways.map(w => w.img)), g = 40, w = (W - 2 * M - 2 * g) / 3;
    const T3 = [['Отдыхать', 'Каждый год 7 ночей на курорте со всей инфраструктурой.'], ['Обменивать', 'Поменять неделю на отдых в другом курорте через Travel Exchange, при наличии мест.'], ['Сдавать', 'Передать неделю управляющей компании, если в этом году не едете.']];
    T3.forEach(([n, t], i) => {const x = M + i * (w + g); arch(ctx, im[i], x, y, w, 400); text(ctx, String(i + 1), x, y + 462, lift({s:44, i:1, c:C.gold})); text(ctx, n, x + 42, y + 460, lift({s:36, c:C.navy, max:w - 42})); wrap(ctx, t, x, y + 502, w, 27, {s:18.5, c:C.mut, lines:4})});
    y += 640;
    const mem = [...new Set(items.map(x => x.u.mem))].map(id => D.mems.find(z => z.id === id)), cards = await pics(mem.map(z => z.img)), bw = (W - 2 * M - (mem.length - 1) * 30) / mem.length;
    mem.forEach((z, i) => {
      const x = M + i * (bw + 30), h = 430; box(ctx, x, y, bw, h, 10, C.cream);
      if (mem.length === 1) {const r = contain(ctx, cards[0], x + 34, y + 40, 400, 340, 'l'), tx = x + 34 + (r ? r.w : 0) + 44, tw = x + bw - 34 - tx; label(ctx, 'Ваш формат', tx, y + 62); text(ctx, z.name + ': ' + z.t, tx, y + 112, lift({s:38, c:C.navy, max:tw})); let ly = y + 170; z.list.forEach(l => {check(ctx, tx, ly - 8); ly += wrap(ctx, l, tx + 36, ly, tw - 36, 24, {s:18.5, c:C.ink, lines:2}) + 25})}
      else {label(ctx, z.name, x + 30, y + 50); text(ctx, z.lead, x + 30, y + 98, lift({s:28, c:C.navy, max:bw - 60})); let yy = y + 148; z.list.forEach(l => {check(ctx, x + 30, yy - 7); yy += wrap(ctx, l, x + 66, yy, bw - 96, 24, {s:17.5, c:C.ink, lines:2}) + 18})}
    });
  }

  /* ---------- 3. a page for each programme ---------- */
  for (const x of items) {
    const ctx = page(), {it, u, c, s} = x, ims = await pics([c.pics[0], c.pics[1], c.pics[2], c.pics[3]]); header(ctx);
    const pw = (W - 2 * M - 20) / 1.62; clipImg(ctx, ims[0], M, 140, pw, 450, 4); const q = W - M - (M + pw + 20); clipImg(ctx, ims[1], M + pw + 20, 140, q, 215, 4); clipImg(ctx, ims[2], M + pw + 20, 375, q, 215, 4);
    let y = 656; label(ctx, x.m.name + ' · ' + x.m.t, M, y, {max:600});
    text(ctx, c.name, M, y + 70, lift({s:62, c:C.navy, max:620})); text(ctx, spec(x), M, y + 112, {s:21, c:C.mut, max:620}); wrap(ctx, c.desc, M, y + 152, 600, 28, {s:19, c:C.ink, lines:3});
    const bx = W - M - 400; box(ctx, bx, y - 34, 400, 250, 6, C.navy); strip2(ctx, ornW, bx, y + 176, 400, 40, .3);
    label(ctx, 'Стоимость на 25 лет', bx + 30, y + 10, {c:'rgba(255,255,255,.7)', s:13, max:340}); text(ctx, m(s.total), bx + 30, y + 76, lift({s:58, c:'#fff', max:340}));
    text(ctx, s.n > 1 ? s.n + ' ' + X.plural(s.n, 'неделя', 'недели', 'недель') + ' в год, ' + m(it.price) + ' за каждую' : 'одна неделя в год, весь срок договора', bx + 30, y + 112, {s:16.5, c:'rgba(255,255,255,.8)', max:340});
    text(ctx, m(s.year) + ' в год', bx + 30, y + 148, {s:19, w:600, c:C.goldl, max:340});
    /* figures */
    y += 262; const F4 = [[m(s.night), 'за ночь на всех'], [m(s.guest), X.plural(s.g, 'за ночь на гостя', 'за ночь на гостя', 'за ночь на гостя') + ', если едут ' + s.g], [String(D.years * D.nights * s.n), 'ночей у моря за 25 лет'], [D.opening, 'открытие курорта, план']], fw = (W - 2 * M) / 4;
    hr(ctx, M, y, W - 2 * M); F4.forEach(([v, l], i) => {const fx = M + i * fw; if (i) {ctx.fillStyle = C.line; ctx.fillRect(fx - 14, y + 22, 1, 74)} text(ctx, v, fx, y + 58, lift({s:34, c:C.navy, max:fw - 30})); text(ctx, l, fx, y + 90, {s:15.5, c:C.mut, max:fw - 26})}); y += 116; hr(ctx, M, y, W - 2 * M);
    /* the week */
    y += 54; const ws = u.mem === 's' ? (it.weeks || []).slice(0, s.n) : [];
    text(ctx, u.mem === 's' ? (ws.length ? 'Ваша неделя' : 'Неделю выберем вместе') : 'Даты выбираете каждый год', M, y, lift({s:36, c:C.navy, max:W - 2 * M}));
    if (u.mem === 's') {
      y += 36; if (ws.length) {ws.forEach(n => {text(ctx, 'Неделя ' + n + ', ' + X.weekDates(n), M, y, {s:20, w:600, c:C.gold}); y += 30})} else {y += wrap(ctx, 'Она закрепится за вами на 25 лет. Выберите месяц, и мы предложим свободные варианты.', M, y, W - 2 * M, 28, {s:19, c:C.mut, lines:2})}
      y += 14; const cw = (W - 2 * M - 25 * 5) / 26, SC = {w:'#2A6FB8', s:'#B8860B', u:C.gold, o:'#7A5BA8'};
      X.WEEKS.forEach((w, i) => {const cx = M + (i % 26) * (cw + 5), cy = y + Math.floor(i / 26) * 56, on = ws.includes(w.n); box(ctx, cx, cy, cw, 46, 3, on ? C.gold : C.cream); ctx.fillStyle = SC[w.s]; ctx.fillRect(cx, cy + 43, cw, 3); text(ctx, w.n, cx + cw / 2, cy + 28, {a:'center', s:14.5, w:on ? 700 : 500, c:on ? '#fff' : C.ink, raw:1})});
      y += 130; let lx = M; Object.entries(X.SEAS).forEach(([k, n]) => {ctx.fillStyle = SC[k]; ctx.fillRect(lx, y - 5, 18, 4); lx += 28 + text(ctx, n, lx + 26, y, {s:15, c:C.mut}) + 24}); text(ctx, 'Даты примерные, точный календарь в договоре', W - M, y, {a:'right', s:15, c:C.mut, max:520}); y += 26;
    } else {
      y += 30; const st = [['Выбираете даты', 'Лето, майские или зима: каждый год по-новому.'], ['Отправляете запрос', 'Минимум за 3 месяца до поездки.'], ['Получаете бронь', 'При наличии свободных дат.']], sw = (W - 2 * M - 50) / 3;
      st.forEach(([a, b], i) => {const sx = M + i * (sw + 25); box(ctx, sx, y, sw, 176, 6, C.cream); text(ctx, String(i + 1), sx + 24, y + 58, lift({s:42, i:1, c:C.gold})); text(ctx, a, sx + 66, y + 56, lift({s:26, c:C.navy, max:sw - 84})); wrap(ctx, b, sx + 24, y + 96, sw - 48, 25, {s:17.5, c:C.mut, lines:3})}); y += 204;
    }
    /* what is inside or the agent's note */
    const note = O.note && x === a0, rest = HH - 110 - y, fl = note ? 500 : W - 2 * M;
    if (rest > 120) {
      let ly = y + 34; label(ctx, 'Что входит', M, ly); ly += 40;
      const L = [...c.feat, 'Пляж, бассейны и общие зоны курорта']; const col = note ? 1 : 2, colw = (fl - (col - 1) * 40) / col;
      L.forEach((f, i) => {const fx = M + (i % col) * (colw + 40), fy = ly + Math.floor(i / col) * 58; if (fy > HH - 130) return; check(ctx, fx, fy - 7); wrap(ctx, f, fx + 36, fy, colw - 40, 24, {s:18, c:C.ink, lines:2})});
      if (note) {const nx = M + 540, nw = W - M - nx, nh = Math.min(rest - 24, 330, 100 + 27 * lines(ctx, O.note, nw - 52, {s:18.5, i:1}).length); box(ctx, nx, y + 8, nw, nh, 6, C.cream); label(ctx, ME ? 'Комментарий агента' : 'Комментарий', nx + 26, y + 46); wrap(ctx, O.note, nx + 26, y + 84, nw - 52, 27, {s:18.5, i:1, c:C.ink, lines:Math.max(1, Math.floor((nh - 90) / 27))})}
    }
  }

  /* ---------- 4. comparison with hotels ---------- */
  if (S.schedule) for (const x of items) {
    const ctx = page(), {s} = x, ho = D.hotels.find(h => h.id === (O.hotel || 'avg')) || D.hotels[0]; header(ctx);
    let y = title(ctx, X.uname(x.u), '25 лет в Lavita стоят как ' + X.dec(s.times) + ' поездки в отель') + 14;
    y += wrap(ctx, 'Сравниваем с отелем 5★ на Северном Кипре: те же ' + D.nights * s.n + ' ночей в июле, гостей: ' + s.g + '.', M, y + 12, W - 2 * M, 32, {s:21, c:C.mut, lines:2}) + 34;
    const k = [['Поездка в отель', m(s.hw), ho.id === 'avg' ? 'среднее по рынку' : ho.n], ['Отели за 25 лет', m(s.hotel25), 'по сегодняшним ценам'], ['Lavita за 25 лет', m(s.total), 'одна оплата'], ['Разница', m(Math.max(0, s.save)), 'остаётся в семье']], kw = (W - 2 * M - 60) / 4;
    k.forEach(([l, v, sub], i) => {const kx = M + i * (kw + 20), dk = i === 2; box(ctx, kx, y, kw, 156, 6, dk ? C.gold : C.cream); label(ctx, l, kx + 22, y + 40, {s:12.5, ls:1.2, c:dk ? 'rgba(255,255,255,.85)' : C.goldd, max:kw - 40}); text(ctx, v, kx + 22, y + 94, lift({s:38, c:dk ? '#fff' : C.navy, max:kw - 40})); text(ctx, sub, kx + 22, y + 130, {s:15.5, c:dk ? 'rgba(255,255,255,.85)' : C.mut, max:kw - 40})});
    y += 216;
    /* chart: what hotels cost in total, year by year, and one payment for Lavita */
    text(ctx, 'Расходы на отдых за 25 лет', M, y, {s:23, w:600, c:C.navy}); y += 26;
    const ch = 430, x0 = M + 110, x1 = W - M - 10, y0 = y + 30, y1 = y + ch, nice = v => {const p = 10 ** Math.floor(Math.log10(v)), q = v / p; return (q <= 1 ? 1 : q <= 2 ? 2 : q <= 2.5 ? 2.5 : q <= 5 ? 5 : 10) * p}, step = nice(s.hotel25 / 4), top = Math.ceil(s.hotel25 / step) * step, px = i => x0 + (x1 - x0) * i / 25, py = v => y1 - (y1 - y0) * v / top;
    for (let v = 0; v <= top + 1; v += step) {hr(ctx, x0, py(v), x1 - x0); text(ctx, m(v), x0 - 16, py(v) + 5, {a:'right', s:14.5, c:C.mut, max:FX ? 100 : 0})}
    [1, 5, 10, 15, 20, 25].forEach(i => text(ctx, i, px(i), y1 + 28, {a:'center', s:15, c:C.mut, raw:1})); text(ctx, 'год поездки', x1, y1 + 54, {a:'right', s:15, c:C.mut});
    ctx.beginPath(); ctx.moveTo(px(0), py(0)); s.cum.forEach((v, i) => ctx.lineTo(px(i), py(v))); ctx.lineTo(px(25), py(0)); ctx.closePath(); ctx.fillStyle = 'rgba(42,111,184,.1)'; ctx.fill();
    ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeStyle = '#2A6FB8'; ctx.beginPath(); s.cum.forEach((v, i) => i ? ctx.lineTo(px(i), py(v)) : ctx.moveTo(px(i), py(v))); ctx.stroke(); ctx.strokeStyle = C.gold; ctx.beginPath(); ctx.moveTo(px(0), py(s.total)); ctx.lineTo(px(25), py(s.total)); ctx.stroke();
    if (s.even > 0) {ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(px(s.even), py(s.cum[s.even]), 9, 0, 7); ctx.fill(); ctx.stroke()}
    y = y1 + 54; let lx = x0; [['#2A6FB8', 'Отели, нарастающим итогом'], [C.gold, 'Lavita, одна оплата']].forEach(([cl, n]) => {ctx.fillStyle = cl; ctx.fillRect(lx, y - 7, 26, 4); lx += 36 + text(ctx, n, lx + 36, y, {s:16, c:C.ink}) + 30});
    y += 46; if (s.even > 0) {box(ctx, M, y, W - 2 * M, 72, 6, C.cream); text(ctx, 'Уже на ' + s.even + '-й год Lavita обходится дешевле отелей', M + 28, y + 45, {s:23, w:600, c:C.navy, max:W - 2 * M - 56}); y += 72}
    /* the four hotels of the presentation */
    y += 56; label(ctx, '7 ночей в июле, гостей: ' + s.g, M, y); y += 14; const H4 = D.hotels.map(h => [h.id === 'avg' ? 'Среднее по рынку' : h.n, X.hotelWeek(h.id, s.g)]), mx = Math.max(...H4.map(h => h[1]));
    [...H4, ['Lavita, в пересчёте на год', s.total / 25 / s.n]].forEach(([n, v], i) => {const yy = y + 26 + i * 44, L = i === 4; text(ctx, n, M, yy, {s:18, w:L ? 600 : 400, c:C.ink, max:330}); ctx.fillStyle = L ? C.gold : '#9DB9D6'; ctx.fillRect(M + 350, yy - 16, Math.max(6, 500 * v / mx), 20); text(ctx, m(v), W - M, yy, {a:'right', s:19, w:600, c:C.navy})});
    y += 26 + 5 * 44;
    wrap(ctx, 'Цены отелей: из презентации застройщика, июль. Питание, услуги отеля и возможный ежегодный взнос за обслуживание в расчёт не входят.', M, Math.min(y + 16, HH - 122), W - 2 * M, 23, {s:15, c:C.mut, lines:2});
  }

  /* ---------- 5. the resort and the place ---------- */
  if (S.project) {
    {
      const ctx = page(), [h] = await pics(['sunset']), im = await pics(D.amen.map(a => a[1])); header(ctx); cover(ctx, h, 0, 130, W, 480, .5);
      let y = title(ctx, 'Lavita Beach Resort', 'Всё для отпуска на одной территории', 676) + 26; const g = 30, w = (W - 2 * M - 3 * g) / 4;
      D.amen.forEach(([n, , l], i) => {const x = M + (i % 4) * (w + g), yy = y + Math.floor(i / 4) * 420; arch(ctx, im[i], x, yy, w, 205); text(ctx, n, x, yy + 240, {s:20, w:600, c:C.navy, max:w}); let ty = yy + 270; l.slice(0, 4).forEach(t => {ty += wrap(ctx, t, x, ty, w, 23, {s:16, c:C.mut, lines:2}) + 5})});
    }
    {
      const ctx = page(), [mp, co] = await pics(['map', 'coast']); header(ctx);
      let y = title(ctx, 'Каплыджа, Северный Кипр', 'Впереди море, позади горы') + 26; const mw = W - 2 * M, mh = Math.round(mw * 1079 / 1920); clipImg(ctx, mp, M, y, mw, mh, 4);
      const put = (px, py) => [M + mw * px / 100, y + mh * py / 100];
      D.map.places.forEach((p, i) => {const [x, yy] = put(p[4], p[5]); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, yy, 14, 0, 7); ctx.fill(); ctx.fillStyle = p[3] === 'hotel' ? '#2A6FB8' : C.goldd; ctx.beginPath(); ctx.arc(x, yy, 12, 0, 7); ctx.fill(); text(ctx, i + 1, x, yy + 5, {a:'center', s:13, w:700, c:'#fff', raw:1})});
      const [lx, ly] = put(...D.map.lav); ctx.fillStyle = C.gold; ctx.beginPath(); ctx.arc(lx, ly, 30, 0, 7); ctx.fill(); contain(ctx, sun, lx - 19, ly - 19, 38, 38); box(ctx, lx - 46, ly + 36, 92, 32, 3, C.gold); text(ctx, 'Lavita', lx, ly + 58, {a:'center', s:17, w:700, c:'#fff', raw:1});
      y += mh + 46; const cw = (W - 2 * M - 50) / 2;
      D.map.places.forEach((p, i) => {const x = M + (i % 2) * (cw + 50), yy = y + Math.floor(i / 2) * 42; ctx.fillStyle = p[3] === 'hotel' ? '#2A6FB8' : C.goldd; ctx.beginPath(); ctx.arc(x + 12, yy - 5, 12, 0, 7); ctx.fill(); text(ctx, i + 1, x + 12, yy, {a:'center', s:13, w:700, c:'#fff', raw:1}); text(ctx, p[0], x + 36, yy, {s:17.5, c:C.ink, max:cw - 200}); text(ctx, p[1] + ' км · ' + p[2] + ' мин', x + cw, yy, {a:'right', s:17, w:600, c:C.navy}); hr(ctx, x, yy + 14, cw)});
      y += 7 * 42 + 10; const fw = (W - 2 * M) / 3, rest = HH - 110 - y - 120;
      D.far.forEach(([n, v], i) => {const x = M + i * fw; text(ctx, v, x, y + 50, lift({s:40, c:C.gold, max:fw - 20})); text(ctx, n, x, y + 82, {s:17, c:C.mut, max:fw - 20})});
      if (rest > 120) clipImg(ctx, co, M, y + 120, W - 2 * M, rest, 4, .5);
    }
  }

  /* ---------- 6. interiors ---------- */
  if (S.plans) for (const c of [...new Set(items.map(x => x.c))]) {
    const ctx = page(), im = await pics([...c.int, 'balcony']); header(ctx);
    let y = title(ctx, 'Интерьеры · ' + c.name, 'Внутри светло и спокойно') + 26; const w = W - 2 * M;
    clipImg(ctx, im[0], M, y, w, 560, 4); y += 584; const w2 = (w - 24) / 2; clipImg(ctx, im[1], M, y, w2, 330, 4); clipImg(ctx, im[2], M + w2 + 24, y, w2, 330, 4); y += 354; clipImg(ctx, im[3], M, y, w, HH - 190 - y, 4, .5);
    text(ctx, 'Визуализации концепции. Планировка и отделка вашей категории могут отличаться.', M, HH - 142, {s:16, c:C.mut, max:w});
  }

  /* ---------- 7. forecast ---------- */
  if (S.extras) {
    const ctx = page(), ry = O.ry == null ? 5 : O.ry, grow = O.grow !== false; header(ctx);
    let y = title(ctx, 'Прогноз застройщика', 'Если неделю сдавать') + 14;
    box(ctx, M, y, W - 2 * M, 92, 6, '#FBEFD6'); wrap(ctx, 'Это прогноз, а не гарантия дохода. Результат зависит от спроса, загрузки курорта и условий договора аренды.', M + 28, y + 40, W - 2 * M - 56, 29, {s:20, w:600, c:'#6B4A0E', lines:2}); y += 144;
    text(ctx, 'Первые 5 лет, из них в аренде: ' + ry, M, y, {s:23, w:600, c:C.navy, max:W - 2 * M}); y += 40;
    items.forEach(x => {
      const f = X.forecast(x.c, x.s.n, ry, grow, x.it.price), R = [['Чистая аренда за 5 лет', f.rent], ...(grow ? [['Рост стоимости программы, 45% к 5-му году', f.up]] : [])];
      box(ctx, M, y, W - 2 * M, 130 + R.length * 46, 6, C.cream); text(ctx, X.uname(x.u), M + 28, y + 52, lift({s:30, c:C.navy, max:560})); text(ctx, 'цена программы ' + m(x.s.total), W - M - 28, y + 50, {a:'right', s:17, c:C.mut});
      R.forEach(([n, v], i) => {const yy = y + 98 + i * 46; hr(ctx, M + 28, yy - 28, W - 2 * M - 56); text(ctx, n, M + 28, yy, {s:18.5, c:C.ink, max:640}); text(ctx, m(v), W - M - 28, yy, {a:'right', s:20, w:600, c:C.navy})});
      const yy = y + 104 + R.length * 46; ctx.fillStyle = C.navy; ctx.fillRect(M + 28, yy - 32, W - 2 * M - 56, 2); text(ctx, 'Всего по прогнозу', M + 28, yy, {s:19, w:700, c:C.navy}); text(ctx, m(f.all) + ' · ' + X.pct(X.dec(f.pct, 0)), W - M - 28, yy + 2, {a:'right', s:22, w:700, c:C.gold}); y += 154 + R.length * 46;
    });
    if (y < HH - 250) wrap(ctx, 'Как считает застройщик: из арендного дохода вычитаются расходы управляющей компании, остаток делится по условиям программы. Рост стоимости это оценка будущей цены новых контрактов, его можно получить только при перепродаже права.', M, y + 30, W - 2 * M, 28, {s:18, c:C.mut, lines:5});
    if (y < HH - 560) {const [b] = await pics(['balcony']); clipImg(ctx, b, M, y + 190, W - 2 * M, HH - 110 - y - 190, 4, .5)}
  }

  /* ---------- 8. contacts ---------- */
  {
    const ctx = page(C.deep), [bg] = await pics(['walk']), ph = ME && !own ? 860 : 1120; cover(ctx, bg, 0, 0, W, ph, .4); grad(ctx, 0, 300, .55, 0, '31,28,11'); grad(ctx, ph - 440, ph, 0, 1, '31,28,11'); mark(ctx, M, 56, 170, 'l', true);
    let y = ph - 80; label(ctx, ME ? 'Свяжитесь со мной' : 'Свяжитесь с нами', M, y, {c:C.goldl, s:16, ls:4}); text(ctx, ME ? 'Подберу неделю и отвечу на вопросы' : 'Подберём неделю и ответим на вопросы', M, y + 74, lift({s:54, c:'#fff', max:W - 2 * M})); y += 140;
    if (ME) {
      box(ctx, M, y, W - 2 * M, 280, 8, 'rgba(255,255,255,.07)', 'rgba(255,255,255,.16)'); ctx.fillStyle = C.gold; ctx.beginPath(); ctx.arc(M + 104, y + 112, 62, 0, 7); ctx.fill();
      text(ctx, ((ME.fn || ' ')[0] + (ME.ln || ' ')[0]).trim().toUpperCase(), M + 104, y + 128, lift({a:'center', s:44, c:'#fff', raw:1}));
      const ax = M + 206; text(ctx, (ME.fn + ' ' + (ME.ln || '')).trim(), ax, y + 86, lift({s:42, c:'#fff', max:760, raw:1})); text(ctx, [ME.role, ME.agency, ME.city].filter(Boolean).join(' · '), ax, y + 124, {s:19, c:'rgba(255,255,255,.72)', max:760});
      let cy = y + 178; const row = (l, v, url) => {if (!v || cy > y + 262) return; text(ctx, l, ax, cy, {s:16, w:600, c:C.goldl}); const w = text(ctx, v, ax + 140, cy, {s:21, w:500, c:'#fff', max:600, raw:1}); if (url) link(ax + 140, cy - 26, w, 34, url); cy += 38};
      row('WhatsApp', ME.phone, ME.phone ? 'https://wa.me/' + String(ME.phone).replace(/\D/g, '') : ''); row('Email', ME.email, ME.email ? 'mailto:' + ME.email : ''); row('Сайт', ME.web, /^https?:/.test(ME.web || '') ? ME.web : ''); y += 330;
    }
    if (!own) {
      const co = D.company; label(ctx, 'Курорт', M, y, {c:C.goldl}); text(ctx, co.name, M, y + 50, lift({s:34, c:'#fff'})); text(ctx, 'Проект ' + co.by + ' · ' + co.address, M, y + 84, {s:18, c:'rgba(255,255,255,.7)', max:W - 2 * M}); let px = M;
      [[co.phones[0][0], 'https://wa.me/' + co.phones[0][0].replace(/\D/g, '')], [co.emails[0], 'mailto:' + co.emails[0]], [co.site.replace(/^https?:\/\//, ''), co.site]].forEach(([t, url]) => {const w = text(ctx, t, px, y + 132, {s:19, w:500, c:C.goldl, raw:1}); link(px, y + 108, w, 34, url); px += w + 44}); y += 190;
    }
    if (FX) wrap(ctx, FX.note, M, HH - 268, W - 2 * M, 24, {s:15, c:'rgba(255,255,255,.85)', lines:2, raw:1});
    wrap(ctx, 'Предложение носит информационный характер и не является офертой. Цена, условия и наличие недели подтверждаются в договоре. Продаётся право пользования, а не недвижимость. Изображения: визуализации.', M, HH - 206, W - 2 * M, 24, {s:15, c:'rgba(255,255,255,.62)', lines:3});
    strip(ctx, ornW, HH - 90, 90, .35);
  }

  /* footers */
  const n = out.length, foot = own ? (ME && ME.agency) || '' : 'Lavita Beach Resort';
  out.forEach((cv, i) => {if (i === 0 || i === n - 1) return; const ctx = cv.getContext('2d'); hr(ctx, M, HH - 74, W - 2 * M); const fw = text(ctx, [foot, today].filter(Boolean).join(' · '), M, HH - 40, {s:15, w:500, c:C.mut, max:700, raw:1}); if (FX) text(ctx, '· ' + FX.rate, M + fw + 6, HH - 40, {s:15, w:500, c:C.mut, raw:1}); text(ctx, (i + 1) + ' / ' + n, W - M, HH - 40, {a:'right', s:15, w:600, c:C.navy, raw:1})});
  return {canvases:out, links};
}
function strip2(ctx, im, x, y, w, h, al){if (!im) return; ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.globalAlpha = al; const iw = im.width / im.height * h; for (let i = 0; i < w; i += iw) ctx.drawImage(im, x + i, y, iw, h); ctx.restore()}

/* PDF writer: one JPEG per page + link annotations */
const jpeg = (cv, q) => new Promise((ok, no) => cv.toBlob(b => b ? ok(b) : no(new Error('canvas')), 'image/jpeg', q));
function pdf(jpgs, links = []){
  const PW = 595.28, PH = 841.89, enc = new TextEncoder(), parts = [], offs = []; let len = 0;
  const push = x => {const b = typeof x === 'string' ? enc.encode(x) : x; parts.push(b); len += b.length};
  const esc = s => s.replace(/[\\()]/g, m => '\\' + m).replace(/[^\x20-\x7e]/g, c => encodeURIComponent(c));
  push('%PDF-1.4\n'); push(new Uint8Array([37, 226, 227, 207, 211, 10]));
  let id = 3; const pageIds = [], objs = [];
  jpgs.forEach((jpg, i) => {const pid = id++, iid = id++, cid = id++; pageIds.push(pid); objs.push({pid, iid, cid, jpg, lk:links.filter(x => x.pg === i).map(x => ({x, aid:id++}))})});
  const obj = (n, body) => {offs[n] = len; push(n + ' 0 obj\n'); body(); push('\nendobj\n')};
  obj(1, () => push('<< /Type /Catalog /Pages 2 0 R >>'));
  obj(2, () => push('<< /Type /Pages /Kids [' + pageIds.map(x => x + ' 0 R').join(' ') + '] /Count ' + jpgs.length + ' >>'));
  const sx = PW / W, sy = PH / HH;
  objs.forEach(({pid, iid, cid, jpg, lk}) => {
    obj(pid, () => push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + PW + ' ' + PH + '] /Resources << /XObject << /Im0 ' + iid + ' 0 R >> >> /Contents ' + cid + ' 0 R' + (lk.length ? ' /Annots [' + lk.map(a => a.aid + ' 0 R').join(' ') + ']' : '') + ' >>'));
    obj(iid, () => {push('<< /Type /XObject /Subtype /Image /Width ' + W + ' /Height ' + HH + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + jpg.length + ' >>\nstream\n'); push(jpg); push('\nendstream')});
    const cs = 'q ' + PW + ' 0 0 ' + PH + ' 0 0 cm /Im0 Do Q';
    obj(cid, () => push('<< /Length ' + cs.length + ' >>\nstream\n' + cs + '\nendstream'));
    lk.forEach(({x, aid}) => {const r = [x.x * sx, PH - (x.y + x.h) * sy, (x.x + x.w) * sx, PH - x.y * sy].map(v => v.toFixed(2)).join(' '); obj(aid, () => push('<< /Type /Annot /Subtype /Link /Rect [' + r + '] /Border [0 0 0] /A << /S /URI /URI (' + esc(x.url) + ') >> >>'))});
  });
  const xref = len; let xr = 'xref\n0 ' + id + '\n0000000000 65535 f \n';
  for (let i = 1; i < id; i++) xr += String(offs[i] || 0).padStart(10, '0') + ' 00000 n \n';
  push(xr + 'trailer\n<< /Size ' + id + ' /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF');
  return new Blob(parts, {type:'application/pdf'});
}
/* one pass for the offer panel: the PDF, its pages (JPEG) and small previews. Canvases are freed page by page: phones have little memory for them */
async function make(O, ME, X, tw = 480){
  const r = await pages(O, ME, X), jpgs = [], thumbs = [];
  for (const cv of r.canvases) {
    const t = document.createElement('canvas'); t.width = tw; t.height = Math.round(tw * HH / W); const c = t.getContext('2d'); c.imageSmoothingQuality = 'high'; c.drawImage(cv, 0, 0, t.width, t.height);
    thumbs.push(await jpeg(t, .82)); jpgs.push(await jpeg(cv, .86)); cv.width = cv.height = t.width = t.height = 0;
  }
  return {blob:pdf(await Promise.all(jpgs.map(async b => new Uint8Array(await b.arrayBuffer()))), r.links), pages:jpgs, thumbs};
}
window.LVPDF = {make};
}
