/* Demo server: answers the same requests as backend/Code.gs, but keeps everything in this browser (localStorage "lv-db").
   It works only while data.js has demo:true and an empty api. The real server replaces it without any other change. */
(() => {
'use strict';
const KEY = 'lv-db', PASS = 'lavita-demo';
const read = () => {try {return JSON.parse(localStorage.getItem(KEY)) || {}} catch (e) {return {}}};
let mem = null; /* when the browser forbids storage, the demo lives until the page is closed */
const db = () => ({agents:[], offers:[], sends:[], units:{}, ...(mem || read())});
const save = d => {try {localStorage.setItem(KEY, JSON.stringify(d)); mem = null} catch (e) {mem = d}};
const norm = p => String(p || '').replace(/\D/g, ''), now = () => new Date().toISOString(), rnd = () => Math.random().toString(36).slice(2, 12);
const pub = ({hash, blocked, ...a}) => a;
const COLS = ['fn', 'ln', 'agency', 'role', 'city', 'email', 'web'];

/* invented agents, offers and sends: they show the admin what a working portal looks like */
function examples(){
  const day = n => new Date(Date.now() - n * 864e5 - 36e5 * (n % 7)).toISOString(), A = [], O = [], S = [];
  [['Пример', 'Анна', 'Агентство А', 'Алматы', 21], ['Пример', 'Мурат', 'Агентство Б', 'Стамбул', 12], ['Пример', 'Ольга', 'Агентство В', 'Гирне', 5]].forEach(([ln, fn, agency, city, d], i) =>
    A.push({id:'DEMO' + i, created:day(d), fn, ln, agency, role:'', city, email:'demo' + (i + 1) + '@example.com', phone:'+90 500 000 00 0' + (i + 1), web:'', hash:'', token:'', lastLogin:day(i), logins:9 - i * 2, offers:0, blocked:''}));
  [[0, 'jun-s', 12022, 'whatsapp', 2], [0, 'kex-g', 13614, 'telegram', 3], [1, 'kco-s', 19368, 'whatsapp', 1], [0, 'kex-s', 13614, 'pdf', 6], [2, 'jun-g', 12022, 'email', 4], [1, 'kex-g', 13614, 'whatsapp', 9]].forEach(([a, u, total, channel, d], i) => {
    const g = A[a], name = {jun:'Junior', kex:'King Exclusive', kco:'King Connection'}[u.slice(0, 3)] + (u.endsWith('s') ? ' Silver' : ' Gold'), brand = i % 2 ? 'без логотипа' : 'с логотипом'; g.offers++;
    O.push({id:'DEMO-O' + i, agentId:g.id, agent:g.fn + ' ' + g.ln + ' (' + g.agency + ')', phone:g.phone, name, units:'lav:' + u, total, brand, status:'отправлено', created:day(d), updated:day(d)});
    S.push({id:'DEMO-S' + i, at:day(d), agentId:g.id, agent:g.fn + ' ' + g.ln, agency:g.agency, phone:g.phone, offerId:'DEMO-O' + i, name, units:'lav:' + u, total, currency:'GBP', channel, lang:'ru', brand, device:i % 3 ? 'телефон' : 'компьютер'});
  });
  return {A, O, S};
}

async function handle(action, b){
  await new Promise(r => setTimeout(r, 120));
  const d = db(), at = now(), by = p => d.agents.find(x => norm(x.phone) === norm(p)), offersOf = id => d.offers.filter(o => o.agentId === id && o.json).map(o => o.json);
  if (action === 'status') return {ok:true, units:d.units, google:''};
  if (action === 'register') {
    const a = b.agent || {};
    if (norm(a.phone).length < 8 || !b.hash) return {ok:false, error:'phone'};
    if (!a.fn || !a.agency) return {ok:false, error:'fields'};
    if (by(a.phone)) return {ok:false, error:'exists'};
    const r = {id:'AG' + Date.now().toString(36).toUpperCase(), created:at, role:'', web:'', logo:'', ...Object.fromEntries(COLS.map(k => [k, String(a[k] || '').slice(0, 120)])), phone:'+' + norm(a.phone), hash:b.hash, token:rnd(), lastLogin:at, logins:1, offers:0, blocked:''};
    d.agents.push(r); save(d); return {ok:true, agent:pub(r), units:d.units};
  }
  if (action === 'login') {
    const a = by(b.phone); if (!a) return {ok:false, error:'not_found'}; if (a.blocked) return {ok:false, error:'blocked'}; if (a.hash !== b.hash) return {ok:false, error:'password'};
    a.token = a.token || rnd(); a.lastLogin = at; a.logins++; save(d); return {ok:true, agent:pub(a), offers:offersOf(a.id), units:d.units};
  }
  if (/^(admin|setStatus|resetPassword|block|deleteAgent|seed)$/.test(action)) {
    if (b.admin !== PASS) return {ok:false, error:'admin'};
    if (action === 'admin') return {ok:true, agents:d.agents.map(pub), offers:d.offers.map(({json, ...o}) => o), sends:d.sends, units:d.units};
    if (action === 'setStatus') {if (b.status === 'n') delete d.units[b.key]; else d.units[b.key] = b.status; save(d); return {ok:true, units:d.units}}
    if (action === 'seed') {
      const mine = x => !/^DEMO/.test(x.id); d.agents = d.agents.filter(mine); d.offers = d.offers.filter(mine); d.sends = d.sends.filter(mine);
      if (b.on) {const e = examples(); d.agents.push(...e.A); d.offers.push(...e.O); d.sends.push(...e.S)} save(d); return {ok:true};
    }
    const a = d.agents.find(x => x.id === b.id); if (!a) return {ok:false, error:'not_found'};
    if (action === 'deleteAgent') d.agents = d.agents.filter(x => x !== a);
    if (action === 'block') a.blocked = b.blocked ? 'да' : '';
    if (action === 'resetPassword') {a.hash = b.hash; a.token = ''}
    save(d); return {ok:true};
  }
  const me = d.agents.find(x => norm(x.phone) === norm(b.phone) && b.token && x.token === b.token);
  if (!me) return {ok:false, error:'auth'}; if (me.blocked) return {ok:false, error:'blocked'};
  if (action === 'me') return {ok:true, agent:pub(me), offers:offersOf(me.id), units:d.units, google:''};
  if (action === 'profile') {COLS.concat('logo').forEach(k => {if (b.agent && b.agent[k] != null) me[k] = b.agent[k]}); save(d); return {ok:true}}
  if (action === 'saveOffer') {
    const o = b.offer, s = b.summary || {}, i = d.offers.findIndex(x => x.id === o.id), r = {id:o.id, agentId:me.id, agent:me.fn + ' ' + me.ln + ' (' + me.agency + ')', phone:me.phone, name:s.name, units:s.units, total:s.total, brand:o.brand === 'agent' ? 'без логотипа' : 'с логотипом', status:o.status === 'sent' ? 'отправлено' : 'черновик', created:i < 0 ? at : d.offers[i].created, updated:at, json:o};
    if (i < 0) d.offers.push(r); else d.offers[i] = r; me.offers = d.offers.filter(x => x.agentId === me.id).length; save(d); return {ok:true};
  }
  if (action === 'deleteOffer') {d.offers = d.offers.filter(x => x.id !== b.id || x.agentId !== me.id); me.offers = d.offers.filter(x => x.agentId === me.id).length; save(d); return {ok:true}}
  if (action === 'logSend') {
    const x = b.send; if (!d.sends.some(s => s.id === x.id)) d.sends.push({...x, at, agentId:me.id, agent:(me.fn + ' ' + me.ln).trim(), agency:me.agency, phone:me.phone, brand:x.brand === 'agent' ? 'без логотипа' : 'с логотипом', device:x.device === 'phone' ? 'телефон' : 'компьютер'});
    save(d); return {ok:true};
  }
  return {ok:false, error:'server'};
}
window.LVDemo = Object.assign(handle, {password:PASS});
})();
