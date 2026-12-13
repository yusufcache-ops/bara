/* Bara web: Android uygulamasının tarayıcı sürümü. Ek kütüphane yok; Supabase REST + Realtime (WebSocket). */
'use strict';
const URL_ = 'https://faihavximmitsxnrxqqp.supabase.co';
const KEY = 'sb_publishable_f230ZKWEuezzL8Xvoqq-uA_iOWX4vyG';
const DOMAIN = 'bara.local';
const VERSION = 'Bara Web 2.8';
const NO_PERM = 'Bunun için yetkin yok, yöneticiye başvur';
const SLOT = 15 * 60000;

// ---------- yardımcılar ----------
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const trUp = s => String(s).toLocaleUpperCase('tr');
const pad = n => String(n).padStart(2, '0');
const fmtNum = v => v == null || v === '' || isNaN(v) ? '-' : (Number.isInteger(+v) ? String(+v) : (+v).toFixed(2).replace(/0+$/, '').replace(/\.$/, '').replace('.', ','));
const parseNum = s => { const v = parseFloat(String(s).trim().replace(',', '.')); return isNaN(v) ? null : v; };
const hm = ms => { const d = new Date(ms); return d.getHours() === 0 && d.getMinutes() === 0 ? '24:00' : pad(d.getHours()) + ':' + pad(d.getMinutes()); };
const dayStart = (d = new Date()) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
const sameDay = (a, b) => dayStart(new Date(a)) === dayStart(new Date(b));
const AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const GUNLER = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
const GUN_KISA = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
function clock(ms) {
  const d = new Date(ms), now = Date.now(), t = pad(d.getHours()) + ':' + pad(d.getMinutes());
  if (sameDay(ms, now)) return t;
  if (sameDay(ms, now - 864e5)) return 'dün ' + t;
  return d.getDate() + '.' + (d.getMonth() + 1) + ' ' + t;
}
function lastSeen(ms) { return ms ? 'Son görülme ' + clock(ms) : 'Henüz görülmedi'; } // uygulamadaki gibi
const ymStr = d => d.getFullYear() + '-' + pad(d.getMonth() + 1);
const personKey = s => String(s || '').toLocaleLowerCase('tr').replace(/ı/g, 'i').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/[^a-z0-9]/g, '');
const initials = s => (String(s || '?').trim().split(/\s+/).slice(0, 2).map(w => trUp(w[0] || '')).join('')) || '?';

// ---------- simgeler ----------
const P = {
  menu: 'M4 7h16M4 12h16M4 17h16', home: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  book: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5zM4 19.5V21h16',
  folder: 'M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2.5h8.5A1.5 1.5 0 0 1 21 9v9.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z',
  users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
  chart: 'M4 19h16M4 15l5-5 4 4 7-7', user: 'M12 4a4 4 0 1 0 0 8a4 4 0 1 0 0-8zM4 21a8 8 0 0 1 16 0',
  back: 'M15 18l-6-6 6-6', dots: 'M12 5h.01M12 12h.01M12 19h.01', upload: 'M12 16V4M7 9l5-5 5 5M4 20h16',
  cam: 'M4 8h3l2-3h6l2 3h3v11H4zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8', left: 'M15 18l-6-6 6-6', right: 'M9 6l6 6-6 6',
  down: 'M6 9l6 6 6-6', up: 'M18 15l-6-6-6 6', eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6',
  file: 'M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8zM14 3v5h5', search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14M20 20l-3.5-3.5',
  bolt: 'M13 2 3 14h9l-1 8 10-12h-9z',
  sun: 'M12 8a4 4 0 1 0 .01 0zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
  cloud: 'M7 18h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 2A3 3 0 0 0 7 18z', rain: 'M7 15h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 2A3 3 0 0 0 7 15zM8 18l-1 3M12 18l-1 3M16 18l-1 3',
  snow: 'M7 14h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 2A3 3 0 0 0 7 14zM8 18h.01M12 20h.01M16 18h.01M10 22h.01M14 22h.01', fog: 'M4 9h16M6 13h12M4 17h16',
  lock: 'M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4', moon: 'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z', logout: 'M15 4h4v16h-4M10 17l5-5-5-5M15 12H3',
};
const ico = (k, sw = 1.8) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"><path d="${P[k]}"/></svg>`;

// ---------- saat ve hava (Nizip, Open-Meteo: anahtar ve konum izni gerektirmez) ----------
const WX = { v: null, at: 0 };
function wxIcon(w) {
  const c = w.code;
  if (c <= 1) return w.day ? ['sun', '#FFCF5A'] : ['moon', '#9DBBFF'];
  if (c === 45 || c === 48) return ['fog', '#A3B3CE'];
  if ((c >= 71 && c <= 77) || c === 85 || c === 86) return ['snow', '#DCE7FF'];
  if ((c >= 51 && c <= 67) || (c >= 80 && c <= 82) || c >= 95) return ['rain', '#8FB2FF'];
  return ['cloud', '#A3B3CE'];
}
const WX_IKON={
 gunes:`<svg viewBox="0 0 24 24"><defs><radialGradient id="sg"><stop offset="0" stop-color="#FFE08A"/><stop offset="1" stop-color="#FFB627"/></radialGradient></defs><g class="rot" stroke="#FFCF5A" stroke-width="1.7" stroke-linecap="round"><path d="M12 1.5v2.2M12 20.3v2.2M4.6 4.6l1.5 1.5M17.9 17.9l1.5 1.5M1.5 12h2.2M20.3 12h2.2M4.6 19.4l1.5-1.5M17.9 6.1l1.5-1.5"/></g><circle class="pulse" cx="12" cy="12" r="4.6" fill="url(#sg)"/></svg>`,
 gece:`<svg viewBox="0 0 24 24"><path class="pulse" d="M19.5 14.6A7.6 7.6 0 1 1 9.4 4.5a6.2 6.2 0 0 0 10.1 10.1z" fill="#CFDCFF" opacity=".95"/><circle class="twk" cx="19" cy="5" r=".9" fill="#fff"/><circle class="twk" style="animation-delay:1s" cx="16" cy="2.5" r=".6" fill="#fff"/></svg>`,
 bulut:`<svg viewBox="0 0 24 24"><circle cx="16.5" cy="8" r="3.6" fill="#FFCF5A" class="pulse"/><path class="drift" d="M6.5 19h10a3.8 3.8 0 0 0 .3-7.6 5.6 5.6 0 0 0-10.6 1.7A3 3 0 0 0 6.5 19z" fill="#E3EAF6"/></svg>`,
 yagmur:`<svg viewBox="0 0 24 24"><path d="M6.5 14.5h10a3.8 3.8 0 0 0 .3-7.6 5.6 5.6 0 0 0-10.6 1.7 3 3 0 0 0 .3 5.9z" fill="#B9C7DE"/><g stroke="#7FB0FF" stroke-width="1.7" stroke-linecap="round"><path class="rd" d="M8.5 17.5l-.8 2.5"/><path class="rd rd2" d="M12.5 17.5l-.8 2.5"/><path class="rd rd3" d="M16.5 17.5l-.8 2.5"/></g></svg>`,
 kar:`<svg viewBox="0 0 24 24"><path d="M6.5 13.5h10a3.8 3.8 0 0 0 .3-7.6 5.6 5.6 0 0 0-10.6 1.7 3 3 0 0 0 .3 5.9z" fill="#D6E0F0"/><g fill="#fff"><circle class="rd" cx="8.5" cy="17.5" r="1.1"/><circle class="rd rd2" cx="12.5" cy="18.5" r="1.1"/><circle class="rd rd3" cx="16.5" cy="17.5" r="1.1"/></g></svg>`,
 sis:`<svg viewBox="0 0 24 24"><g class="drift" stroke="#D0D9E8" stroke-width="1.8" stroke-linecap="round"><path d="M3.5 9h17"/><path d="M6 13h12" opacity=".75"/><path d="M3.5 17h17" opacity=".55"/></g></svg>`,
 firtina:`<svg viewBox="0 0 24 24"><path d="M6.5 13.5h10a3.8 3.8 0 0 0 .3-7.6 5.6 5.6 0 0 0-10.6 1.7 3 3 0 0 0 .3 5.9z" fill="#8E9BB3"/><path class="flk" d="M12.8 12.5l-3 5h3.4l-1.8 4.5 5-6.4h-3.5l1.6-3.1z" fill="#FFD44D"/></svg>`,
};
function wxKey(w) { const c = w.code; if (c <= 1) return w.day ? 'gunes' : 'gece'; if (c === 45 || c === 48) return 'sis';
  if ((c >= 71 && c <= 77) || c === 85 || c === 86) return 'kar'; if (c >= 95) return 'firtina'; if ((c >= 51 && c <= 67) || (c >= 80 && c <= 82)) return 'yagmur'; return 'bulut'; }
function wxAd(w) { const c = w.code; if (c === 0) return w.day ? 'Güneşli' : 'Açık'; if (c === 1) return w.day ? 'Az bulutlu' : 'Açık'; if (c === 2) return 'Parçalı bulutlu';
  if (c === 3) return 'Kapalı'; if (c === 45 || c === 48) return 'Sisli'; if (c >= 51 && c <= 55) return 'Çisenti'; if (c === 56 || c === 57) return 'Donan çisenti';
  if (c >= 61 && c <= 65) return 'Yağmurlu'; if (c === 66 || c === 67) return 'Donan yağmur'; if (c >= 71 && c <= 77) return 'Kar yağışlı'; if (c >= 80 && c <= 82) return 'Sağanak yağışlı';
  if (c === 85 || c === 86) return 'Kar sağanağı'; if (c === 95) return 'Gök gürültülü fırtına'; if (c >= 96) return 'Dolulu fırtına'; return 'Bulutlu'; }
function wxIkon(w) {
  let k = wxKey(w), svg = WX_IKON[k];
  if (k === 'bulut' && !w.day) svg = svg.replace(/<circle cx="16.5" cy="8" r="3.6"[^>]*\/>/, '').replace(/(<path class="drift"[^>]*\/>)/, '<g transform="translate(0 -1.3)">$1</g>'); // bulutlu gecede güneş yok, bulut ortalanır
  if (document.documentElement.classList.contains('light')) svg = svg.replace(/#E3EAF6|#D6E0F0|#D0D9E8/g, '#9AA9C2').replace(/#B9C7DE/g, '#8C9BB5').replace(/#CFDCFF/g, '#6F86C4').replace(/fill="#fff"/g, 'fill="#7A8FB8"');
  return svg;
}
function weatherClock() {
  const now = new Date(), hhmm = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
  let hava = '';
  if (WX.v) hava = `<span class="wpill wpi"><span class="wxi">${wxIkon(WX.v)}</span>${WX.v.temp}°</span>`;
  return `<span id="wcHava">${hava}</span><span class="wpill" id="wcSaat">${hhmm}</span>`;
}
async function fetchWeather() {
  if (WX.v && Date.now() - WX.at < 15 * 60e3) return;
  try {
    const r = await fetch('https://api.open-meteo.com/v1/forecast?latitude=37.01&longitude=37.79&current=temperature_2m,weather_code,is_day&daily=sunrise,sunset&forecast_days=1&timezone=auto');
    const j = await r.json(), c = j.current;
    const ms = k => { try { return new Date(j.daily[k][0]).getTime() || 0; } catch (_) { return 0; } }; // yerel saat (timezone=auto)
    WX.v = { temp: Math.round(c.temperature_2m), code: c.weather_code, day: c.is_day === 1, sunrise: ms('sunrise'), sunset: ms('sunset') }; WX.at = Date.now();
    if (UI.tab === 'home' && !UI.modal) render(); // üst çubuk ve tarihin yanındaki hava adı
  } catch (_) { /* internet yoksa hava görünmez */ }
}
setInterval(() => {
  const el = $('#wcSaat'); if (el) { const n = new Date(); el.textContent = String(n.getHours()).padStart(2, '0') + ':' + String(n.getMinutes()).padStart(2, '0'); }
}, 15e3);
setInterval(fetchWeather, 5 * 60e3);
fetchWeather();

// ---------- bildirim ----------
function toast(text, kind = 'info') {
  const c = { info: 'var(--brand)', ok: 'var(--ok)', warn: 'var(--warn)', err: 'var(--bad)' }[kind];
  const el = document.createElement('div');
  el.className = 'toast'; el.innerHTML = `<i style="background:${c}"></i><span>${esc(text)}</span>`;
  $('#toast').appendChild(el);
  setTimeout(() => el.remove(), kind === 'err' ? 6000 : 3000);
}

// ---------- oturum ve istekler ----------
let sess = null; // {access, refresh, exp, uid, username}
function saveSess() { if (sess) sessionStorage.setItem('bara', JSON.stringify(sess)); else sessionStorage.removeItem('bara'); }
async function authReq(body, grant) {
  const r = await fetch(`${URL_}/auth/v1/token?grant_type=${grant}`, { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error_code === 'invalid_credentials' ? 'Kullanıcı adı ya da şifre yanlış' : (j.msg || j.error_description || 'Giriş yapılamadı'));
  return j;
}
function setSess(j) {
  const email = j.user?.email || '';
  sess = { access: j.access_token, refresh: j.refresh_token, exp: Date.now() + (j.expires_in || 3600) * 1000, uid: j.user?.id, username: email.replace('@' + DOMAIN, '') };
  saveSess();
}
async function token() {
  if (!sess) throw new Error('Oturum yok');
  if (Date.now() > sess.exp - 60000) {
    try { setSess(await authReq({ refresh_token: sess.refresh }, 'refresh_token')); }
    catch (e) { logout(true); throw e; }
  }
  return sess.access;
}
async function api(method, path, body, prefer, retried) {
  const h = { apikey: KEY, Authorization: 'Bearer ' + await token() };
  if (body !== undefined) h['Content-Type'] = 'application/json';
  if (prefer) h.Prefer = prefer;
  let r;
  try { r = await fetch(URL_ + path, { method, headers: h, body: body === undefined ? undefined : JSON.stringify(body) }); }
  catch (e) { throw new Error('Sunucuya ulaşılamadı, internet bağlantını kontrol et'); }
  const t = await r.text();
  if (r.status === 401 && !retried && sess) { sess.exp = 0; return api(method, path, body, prefer, true); } // oturum yenilenip bir kez daha denenir
  if (!r.ok) { let m = t; try { const j = JSON.parse(t); m = j.message || j.msg || t; } catch (_) {} throw new Error(/row-level security|permission/i.test(m) ? NO_PERM : m); }
  return t ? JSON.parse(t) : null;
}
async function storageGet(bucket, path) {
  const r = await fetch(`${URL_}/storage/v1/object/authenticated/${bucket}/${path.split('/').map(encodeURIComponent).join('/')}`, { headers: { apikey: KEY, Authorization: 'Bearer ' + await token() } });
  if (!r.ok) throw new Error('Dosya indirilemedi');
  return r.blob();
}
async function storagePut(bucket, path, blob, type, upsert = false) {
  const r = await fetch(`${URL_}/storage/v1/object/${bucket}/${path}`, { method: 'POST', headers: { apikey: KEY, Authorization: 'Bearer ' + await token(), 'Content-Type': type, 'x-upsert': String(upsert) }, body: blob });
  if (!r.ok) { const t = await r.text(); throw new Error(/security|Unauthorized/i.test(t) ? NO_PERM : 'Yüklenemedi'); }
}
async function storageDel(bucket, paths) {
  await fetch(`${URL_}/storage/v1/object/${bucket}`, { method: 'DELETE', headers: { apikey: KEY, Authorization: 'Bearer ' + await token(), 'Content-Type': 'application/json' }, body: JSON.stringify({ prefixes: paths }) }).catch(() => {});
}
async function tryDo(fn, okMsg) {
  try { await fn(); if (okMsg) toast(okMsg, 'ok'); return true; }
  catch (e) { toast(e.message || 'Hata', e.message === NO_PERM ? 'warn' : 'err'); return false; }
}

// ---------- veri ----------
const S = { people: [], shifts: [], files: [], ytbs: [], manual: [], durum: null, online: new Set(), photos: {}, loaded: false };
// Uygulamanın kurucusu: ekipte ve profilde "Kurucu" rozetiyle görünür
const FOUNDER = 'yusufteke';
const isFounder = u => (u || '').trim().toLowerCase() === FOUNDER;
const FOUNDER_TAG = `<span class="tag tag-kurucu">Kurucu</span>`;
const me = () => S.people.find(p => p.uid === sess?.uid) || { uid: sess?.uid, kadi: sess?.username, ad: '', rol: 'uye', foto: 0 };
const isAdmin = () => me().rol === 'yonetici';
const myName = () => displayName(me());
const loaders = {
  kullanicilar: async () => { S.people = await api('GET', '/rest/v1/kullanicilar?select=*') || []; loadPhotos(); },
  vardiya_cizelge: async () => { S.shifts = (await api('GET', '/rest/v1/vardiya_cizelge?select=ay,veri') || []).map(r => ({ ay: r.ay, rows: (r.veri?.kisiler || []).map(k => ({ ad: k.ad, kodlar: k.kodlar || [] })) })); },
  dosyalar: async () => { S.files = await api('GET', '/rest/v1/dosyalar?select=*&order=zaman.desc') || []; },
  // Son 31 gün (grafiğin 30 gün görünümü için); sunucu tek istekte en fazla 1000 satır verdiğinden sayfalı okunur
  ytbs_giris: async () => {
    const from = new Date(Date.now() - 31 * 864e5).toISOString(), out = [];
    for (let off = 0; off <= 20000; off += 1000) {
      const page = await api('GET', `/rest/v1/ytbs_giris?select=*&zaman=gte.${from}&order=zaman.asc&limit=1000&offset=${off}`) || [];
      out.push(...page); if (page.length < 1000) break;
    }
    S.ytbs = out.map(e => ({ ...e, t: Date.parse(e.zaman) }));
  },
  ytbs_elle: async () => { S.manual = (await api('GET', '/rest/v1/ytbs_elle?select=*&order=zaman.desc&limit=1') || []).map(e => ({ ...e, t: Date.parse(e.zaman) })); },
  ytbs_durum: async () => { S.durum = (await api('GET', '/rest/v1/ytbs_durum?id=eq.bot&select=*') || [])[0] || null; },
};
let renderQueued = false;
function rerender() { if (renderQueued) return; renderQueued = true; requestAnimationFrame(() => { renderQueued = false; render(); }); }
async function reload(table) { try { await loaders[table](); rerender(); } catch (e) { console.warn(table, e); } }
async function reloadAll() { await Promise.all(Object.keys(loaders).map(k => loaders[k]().catch(e => console.warn(k, e)))); S.loaded = true; rerender(); }
async function loadPhotos() {
  for (const p of S.people) {
    const k = p.uid + ':' + (p.foto || 0);
    if (!p.foto || S.photos[k] !== undefined) continue;
    S.photos[k] = null;
    storageGet('avatarlar', `${p.uid}/foto-${p.foto}.jpg`).catch(() => storageGet('avatarlar', `${p.uid}/foto.jpg`)) // ilk sürümden kalan ad
      .then(b => { S.photos[k] = URL.createObjectURL(b); rerender(); }).catch(() => {});
  }
}
function photoOf(p) { return p && p.foto ? S.photos[p.uid + ':' + p.foto] : null; }
function personByName(name) {
  const k = personKey(name);
  return S.people.find(p => personKey(p.kadi) === k || (p.ad && personKey(p.ad) === k));
}
/** Görünen ad: profildeki ad, yoksa çizelgedeki adı, yoksa kullanıcı adı (uygulamadaki gibi). */
function displayName(p) {
  if (!p) return 'Ekip';
  if (p.ad) return p.ad;
  const k = personKey(p.kadi);
  for (const m of S.shifts) for (const r of m.rows) if (personKey(r.ad) === k) return r.ad;
  return p.kadi || 'Ekip';
}
function avatar(p, size, fallbackName) {
  const ph = photoOf(p), nm = p?.ad || fallbackName || (p ? displayName(p) : '?');
  return `<span class="avatar" style="width:${size}px;height:${size}px;font-size:${Math.round(size / 3)}px;${ph ? `background-image:url(${ph})` : ''}">${ph ? '' : esc(initials(nm))}</span>`;
}

// ---------- canlı bağlantı (Realtime: değişiklikler + aktiflik) ----------
let ws = null, wsRef = 1, hbTimer = null, wsJoined = false;
function wsSend(topic, event, payload) { if (ws && ws.readyState === 1) ws.send(JSON.stringify({ topic, event, payload, ref: String(wsRef++) })); }
async function connectRealtime() {
  try { await token(); } catch (_) { return; }
  ws = new WebSocket(`${URL_.replace('https', 'wss')}/realtime/v1/websocket?apikey=${KEY}&vsn=1.0.0`);
  ws.onopen = () => {
    wsSend('realtime:ekip-aktif', 'phx_join', { config: { broadcast: { self: false }, presence: { key: '' }, postgres_changes: [{ event: '*', schema: 'public' }] }, access_token: sess.access });
    clearInterval(hbTimer);
    hbTimer = setInterval(async () => { wsSend('phoenix', 'heartbeat', {}); try { wsSend('realtime:ekip-aktif', 'access_token', { access_token: await token() }); } catch (_) {} }, 25000);
  };
  const keys = {};
  ws.onmessage = ev => {
    const m = JSON.parse(ev.data);
    if (m.event === 'phx_reply' && m.topic === 'realtime:ekip-aktif' && m.payload?.status === 'ok' && !wsJoined) { wsJoined = true; track(); }
    if (m.event === 'postgres_changes') { const tb = m.payload?.data?.table; if (loaders[tb]) reload(tb); }
    if (m.event === 'presence_state') { Object.keys(keys).forEach(k => delete keys[k]); for (const [k, v] of Object.entries(m.payload || {})) keys[k] = v.metas?.[0]?.uid; S.online = new Set(Object.values(keys).filter(Boolean)); rerender(); }
    if (m.event === 'presence_diff') {
      for (const k of Object.keys(m.payload?.leaves || {})) delete keys[k];
      for (const [k, v] of Object.entries(m.payload?.joins || {})) keys[k] = v.metas?.[0]?.uid;
      S.online = new Set(Object.values(keys).filter(Boolean)); rerender();
    }
  };
  ws.onclose = () => { wsJoined = false; clearInterval(hbTimer); if (sess) setTimeout(connectRealtime, 5000); };
}
function track() { if (sess && !document.hidden) wsSend('realtime:ekip-aktif', 'presence', { type: 'presence', event: 'track', payload: { uid: sess.uid } }); }
function untrack() { wsSend('realtime:ekip-aktif', 'presence', { type: 'presence', event: 'untrack' }); }
function touch() { if (sess) api('POST', '/rest/v1/kullanicilar', { uid: sess.uid, son_gorulme: Date.now() }, 'resolution=merge-duplicates,return=minimal').catch(() => {}); }
document.addEventListener('visibilitychange', () => { if (!sess) return; if (document.hidden) untrack(); else { track(); reloadAll(); } touch(); });
setInterval(() => { if (sess && !document.hidden) { touch(); track(); } }, 60000);
setInterval(() => { if (sess && !document.hidden) rerender(); }, 5000); // saat, vardiya ve bot durumu
setInterval(() => { if (sess && !document.hidden && !wsJoined) reloadAll(); }, 30000); // canlı bağlantı yoksa yedek

// ---------- vardiya hesapları (uygulamayla aynı) ----------
const CODES = {
  '1': [[0, 8, 0]], '2': [[8, 16, 0]], '3': [[16, 24, 0]], '4': [[8, 16, 0]],
  '2/3': [[8, 16, 0], [16, 20, 0]], '1/3': [[20, 24, 0], [0, 8, 1]], '3/2': [[12, 16, 0], [16, 24, 0]],
  '1/2': [[0, 8, 0], [8, 12, 0]], '3/1': [[16, 24, 0], [0, 4, 1]], '2/1': [[4, 8, 0], [8, 16, 0]],
};
const ALL_CODES = ['1', '2', '3', '4', '1/2', '3/2', '2/3', '1/3', '3/1', '2/1', 'H', 'Sİ', 'R', 'G', 'D', 'SO', 'Eİ', 'ÜZİ', 'ÜLİ', 'BT', 'ÇH', 'ÇB', ''];
const LABELS = { '1': '00-08', '2': '08-16', '3': '16-24', '4': '08-16 yedek', '2/3': '08-20', '1/3': '20-08', '3/2': '12-24', '1/2': '00-12', '3/1': '16-04', '2/1': '04-16', H: 'Hafta tatili', 'Sİ': 'Senelik izin', R: 'Raporlu', G: 'Geçici görevli', D: 'Devamsız', SO: 'Sosyal izin', 'Eİ': 'Eğitim izni', 'ÜZİ': 'Ücretsiz izin', 'ÜLİ': 'Ücretli izin', BT: 'Bayram tatili', 'ÇH': 'Çalışılan hafta tatili', 'ÇB': 'Çalışılan bayram tatili' };
const norm = c => trUp(String(c || '').trim().replace(/[_\\]/g, '/'));
function duties(name, code, day) { // day: Date (gün başı)
  const c = norm(code), parts = CODES[c];
  if (!parts) return [];
  const list = parts.map(([s, e, off]) => { const d = new Date(day.getFullYear(), day.getMonth(), day.getDate() + off); return { name, code: c, start: d.getTime() + s * 36e5, end: d.getTime() + e * 36e5, backup: c === '4' }; }).sort((a, b) => a.start - b.start);
  const out = [];
  for (const d of list) { const l = out[out.length - 1]; if (l && l.end === d.start) l.end = d.end; else out.push({ ...d }); }
  return out;
}
function dutiesAround(day) {
  const out = [];
  for (const off of [-1, 0]) {
    const d = new Date(day.getFullYear(), day.getMonth(), day.getDate() + off);
    const m = S.shifts.find(x => x.ay === ymStr(d));
    if (!m) continue;
    for (const r of m.rows) { const code = r.kodlar[d.getDate() - 1]; if (code != null) out.push(...duties(r.ad, code, d)); }
  }
  return out;
}
function onDuty(now = Date.now()) { return dutiesAround(new Date(now)).filter(d => now >= d.start && now < d.end).sort((a, b) => (a.backup - b.backup) || (a.start - b.start)); }
function dayPlan(day) {
  const s = dayStart(day), e = s + 864e5;
  return dutiesAround(day).filter(d => d.end > s && d.start < e).map(d => ({ ...d, start: Math.max(d.start, s), end: Math.min(d.end, e) })).sort((a, b) => (a.start - b.start) || (a.backup - b.backup));
}
const range = d => { const f = t => { const x = new Date(t); return pad(x.getHours()) + ':00'; }; const e = new Date(d.end); return f(d.start) + '-' + (e.getHours() === 0 && e.getMinutes() === 0 ? '24:00' : f(d.end)); };

// ---------- uygulama durumu ----------
const UI = { span: 0, tab: sessionStorage.getItem('tab') || 'home', drawer: false, section: null, search: '', modal: null, chart: 2, menuFile: null, shiftDay: 0, shiftMonth: null, monthOpen: false, showAll: false };
// Açık temada pastel ikon renklerinin okunur koyu karşılıkları
const LIGHT_ACC = { '#7FB0FF': '#2F6BD9', '#9DBBFF': '#2F6BD9', '#8FB2FF': '#2F6BD9', '#5EE0C0': '#0E8F72', '#2BD49A': '#0E7A55', '#FFC83D': '#B07A00', '#FFCF5A': '#B07A00',
  '#C49BFF': '#6D3FD9', '#FF8FA3': '#C8364F', '#A9B8D4': '#55688A', '#A3B3CE': '#55688A', '#DCE7FF': '#55688A' };
const acc = col => document.documentElement.classList.contains('light') ? (LIGHT_ACC[col] || col) : col;
const TAB_COLORS = { home: '#7FB0FF', shift: '#5EE0C0', files: '#FFC83D', team: '#C49BFF', ytbs: '#FF8FA3', profile: '#A9B8D4' };
const TABS = [['home', 'Ana sayfa', 'home'], ['shift', 'Vardiya', 'book'], ['files', 'Dosyalar', 'folder'], ['team', 'Ekip', 'users'], ['ytbs', 'YTBS', 'chart'], ['profile', 'Profil', 'user']];
const SECTIONS = [['vardiya', 'Vardiya', 'Vardiya çizelgeleri'], ['degerler', 'Değerler', 'Değer kağıtları'], ['aylik', 'Aylık faaliyet', 'Aylık raporlar'], ['diger', 'Diğer', 'Diğer dosyalar']];
function go(tab) { UI.tab = tab; UI.drawer = false; UI.section = null; UI.menuFile = null; sessionStorage.setItem('tab', tab); render(); window.scrollTo(0, 0); }

// ---------- tema ----------
function applyTheme() {
  const t = localStorage.getItem('tema') || 'system';
  const dark = t === 'dark' || (t === 'system' && !matchMedia('(prefers-color-scheme: light)').matches);
  document.documentElement.classList.toggle('light', !dark);
  document.querySelector('meta[name=theme-color]').content = dark ? '#07111F' : '#EEF3FA';
}
matchMedia('(prefers-color-scheme: light)').addEventListener('change', applyTheme);
applyTheme();

// ---------- çizim ----------
function render() {
  const app = $('#app');
  if (!sess) { if (!app.querySelector('.login')) app.innerHTML = loginView(); return; }
  const y = window.scrollY;
  // Yeniden çizimde yazılanlar ve imleç kaybolmasın (pencereler, arama kutusu)
  const vals = {}; app.querySelectorAll('input[id]').forEach(i => { vals[i.id] = i.value; });
  const act = document.activeElement, focusId = act && act.id && app.contains(act) ? act.id : null;
  const sel = focusId && act.selectionStart != null ? [act.selectionStart, act.selectionEnd] : null;
  let body;
  if (!S.loaded) body = `<div class="page"><div class="row m" style="padding:40px 0;justify-content:center"><div class="spin"></div>Bağlanıyor...</div></div>`;
  else body = ({ home: homeView, shift: shiftView, files: filesView, team: teamView, ytbs: ytbsView, profile: profileView }[UI.tab] || homeView)();
  const topbar = (UI.tab === 'files' && UI.section) ? '' : `<div class="top"><button class="iconbtn" data-act="drawer" aria-label="Menü">${ico('menu', 2)}</button><span style="font-size:18px;font-weight:600">Bara</span>${UI.tab === 'home' && !homeLayout().hidden.includes('hava') ? `<span class="grow"></span>${weatherClock()}` : ''}</div>`;
  const modalKey = UI.modal ? JSON.stringify([UI.modal.type, UI.modal.r, UI.modal.day]) : '';
  app.innerHTML = topbar + body + drawerView() + (UI.modal ? modalView() : '');
  if (modalKey && modalKey === render.lastModal) for (const [id, v] of Object.entries(vals)) { const i = document.getElementById(id); if (i && i.type !== 'file') i.value = v; }
  else if (vals.search != null) { const i = document.getElementById('search'); if (i) i.value = UI.search; }
  render.lastModal = modalKey;
  if (focusId) { const i = document.getElementById(focusId); if (i) { i.focus({ preventScroll: true }); if (sel) try { i.setSelectionRange(sel[0], sel[1]); } catch (_) {} } }
  window.scrollTo(0, y);
  if (UI.tab === 'home') semaBind();
}

function loginView() {
  return `<div class="login">
  <div class="row" style="gap:14px;margin-bottom:8px"><img src="icon.svg" width="56" height="56" alt="" style="border-radius:18px;display:block">
  <div><div class="h1">Bara</div><div class="m sm">Nizip OSB Mobil TM</div></div></div>
  <form id="loginForm" class="col">
    <div class="field"><label>Kullanıcı adı</label><input class="inp" name="u" autocomplete="username" autocapitalize="none" required></div>
    <div class="field"><label>Şifre</label><div style="position:relative"><input class="inp" name="p" type="password" autocomplete="current-password" required style="padding-right:52px">
    <button type="button" class="iconbtn" data-act="eye" style="position:absolute;right:2px;top:2px;width:44px;height:44px;border:0;background:transparent" aria-label="Şifreyi göster">${ico('eye')}</button></div></div>
    <button class="btn pri" type="submit" id="loginBtn">Giriş yap</button>
  </form></div>`;
}

function drawerView() {
  const p = me(), files = S.files.length, online = new Set([...S.online, sess.uid]).size;
  const sub = { home: 'Vardiya, sistem durumu', shift: 'Bugün, yarın ve aylık çizelge', files: files ? files + ' dosya' : 'Henüz dosya yok', team: online + ' kişi çevrimiçi', ytbs: 'Otomatik değer girişi', profile: 'Ad, şifre, tema' };
  return `<div class="scrim ${UI.drawer ? 'on' : ''}" data-act="drawer"></div>
  <nav class="drawer ${UI.drawer ? 'on' : ''}">
    <div class="row" style="padding:8px;gap:12px;margin-bottom:6px">${avatar(p, 48)}<div class="grow"><div style="font-size:16px;font-weight:500">Bara</div><div class="m sm ell">${esc(sess.username)}</div></div></div>
    ${TABS.map(([k, l, ic]) => `<div class="nav ${UI.tab === k ? 'on' : ''}" data-act="go" data-v="${k}"><span class="ic" style="${UI.tab === k ? '' : 'color:' + acc(TAB_COLORS[k])}">${ico(ic)}</span><div class="grow"><div style="font-weight:500">${l}</div><div class="m sm ell">${esc(sub[k])}</div></div></div>`).join('')}
    <div style="margin-top:auto;padding:0 12px" class="f xs">${VERSION} · Nizip OSB Mobil TM</div>
  </nav>`;
}

function header(title, sub, action = '') {
  return `<div class="row" style="align-items:flex-end"><div class="grow">${sub ? `<div class="m sm">${esc(sub)}</div>` : ''}<div class="h1">${esc(title)}</div></div>${action}</div>`;
}

// ---------- Ana sayfa ----------
// Ana sayfa kartları: sıra ve gizlenenler (her tarayıcıda ayrı, Profil > Ana sayfa)
const HOME_DEF = ['vardiya', 'degerler', 'grafik', 'sema', 'hava'];
const HOME_INFO = { vardiya: ['Şu an vardiyada', 'Vardiyadaki kişi ve kalan süre', 'book', '#5EE0C0'], degerler: ['Değerler', 'Son YG, OG ve yük', 'bolt', '#9DBBFF'],
  grafik: ['Grafik', '24 saat, 7 gün ve 30 günün değerleri', 'chart', '#FF8FA3'], sema: ['Tek hat şeması', 'Aşağı açılan şema', 'bolt', '#FFC83D'], hava: ['Saat ve hava', 'Üst çubuktaki haplar', 'moon', '#A3B3CE'] };
function homeLayout() {
  let o = []; let h = [];
  try { o = JSON.parse(localStorage.getItem('ana_sira') || '[]').filter(k => HOME_DEF.includes(k)); h = JSON.parse(localStorage.getItem('ana_gizli') || '[]'); } catch (_) {}
  return { order: [...o, ...HOME_DEF.filter(k => !o.includes(k))], hidden: h.filter(k => HOME_DEF.includes(k)) };
}
function setHomeLayout(order, hidden) { try { localStorage.setItem('ana_sira', JSON.stringify(order)); localStorage.setItem('ana_gizli', JSON.stringify(hidden)); } catch (_) {} }
function homeView() {
  const now = new Date(), from = Date.now() - 864e5;
  const ok = S.ytbs.filter(e => e.t >= from && e.durum === 'ok');
  const series = [ok.map(e => e.yg).filter(v => v != null), ok.map(e => e.og).filter(v => v != null), ok.map(e => e.mw).filter(v => v != null)];
  const tiles = [['YG bara', 'kV'], ['OG bara', 'kV'], ['Trafo yükü', 'MW']];
  const L = homeLayout();
  const block = {};
  // Vardiya ve değerler art arda ise tek kartta birleşir
  const vis = L.order.filter(k => k !== 'hava' && !L.hidden.includes(k));
  block.vardiya = nowCard(series, true, vis[vis.indexOf('vardiya') + 1] === 'degerler');
  block.degerler = vis[vis.indexOf('degerler') - 1] === 'vardiya' ? '' : nowCard(series, false, true);
  block.grafik = rangeCard();
  block.sema = schemaCard();
  const cards = L.order.filter(k => k !== 'hava' && !L.hidden.includes(k)).map(k => block[k]);
  return `<div class="page">
  ${header('Nizip OSB Mobil TM', `Trafo Merkezi · ${now.getDate()} ${AYLAR[now.getMonth()]} ${GUNLER[now.getDay()]}${WX.v ? ' · ' + wxAd(WX.v) : ''}`)}
  ${cards.join('')}${cards.length ? '' : `<div class="m sm">Ana sayfada gösterilecek kart seçilmedi. Profil > Ana sayfa'dan açabilirsin.</div>`}</div>`;
}
// Tek hat şeması: dokununca aşağı açılır; iki parmakla yakınlaştır, tek parmakla kaydır, çift dokun sıfırla
const SEMA_SVG = `<svg id="sema" viewBox="0 0 400 860" fill="none" stroke-linecap="round" stroke-linejoin="round"> <defs> <marker id="okm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="3" markerHeight="3" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#8FB2FF"/></marker> <marker id="oky" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="3" markerHeight="3" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#2BD49A"/></marker> <g id="toprak" stroke="#FFC83D" stroke-width="2"><path d="M0 -8v16M-5 -5v10M-10 -2v4"/></g> </defs> <!-- 170 kV bara --> <text x="200" y="28" text-anchor="middle" fill="#8FB2FF" font-size="13" font-weight="600">170 kV</text> <line x1="60" y1="44" x2="340" y2="44" stroke="#8FB2FF" stroke-width="4" marker-start="url(#okm)" marker-end="url(#okm)"/> <text x="40" y="49" text-anchor="end" fill="#EAF1FF" font-size="12">Belkıs</text> <text x="360" y="49" fill="#EAF1FF" font-size="12">Kilis</text> <circle cx="200" cy="44" r="5" fill="#8FB2FF"/> <g stroke="#8FB2FF" stroke-width="2.5"> <!-- iniş --> <line x1="200" y1="44" x2="200" y2="110"/> <!-- 9700-B topraklama --> <line x1="200" y1="96" x2="160" y2="96"/> <line x1="160" y1="96" x2="138" y2="84"/> <line x1="130" y1="96" x2="112" y2="96"/> <!-- 9707 ayırıcı --> <line x1="200" y1="110" x2="200" y2="128"/> <line x1="200" y1="150" x2="214" y2="124"/> <line x1="200" y1="150" x2="200" y2="210"/> <!-- 9700-A topraklama --> <line x1="200" y1="196" x2="160" y2="196"/> <line x1="160" y1="196" x2="138" y2="184"/> <line x1="130" y1="196" x2="112" y2="196"/> <!-- 9706 kesici --> <line x1="200" y1="210" x2="200" y2="232"/> <rect x="189" y="232" width="22" height="40" rx="4" fill="#14284A"/> <line x1="200" y1="272" x2="200" y2="330"/> <!-- 9700 topraklama --> <line x1="200" y1="312" x2="160" y2="312"/> <line x1="160" y1="312" x2="138" y2="300"/> <line x1="130" y1="312" x2="112" y2="312"/> <!-- 9705 ayırıcı --> <line x1="200" y1="330" x2="200" y2="346"/> <line x1="200" y1="368" x2="214" y2="342"/> <line x1="200" y1="368" x2="200" y2="392"/> </g> <circle cx="200" cy="96" r="3.5" fill="#8FB2FF"/> <circle cx="200" cy="196" r="3.5" fill="#8FB2FF"/> <circle cx="200" cy="312" r="3.5" fill="#8FB2FF"/> <use href="#toprak" x="108" y="96"/><use href="#toprak" x="108" y="196"/><use href="#toprak" x="108" y="312"/> <text x="150" y="76" text-anchor="end" fill="#A3B3CE" font-size="11">9700-B</text> <text x="224" y="142" fill="#EAF1FF" font-size="12">9707</text> <text x="150" y="176" text-anchor="end" fill="#A3B3CE" font-size="11">9700-A</text> <text x="224" y="256" fill="#EAF1FF" font-size="12">9706</text> <text x="150" y="292" text-anchor="end" fill="#A3B3CE" font-size="11">9700</text> <text x="224" y="360" fill="#EAF1FF" font-size="12">9705</text> <!-- Transformatör A --> <circle cx="200" cy="414" r="22" stroke="#8FB2FF" stroke-width="2.5"/> <circle cx="200" cy="446" r="22" stroke="#2BD49A" stroke-width="2.5"/> <text x="234" y="408" fill="#EAF1FF" font-size="12" font-weight="600">Transformatör A</text> <text x="234" y="424" fill="#A3B3CE" font-size="11">170/36 kV</text> <text x="234" y="439" fill="#A3B3CE" font-size="11">30/50 MVA</text> <text x="234" y="454" fill="#A3B3CE" font-size="11">EKOS</text> <!-- 36 kV taraf --> <g stroke="#2BD49A" stroke-width="2.5"> <line x1="200" y1="468" x2="200" y2="500"/> <rect x="189" y="500" width="22" height="40" rx="4" fill="#0F2A2A"/> <line x1="200" y1="540" x2="200" y2="590"/> <line x1="200" y1="570" x2="160" y2="570"/> <line x1="160" y1="570" x2="138" y2="558"/> <line x1="130" y1="570" x2="112" y2="570"/> <line x1="200" y1="590" x2="200" y2="604"/> <line x1="200" y1="626" x2="214" y2="600"/> <line x1="200" y1="626" x2="200" y2="660"/> </g> <circle cx="200" cy="570" r="3.5" fill="#2BD49A"/> <use href="#toprak" x="108" y="570"/> <text x="224" y="524" fill="#EAF1FF" font-size="12">1H01</text> <text x="224" y="539" fill="#A3B3CE" font-size="11">36 kV TR-A giriş</text> <!-- 36 kV bara --> <line x1="80" y1="660" x2="320" y2="660" stroke="#2BD49A" stroke-width="4"/> <circle cx="200" cy="660" r="5" fill="#2BD49A"/> <text x="236" y="652" fill="#2BD49A" font-size="13" font-weight="600">36 kV</text> <!-- 1H02 Nizip OSB --> <g stroke="#2BD49A" stroke-width="2.5"> <line x1="90" y1="660" x2="90" y2="688"/> <rect x="79" y="688" width="22" height="40" rx="4" fill="#0F2A2A"/> <line x1="90" y1="728" x2="90" y2="790" marker-end="url(#oky)"/> <line x1="90" y1="745" x2="60" y2="745"/> <line x1="60" y1="745" x2="44" y2="733"/> <line x1="38" y1="745" x2="28" y2="745"/> </g> <circle cx="90" cy="745" r="3.5" fill="#2BD49A"/> <use href="#toprak" x="24" y="745"/> <text x="90" y="818" text-anchor="middle" fill="#EAF1FF" font-size="12">1H02</text> <text x="90" y="834" text-anchor="middle" fill="#A3B3CE" font-size="11">36 kV Nizip OSB</text> <!-- 1H03 Yardımcı servis --> <g stroke="#2BD49A" stroke-width="2.5"> <line x1="310" y1="660" x2="310" y2="712"/> <line x1="310" y1="694" x2="276" y2="694"/> <line x1="276" y1="694" x2="260" y2="706"/> <line x1="254" y1="694" x2="244" y2="694"/> <circle cx="310" cy="726" r="14"/> <circle cx="310" cy="748" r="14"/> <line x1="310" y1="762" x2="310" y2="790" marker-end="url(#oky)"/> </g> <circle cx="310" cy="694" r="3.5" fill="#2BD49A"/> <use href="#toprak" x="240" y="694"/> <text x="310" y="818" text-anchor="middle" fill="#EAF1FF" font-size="12">1H03</text> <text x="310" y="834" text-anchor="middle" fill="#A3B3CE" font-size="11">Yardımcı servis</text> <g id="akis" fill="none" stroke-linecap="round"> <path d="M64 44 H336" stroke="#FFFFFF" stroke-width="5" stroke-dasharray="2 22"><animate attributeName="stroke-dashoffset" from="0" to="-24" dur="2.6s" repeatCount="indefinite"/></path> <path d="M200 44 V392" stroke="#FFFFFF" stroke-width="5" stroke-dasharray="2 22"><animate attributeName="stroke-dashoffset" from="0" to="-24" dur="2.6s" repeatCount="indefinite"/></path> <path d="M200 468 V660" stroke="#E6FFF6" stroke-width="5" stroke-dasharray="2 22"><animate attributeName="stroke-dashoffset" from="0" to="-24" dur="2.6s" repeatCount="indefinite"/></path> <path d="M200 660 H90 V790" stroke="#E6FFF6" stroke-width="5" stroke-dasharray="2 22"><animate attributeName="stroke-dashoffset" from="0" to="-24" dur="2.6s" repeatCount="indefinite"/></path> <path d="M200 660 H310 V712" stroke="#E6FFF6" stroke-width="5" stroke-dasharray="2 22"><animate attributeName="stroke-dashoffset" from="0" to="-24" dur="2.6s" repeatCount="indefinite"/></path> <path d="M310 762 V790" stroke="#E6FFF6" stroke-width="5" stroke-dasharray="2 22"><animate attributeName="stroke-dashoffset" from="0" to="-24" dur="2.6s" repeatCount="indefinite"/></path> </g><g id="nabiz" fill="none"> <circle cx="200" cy="414" r="22" stroke="#8FB2FF" stroke-width="3" opacity="0"><animate attributeName="opacity" values="0;0.9;0" dur="4.4s" repeatCount="indefinite"/><animate attributeName="stroke-width" values="2;9;2" dur="4.4s" repeatCount="indefinite"/></circle> <circle cx="200" cy="446" r="22" stroke="#2BD49A" stroke-width="3" opacity="0"><animate attributeName="opacity" values="0;0.9;0" dur="4.4s" repeatCount="indefinite"/><animate attributeName="stroke-width" values="2;9;2" dur="4.4s" repeatCount="indefinite"/></circle> <circle cx="310" cy="726" r="14" stroke="#2BD49A" stroke-width="3" opacity="0"><animate attributeName="opacity" values="0;0.9;0" dur="4.4s" repeatCount="indefinite"/><animate attributeName="stroke-width" values="2;9;2" dur="4.4s" repeatCount="indefinite"/></circle> <circle cx="310" cy="748" r="14" stroke="#2BD49A" stroke-width="3" opacity="0"><animate attributeName="opacity" values="0;0.9;0" dur="4.4s" repeatCount="indefinite"/><animate attributeName="stroke-width" values="2;9;2" dur="4.4s" repeatCount="indefinite"/></circle> </g> </svg>`;
function schemaCard() {
  return `<div class="g sema ${UI.semaOpen ? 'acik' : ''}" id="semaKart"><div class="row click" style="padding:12px;gap:10px" data-act="sema"><span class="nc-ic" style="color:${acc('#FFC83D')};background:color-mix(in srgb,${acc('#FFC83D')} 14%,transparent)">${ico('bolt')}</span><div class="grow"><div style="font-weight:500">Tek hat şeması</div><div class="m sm" id="semaAlt">${UI.semaOpen ? 'Kapatmak için dokun' : 'Belkıs → Mobil TM → Nizip OSB'}</div></div><span class="m semaok">${ico('down')}</span></div>
  <div class="govde"><div class="ic"><div class="alan" id="semaAlan">${SEMA_SVG}</div></div></div></div>`;
}
const SZ = { s: 1, x: 0, y: 0, min: 1 };
function semaFit() {
  const a = $('#semaAlan'), g = $('#sema'); if (!a || !g) return;
  const w = a.clientWidth, h = a.clientHeight; if (!w) return;
  g.style.width = w + 'px'; SZ.min = Math.min(1, h / (w * 860 / 400)); SZ.s = SZ.min; SZ.x = 0; SZ.y = 0; semaClamp(); semaApply();
}
function semaClamp() {
  const a = $('#semaAlan'); if (!a) return;
  const w = a.clientWidth, h = a.clientHeight, sw = w * SZ.s, sh = w * 860 / 400 * SZ.s;
  SZ.x = sw <= w ? (w - sw) / 2 : Math.min(0, Math.max(w - sw, SZ.x));
  SZ.y = sh <= h ? (h - sh) / 2 : Math.min(0, Math.max(h - sh, SZ.y));
}
function semaApply() { const g = $('#sema'); if (g) g.style.transform = `translate(${SZ.x}px,${SZ.y}px) scale(${SZ.s})`; }
function semaZoom(n, cx, cy) { n = Math.max(SZ.min, Math.min(SZ.min * 5, n)); SZ.x = cx - (cx - SZ.x) * n / SZ.s; SZ.y = cy - (cy - SZ.y) * n / SZ.s; SZ.s = n; semaClamp(); semaApply(); }
function semaBind() {
  const a = $('#semaAlan'), g = $('#sema'); if (!a || !g) return;
  const w = a.clientWidth; if (!w) return;
  g.style.width = w + 'px';
  if (!SZ.ready) { SZ.ready = true; semaFit(); } else { semaClamp(); semaApply(); }
  const pts = new Map(); let pinch = null, lastTap = 0;
  const rel = e => { const r = a.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  a.addEventListener('pointerdown', e => {
    pts.set(e.pointerId, [e.clientX, e.clientY]); pinch = null;
    if (pts.size === 1) { const t = Date.now(); if (t - lastTap < 300) { const [x, y] = rel(e); semaZoom(SZ.s > SZ.min * 1.5 ? SZ.min : SZ.min * 2.5, x, y); } lastTap = t; }
    if (pts.size === 2 || SZ.s > SZ.min * 1.01) a.setPointerCapture(e.pointerId);
  });
  a.addEventListener('pointermove', e => {
    if (!pts.has(e.pointerId)) return;
    const o = pts.get(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 1 && SZ.s > SZ.min * 1.01) { SZ.x += e.clientX - o[0]; SZ.y += e.clientY - o[1]; semaClamp(); semaApply(); }
    if (pts.size === 2) {
      const [p, q] = [...pts.values()], r = a.getBoundingClientRect();
      const d = Math.hypot(p[0] - q[0], p[1] - q[1]), mx = (p[0] + q[0]) / 2 - r.left, my = (p[1] + q[1]) / 2 - r.top;
      if (pinch) { semaZoom(SZ.s * d / pinch.d, mx, my); SZ.x += mx - pinch.mx; SZ.y += my - pinch.my; semaClamp(); semaApply(); }
      pinch = { d, mx, my };
    }
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(n => a.addEventListener(n, e => { pts.delete(e.pointerId); pinch = null; }));
  a.addEventListener('wheel', e => { if (!e.ctrlKey && SZ.s <= SZ.min * 1.01 && e.deltaY > 0) return; e.preventDefault(); const [x, y] = rel(e); semaZoom(SZ.s * (e.deltaY < 0 ? 1.15 : 1 / 1.15), x, y); }, { passive: false });
}
// Ana sayfa üst kartı: vardiyadaki kişi (kalan süre, ilerleme, sonraki) ve altında üç değer
const shortName = n => { const p = n.trim().split(/\s+/); return p.length < 2 ? n.trim() : p.slice(0, -1).join(' ') + ' ' + p[p.length - 1][0].toLocaleUpperCase('tr') + '.'; };
function leftText(ms) { const m = Math.max(0, Math.floor(ms / 6e4)); return m >= 60 ? `${Math.floor(m / 60)} sa${m % 60 ? ' ' + (m % 60) + ' dk' : ''} kaldı` : `${m} dk kaldı`; }
function nowCard(series, showShift, showValues) {
  let top = '';
  if (showShift) {
    const now = Date.now(), d = onDuty(now), main = d.find(x => !x.backup), backups = d.filter(x => x.backup);
    const t0 = new Date(now), t1 = new Date(now + 864e5);
    const next = dutiesAround(t0).concat(dutiesAround(t1)).filter(x => !x.backup && x.start > now && !(main && x.name === main.name && x.start === main.end)).sort((a, b) => a.start - b.start)[0];
    const av = main ? avatar(personByName(main.name), 36, main.name) : `<span class="avatar" style="width:36px;height:36px">${ico('user')}</span>`;
    const name = main ? esc(main.name) : (S.shifts.length ? 'Şu an kimse görünmüyor' : 'Çizelge girilmemiş');
    const sub = main ? `${range(main)} · ${leftText(main.end - now)}` : 'Şu an vardiyada';
    const pr = main ? Math.min(100, Math.max(0, (now - main.start) / (main.end - main.start) * 100)) : 0;
    top = `<div style="padding:12px;display:flex;flex-direction:column;gap:10px">
      <div class="row" style="gap:10px">${av}<div class="grow" style="min-width:0"><div class="row" style="gap:6px">${main ? '<span class="nc-dot"></span>' : ''}<span class="ell" style="font-weight:500;font-size:15px">${name}</span></div><div class="m sm ell">${sub}</div></div>
      ${next ? `<div style="text-align:right;flex:none"><div class="f xs">Sonraki</div><div class="m sm">${esc(shortName(next.name))} ${p2(new Date(next.start).getHours())}:${p2(new Date(next.start).getMinutes())}</div></div>` : ''}</div>
      ${main ? `<div class="nc-prog"><i style="width:${pr}%;background:linear-gradient(90deg,${acc('#5EE0C0')},${acc('#7FB0FF')})"></i></div>` : ''}
      ${backups.length ? `<div class="m sm ell">Yedek: ${backups.map(b => esc(b.name) + ' (' + range(b) + ')').join(', ')}</div>` : ''}</div>`;
  }
  const tiles = [['YG bara', 'kV'], ['OG bara', 'kV'], ['Trafo yükü', 'MW']];
  const vals = showValues ? `<div class="nc-vals" ${showShift ? 'style="border-top:1px solid var(--line)"' : ''}>${tiles.map(([n, u], i) => `<div><div class="m xs ell">${n}</div><div class="row" style="gap:3px;align-items:baseline"><span style="font-size:19px;font-weight:500">${fmtNum(series[i][series[i].length - 1])}</span><span class="m xs">${u}</span></div></div>`).join('')}</div>` : '';
  return `<div class="g" style="padding:0">${top}${vals}</div>`;
}
function dutyCard() {
  const d = onDuty();
  if (d.length) return `<div class="g col" style="padding:14px"><div class="m sm">Şu an vardiyada</div>${d.map(x => `<div class="row">${avatar(personByName(x.name), 42, x.name)}<div class="grow"><div style="font-weight:500;font-size:16px" class="ell">${esc(x.name)}</div><div class="m sm">${range(x)}</div></div>${x.backup ? `<span class="tag" style="color:var(--warn);background:color-mix(in srgb,var(--warn) 15%,transparent)">Yedek</span>` : ''}</div>`).join('')}</div>`;
  return `<div class="g row" style="padding:14px"><span class="avatar" style="width:42px;height:42px">${ico('user')}</span><div><div class="m sm">Şu an vardiyada</div><div style="font-weight:500;font-size:16px">${S.shifts.length ? 'Şu an kimse görünmüyor' : 'Çizelge girilmemiş'}</div></div></div>`;
}
// ---------- Ana sayfa grafiği: 24 saat / 7 gün / 30 gün ----------
const SPANS = [{ l: '24 saat', t: 'Son 24 saat', d: 1, b: 15 }, { l: '7 gün', t: 'Son 7 gün', d: 7, b: 120 }, { l: '30 gün', t: 'Son 30 gün', d: 30, b: 1440 }];
const SERIES = [{ c: 'YG', u: 'kV', dg: 1, col: '#7FB0FF', k: 'yg' }, { c: 'OG', u: 'kV', dg: 2, col: '#C49BFF', k: 'og' }, { c: 'Yük', u: 'MW', dg: 1, col: '#5EE0C0', k: 'mw' }];
const TR_AY = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'], TR_GUN = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
const nf = (v, d) => v.toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d });
const p2 = n => String(n).padStart(2, '0');
const stampT = t => { const d = new Date(t); return `${d.getDate()} ${TR_AY[d.getMonth()]} ${p2(d.getHours())}:${p2(d.getMinutes())}`; };
const dayKey = t => { const d = new Date(t); return d.getFullYear() * 10000 + d.getMonth() * 100 + d.getDate(); };
let RC = null; // grafiğin noktaları (dokununca değer göstermek için)

function rangeStats(sp, se, now) {
  const from = sp.d === 1 ? now - 864e5 : (() => { const d = new Date(now); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - (sp.d - 1)); return d.getTime(); })();
  const len = now - from;
  const ok = S.ytbs.filter(e => e.durum === 'ok' && e[se.k] != null).map(e => [e.t, +e[se.k]]);
  const cur = ok.filter(([t]) => t >= from && t <= now);
  if (!cur.length) return null;
  const prev = ok.filter(([t]) => t >= from - len && t < from);
  const prevOk = prev.length >= (len / 9e5) / 2; // önceki dönem yarı yarıya dolu değilse karşılaştırma yok
  const groups = new Map();
  for (const [t, v] of cur) { const k = sp.d === 30 ? dayKey(t) : Math.floor((t - from) / (sp.b * 6e4)); if (!groups.has(k)) groups.set(k, { t: sp.d === 30 ? new Date(t).setHours(0, 0, 0, 0) : from + k * sp.b * 6e4, v: [] }); groups.get(k).v.push(v); }
  const pts = [...groups.values()].sort((a, b) => a.t - b.t).map(g => ({ t: g.t, avg: g.v.reduce((a, b) => a + b, 0) / g.v.length, lo: Math.min(...g.v), hi: Math.max(...g.v) }));
  const vals = cur.map(x => x[1]), avg = vals.reduce((a, b) => a + b, 0) / vals.length;
  const sd = Math.sqrt(vals.reduce((a, b) => a + (b - avg) ** 2, 0) / vals.length);
  let mx = cur[0], mn = cur[0]; for (const x of cur) { if (x[1] > mx[1]) mx = x; if (x[1] < mn[1]) mn = x; }
  const load = se.k === 'mw', sum = a => a.reduce((s, x) => s + x[1], 0);
  return { from, pts, last: cur[cur.length - 1], avg, sd, mx, mn, prevAvg: prevOk ? sum(prev) / prev.length : null,
    energy: load ? sum(cur) * .25 : null, prevEnergy: load && prevOk ? sum(prev) * .25 : null };
}

function rangeCard() {
  const sp = SPANS[UI.span], se = SERIES[UI.chart], col = acc(se.col), now = Date.now();
  const st = rangeStats(sp, se, now);
  const seg = `<div class="rc-seg">${['24 sa', '7 gün', '30 gün'].map((x, i) => `<div class="${UI.span === i ? 'on' : ''}" data-act="span" data-v="${i}">${x}</div>`).join('')}</div>`;
  const tabs = `<div class="rc-tabs">${SERIES.map((x, i) => `<div class="${UI.chart === i ? 'on' : ''}" style="--c:${acc(x.col)}" data-act="chart" data-v="${i}">${x.c}</div>`).join('')}<span class="grow"></span><span class="f xs">${se.u}</span></div>`;
  const head = `<div class="row"><div class="grow" style="font-weight:500">Grafik</div>${seg}</div>${tabs}`;
  if (!st) { RC = null; return `<div class="g rc" style="padding:12px">${head}<div class="m sm" style="height:110px;display:flex;align-items:center;justify-content:center">Bu aralıkta veri yok</div></div>`; }
  const tt = t => sp.d === 1 ? `${p2(new Date(t).getHours())}:${p2(new Date(t).getMinutes())}` : stampT(t);
  const vs = sp.d === 1 ? 'önceki 24 saate göre' : `önceki ${sp.d} güne göre`;
  const chg = (a, b) => { if (b == null || !b) return ''; const p = (a - b) / Math.abs(b) * 100; return `<div class="rc-n" title="${vs}" style="color:var(--${p >= 0 ? 'ok' : 'bad'})">${p >= 0 ? '▲' : '▼'} %${nf(Math.abs(p), 0)}</div>`; };
  const kpi = (l, v, u, extra) => `<div><div class="rc-n f">${l}</div><div class="rc-v">${v}<small> ${u}</small></div>${extra}</div>`;
  let k1;
  if (st.energy != null) { const g = st.energy >= 1000; k1 = kpi('Enerji', nf(g ? st.energy / 1000 : st.energy, g ? 2 : 0), g ? 'GWh' : 'MWh', chg(st.energy, st.prevEnergy)); }
  else k1 = kpi('Son', nf(st.last[1], se.dg), se.u, `<div class="rc-n f">${tt(st.last[0])}</div>`);
  const pct = st.avg ? Math.abs(st.sd / st.avg * 100) : 0;
  const kpis = `<div class="rc-kg">${k1}${kpi('Ortalama', nf(st.avg, se.dg), se.u, chg(st.avg, st.prevAvg))}${kpi('En yüksek', nf(st.mx[1], se.dg), se.u, `<div class="rc-n f">${tt(st.mx[0])}</div>`)}${kpi('En düşük', nf(st.mn[1], se.dg), se.u, `<div class="rc-n f">${tt(st.mn[0])}</div>`)}</div>
    <div class="row xs" style="gap:8px"><span class="f">Dalgalanma</span><div class="nc-prog grow" style="height:3px"><i style="width:${Math.max(2, Math.min(100, pct))}%;background:${col}"></i></div><span class="m">±${nf(st.sd, se.dg + (se.k === 'mw' ? 0 : 1))} ${se.u} · %${nf(pct, 1)}</span></div>`;
  const band = sp.d > 1;
  RC = { pts: st.pts, band, dg: se.dg, u: se.u, daily: sp.d === 30, col, fr: st.pts.map(p => Math.max(0, Math.min(1, (p.t + sp.b * 3e4 - st.from) / (now - st.from)))) };
  let ax;
  if (sp.d === 1) ax = [0, 6, 12, 18, 24].map(h => { const d = new Date(st.from + h * 36e5); return `${p2(d.getHours())}:${p2(d.getMinutes())}`; });
  else if (sp.d === 7) ax = [0, 1, 2, 3, 4, 5, 6].map(i => TR_GUN[new Date(st.from + i * 864e5 + 432e5).getDay()]);
  else ax = [0, 1, 2, 3, 4, 5].map(i => { const d = new Date(st.from + i * 6 * 864e5); return `${d.getDate()} ${TR_AY[d.getMonth()]}`; });
  const legend = band ? `<div class="row m xs" style="gap:14px"><span><i class="rc-lg" style="background:${col}"></i>${sp.d === 7 ? '2 saatlik' : 'Günlük'} ortalama</span><span><i class="rc-lg" style="background:${col};opacity:.3"></i>En düşük – en yüksek</span></div>` : '';
  const bars = '';
  return `<div class="g rc" style="padding:12px">${head}${kpis}
    <div class="rc-cw">${rangeSvg(-1)}<div class="rc-tip"></div></div>
    <div class="row f xs" style="justify-content:space-between">${ax.map(a => `<span>${a}</span>`).join('')}</div>${legend}${bars}</div>`;
}

function rangeSvg(hov) {
  const { pts, band, dg, col } = RC, W = 320, H = 140, top = 6, h = H - 10;
  const lo0 = Math.min(...pts.map(p => band ? p.lo : p.avg)), hi0 = Math.max(...pts.map(p => band ? p.hi : p.avg));
  const pad = (hi0 - lo0) * .08 || 1, a = lo0 - pad, b = hi0 + pad;
  const X = i => W * RC.fr[i], Y = v => top + h * (1 - (v - a) / (b - a));
  let g = '';
  for (let k = 0; k <= 3; k++) { const y = top + h * k / 3; g += `<line x1="0" x2="${W}" y1="${y}" y2="${y}" stroke="var(--line)" ${k < 3 ? 'stroke-dasharray="4 6"' : ''} vector-effect="non-scaling-stroke"/>`; }
  let band_ = '', line = '', fill = '';
  if (pts.length >= 2) {
    if (band) band_ = `<path d="M${pts.map((p, i) => `${X(i)},${Y(p.hi)}`).join(' L')} L${pts.map((p, i) => `${X(i)},${Y(p.lo)}`).reverse().join(' L')}Z" fill="${col}" fill-opacity=".2"/>`;
    let d = `M${X(0)},${Y(pts[0].avg)}`;
    for (let i = 1; i < pts.length; i++) { const mx = (X(i - 1) + X(i)) / 2; d += ` C${mx},${Y(pts[i - 1].avg)} ${mx},${Y(pts[i].avg)} ${X(i)},${Y(pts[i].avg)}`; }
    if (!band) fill = `<path d="${d} L${X(pts.length - 1)},${H} L0,${H}Z" fill="url(#rcg)"/>`;
    line = `<path d="${d}" fill="none" stroke="${col}" stroke-width="2.2" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`;
  }
  const avg = pts.reduce((s, p) => s + p.avg, 0) / pts.length;
  const i = hov >= 0 ? hov : pts.length - 1;
  const cur = hov >= 0 ? `<line x1="${X(i)}" x2="${X(i)}" y1="0" y2="${H}" stroke="var(--muted)" stroke-opacity=".5" vector-effect="non-scaling-stroke"/>` : '';
  const labels = [0, 1, 2, 3].map(k => { const y = (top + h * k / 3) / H * 100; return `<span class="f" style="position:absolute;left:2px;font-size:10px;top:calc(${y}% ${k === 0 ? '+ 1px' : '- 14px'})">${nf(b - (b - a) * k / 3, dg)}</span>`; }).join('');
  const dot = `<span class="rc-dot" style="left:${X(i) / W * 100}%;top:${Y(pts[i].avg) / H * 100}%;background:${col}"></span>`;
  return `<div class="rc-svg" style="position:relative;height:140px"><svg viewBox="0 0 ${W} ${H}" width="100%" height="140" preserveAspectRatio="none" style="display:block"><defs><linearGradient id="rcg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".32"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs>
    ${g}${a < 0 && b > 0 ? `<line x1="0" x2="${W}" y1="${Y(0)}" y2="${Y(0)}" stroke="var(--muted)" stroke-opacity=".45" vector-effect="non-scaling-stroke"/>` : ''}${band_}${fill}${line}<line x1="0" x2="${W}" y1="${Y(avg)}" y2="${Y(avg)}" stroke="var(--faint)" stroke-opacity=".6" stroke-dasharray="3 6" vector-effect="non-scaling-stroke"/>${cur}</svg>${labels}${dot}</div>`;
}

// Grafiğe dokunup kaydırınca o noktanın değeri
function rangeHover(ev, end) {
  const box = ev.target.closest && ev.target.closest('.rc-cw');
  if (!RC || !box) return;
  const cw = box, tip = cw.querySelector('.rc-tip');
  if (end) { cw.querySelector('.rc-svg').outerHTML = rangeSvg(-1); tip.style.opacity = 0; return; }
  const r = cw.getBoundingClientRect(), n = RC.pts.length;
  const f = Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width)); let i = 0; RC.fr.forEach((q, k) => { if (Math.abs(q - f) < Math.abs(RC.fr[i] - f)) i = k; });
  cw.querySelector('.rc-svg').outerHTML = rangeSvg(i);
  const p = RC.pts[i], d = new Date(p.t);
  const time = RC.daily ? `${d.getDate()} ${TR_AY[d.getMonth()]} ${['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'][d.getDay()]}` : stampT(p.t);
  tip.innerHTML = `<span class="m">${time}</span>&nbsp; ${nf(p.avg, RC.dg)} ${RC.u}` + (RC.band ? `<div class="m xs">${nf(p.lo, RC.dg)} – ${nf(p.hi, RC.dg)}</div>` : '');
  tip.style.opacity = 1;
  const x = r.width * RC.fr[i], w = tip.offsetWidth;
  tip.style.left = Math.max(0, Math.min(r.width - w, x - w / 2)) + 'px';
}
document.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' || e.buttons) rangeHover(e); });
document.addEventListener('pointerdown', e => rangeHover(e));
document.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') rangeHover(e, true); });
document.addEventListener('pointerout', e => { if (e.target.closest && e.target.closest('.rc-cw') && !(e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest('.rc-cw'))) rangeHover(e, true); });

// ---------- Vardiya ----------
function shiftView() {
  const now = Date.now(), today = new Date(dayStart());
  const cur = onDuty(now), main = cur.filter(d => !d.backup), backup = cur.filter(d => d.backup);
  const later = dutiesAround(new Date(now + 864e5)).concat(dutiesAround(today)).filter(d => !d.backup && d.start >= now).sort((a, b) => a.start - b.start);
  const next = later.find(d => !main.some(m => m.name === d.name && m.end === d.start));
  let nowCard;
  if (main.length) {
    const d = main[0], p = Math.min(100, Math.max(0, (now - d.start) / (d.end - d.start) * 100)), left = Math.max(0, d.end - now);
    nowCard = `<div class="g col" style="padding:16px"><div class="row">${avatar(personByName(d.name), 52, d.name)}<div class="grow"><div class="m sm">Şu an vardiyada</div><div style="font-size:18px;font-weight:600" class="ell">${main.map(x => esc(x.name)).join(' / ')}</div><div class="m sm">${range(d)}</div></div></div>
    <div class="prog"><i style="width:${p}%"></i></div><div class="row m sm"><span class="grow">Kalan ${Math.floor(left / 36e5)} sa ${Math.floor(left % 36e5 / 60000)} dk</span>${next ? `<span>Sıradaki: ${esc(next.name)} ${hm(next.start)}</span>` : ''}</div>
    ${backup.length ? `<div class="row sm"><span class="tag" style="color:var(--warn);background:color-mix(in srgb,var(--warn) 15%,transparent)">Yedek</span><span>${backup.map(b => esc(b.name)).join(', ')}</span></div>` : ''}</div>`;
  } else nowCard = `<div class="g" style="padding:16px"><div class="m sm">Şu an vardiyada</div><div style="font-size:17px;font-weight:500">${S.shifts.length ? 'Kimse görünmüyor' : 'Çizelge girilmemiş'}</div></div>`;
  const days = [...Array(7)].map((_, i) => new Date(today.getFullYear(), today.getMonth(), today.getDate() + i));
  const sel = days[UI.shiftDay] || days[0];
  const plan = dayPlan(sel);
  const strip = `<div class="row" style="gap:6px;overflow-x:auto;padding-bottom:2px">${days.map((d, i) => `<div class="chip ${UI.shiftDay === i ? 'on' : ''}" style="text-align:center;min-width:54px;border-radius:16px;padding:8px 6px" data-act="sday" data-v="${i}"><div class="xs ${UI.shiftDay === i ? '' : 'm'}">${i === 0 ? 'Bugün' : GUN_KISA[d.getDay()]}</div><div style="font-size:17px;font-weight:600">${d.getDate()}</div></div>`).join('')}</div>`;
  const planCard = `<div class="g list">${plan.length ? plan.map(d => `<div class="it">${avatar(personByName(d.name), 36, d.name)}<div class="grow"><div class="ell" style="font-weight:500">${esc(d.name)}</div><div class="m sm">${range(d)}</div></div>${d.backup ? `<span class="tag" style="color:var(--warn);background:color-mix(in srgb,var(--warn) 15%,transparent)">Yedek</span>` : ''}</div>`).join('') : `<div class="it m">Bu gün için kayıt yok</div>`}</div>`;
  const ym = UI.shiftMonth || ymStr(today);
  const m = UI.editMonth && UI.editMonth.ay === ym ? UI.editMonth : S.shifts.find(x => x.ay === ym);
  const [Y, M] = ym.split('-').map(Number);
  const menu = `<button class="iconbtn" data-act="smenu" aria-label="Menü">${ico('dots', 2.4)}</button>`;
  return `<div class="page">${header('Vardiya', `${today.getDate()} ${AYLAR[today.getMonth()]} ${GUNLER[today.getDay()]}`, menu)}
  ${UI.menuFile === 'shift' ? `<div style="position:relative"><div class="menu" style="top:-8px"><div data-act="sedit">Düzenle / elle oluştur</div><div data-act="sdel" style="color:var(--bad)">Sil</div><div data-act="spdf">PDF'ten yükle</div></div></div>` : ''}
  ${nowCard}${strip}${planCard}
  <div class="g" style="padding:12px 14px"><div class="row click" data-act="mtoggle"><span class="grow" style="font-weight:500">Aylık çizelge</span><span class="m">${ico(UI.monthOpen ? 'up' : 'down')}</span></div>
  ${UI.monthOpen ? `<div class="row" style="margin:10px 0"><button class="iconbtn" data-act="mprev">${ico('left')}</button><span class="grow" style="text-align:center;font-weight:500">${AYLAR[M - 1]} ${Y}</span><button class="iconbtn" data-act="mnext">${ico('right')}</button></div>
  ${m ? monthTable(m, Y, M, today) : `<div class="empty">Bu ay için çizelge yok.</div>`}
  ` : ''}</div>
  ${codeStrip()}
  </div>`;
}
/** Kodların açıklaması: tek satır, parmakla yatay kaydırılır, kaydırma çubuğu yok. */
function codeStrip() {
  const codes = ['1', '2', '3', '4', '1/2', '3/2', '2/3', '1/3', '3/1', '2/1', 'H', 'Sİ', 'R'];
  return `<div class="g" style="padding:12px 14px"><div class="cap">Kodlar</div><div class="strip">${codes.map(k => `<span class="chip sm m">${esc(k)} ${esc(LABELS[k] || '')}</span>`).join('')}</div></div>`;
}
function monthTable(m, Y, M, today) {
  const n = new Date(Y, M, 0).getDate(), ti = (today.getFullYear() === Y && today.getMonth() + 1 === M) ? today.getDate() - 1 : -1;
  let h = `<div class="mt"><table><tr><th class="n">Ad</th>${[...Array(n)].map((_, i) => `<th class="${i === ti ? 'today' : ''}">${i + 1}</th>`).join('')}</tr>`;
  m.rows.forEach((r, ri) => { h += `<tr><td class="n">${esc(r.ad)}</td>${[...Array(n)].map((_, i) => `<td class="${i === ti ? 'today' : ''} ${UI.editMonth ? 'click' : ''}" ${UI.editMonth ? `data-act="cell" data-r="${ri}" data-d="${i}"` : ''}>${esc(norm(r.kodlar[i] || ''))}</td>`).join('')}</tr>`; });
  return h + '</table></div>' + (UI.editMonth ? `<div class="row" style="margin-top:10px"><button class="btn" data-act="cancelMonth">Vazgeç</button><button class="btn" data-act="addrow">Kişi ekle</button><button class="btn pri" data-act="saveMonth">Kaydet</button></div>` : '');
}

// ---------- Dosyalar ----------
function filesView() {
  if (!UI.section) {
    return `<div class="page">${header('Dosyalar', 'PDF ve Excel')}
    ${SECTIONS.map(([k, l, d]) => { const c = S.files.filter(f => (f.bolum || 'diger') === k).length; return `<div class="g row click" style="padding:14px" data-act="section" data-v="${k}"><span class="iconbtn" style="color:var(--brandSoft)">${ico('folder')}</span><div class="grow"><div style="font-weight:500">${l}</div><div class="m sm">${d}</div></div><span class="m sm">${c} dosya</span>${ico('right')}</div>`; }).join('')}</div>`;
  }
  const sec = SECTIONS.find(s => s[0] === UI.section);
  const q = UI.search.toLocaleLowerCase('tr');
  const list = S.files.filter(f => (f.bolum || 'diger') === UI.section && (!q || String(f.ad).toLocaleLowerCase('tr').includes(q)));
  const groups = {};
  list.forEach(f => { const d = new Date(f.zaman); const k = AYLAR[d.getMonth()] + ' ' + d.getFullYear(); (groups[k] = groups[k] || []).push(f); });
  return `<div class="top"><button class="iconbtn" data-act="secback" aria-label="Geri">${ico('back', 2)}</button><span class="h1" style="margin:0">${sec[1]}</span></div>
  <div class="page"><div style="position:relative"><input class="inp" id="search" placeholder="Ara" value="${esc(UI.search)}" style="padding-right:54px">
  <button class="iconbtn" data-act="upload" style="position:absolute;right:6px;top:6px;width:36px;height:36px;border-radius:12px;background:var(--brand);color:var(--onBrand);border:0" aria-label="Yükle">${ico('upload', 2)}</button></div>
  ${list.length ? Object.entries(groups).map(([k, fs]) => `<div class="cap" style="padding:4px 4px 0">${k}</div><div class="g list">${fs.map(f => fileRow(f)).join('')}</div>`).join('') : `<div class="empty">${q ? 'Sonuç yok.' : 'Bu bölümde henüz dosya yok.'}</div>`}
  </div>`;
}
function fileRow(f) {
  const d = new Date(f.zaman), ds = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  const ext = String(f.ad).split('.').pop().toUpperCase().slice(0, 4);
  return `<div class="it" style="position:relative"><span class="iconbtn click" style="font-size:11px;font-weight:600;color:var(--brandSoft)" data-act="fopen" data-v="${f.id}">${esc(ext)}</span>
  <div class="grow click" data-act="fopen" data-v="${f.id}"><div class="ell" style="font-weight:500">${esc(f.ad)}</div><div class="m sm ell">${ds} · ${esc(f.ekleyen || '')}</div></div>
  <button class="iconbtn" style="border:0;background:transparent" data-act="fmenu" data-v="${f.id}">${ico('dots', 2.4)}</button>
  ${UI.menuFile === f.id ? `<div class="menu"><div data-act="fopen" data-v="${f.id}">Aç</div><div data-act="fshare" data-v="${f.id}">Paylaş</div><div data-act="fdel" data-v="${f.id}" style="color:var(--bad)">Sil</div></div>` : ''}</div>`;
}

// ---------- Ekip ----------
function teamView() {
  const online = new Set([...S.online, sess.uid]);
  const keys = new Set(onDuty().map(d => personKey(d.name)));
  const duty = p => keys.has(personKey(p.kadi)) || (p.ad && keys.has(personKey(p.ad)));
  const name = displayName;
  const on = S.people.filter(p => online.has(p.uid)).sort((a, b) => name(a).localeCompare(name(b), 'tr'));
  const off = S.people.filter(p => !online.has(p.uid)).sort((a, b) => (b.son_gorulme || 0) - (a.son_gorulme || 0));
  const roleTag = p => isFounder(p.kadi) ? FOUNDER_TAG : p.rol === 'yonetici' ? `<span class="tag" style="color:var(--warn);background:color-mix(in srgb,var(--warn) 15%,transparent)">Yönetici</span>` : `<span class="tag" style="color:var(--brandText);background:color-mix(in srgb,var(--brand) 15%,transparent)">Üye</span>`;
  const row = (p, isOn) => `<div class="it"><span style="position:relative">${avatar(p, 44)}${isOn ? `<i style="position:absolute;right:0;bottom:0;width:12px;height:12px;border-radius:50%;background:var(--ok);border:2px solid var(--raised)"></i>` : ''}</span>
  <div class="grow"><div class="ell" style="font-weight:500">${esc(name(p))}${p.uid === sess.uid ? ' <span class="m sm">(sen)</span>' : ''}</div><div class="sm ${isOn ? '' : 'm'}" style="${isOn ? 'color:var(--ok)' : ''}">${isOn ? 'Şu an aktif' + (duty(p) ? ' · vardiyada' : '') : lastSeen(p.son_gorulme)}</div></div>${roleTag(p)}</div>`;
  return `<div class="page">${header('Ekip', on.length + ' kişi çevrimiçi')}
  <div class="cap" style="padding:4px 4px 0">Çevrimiçi</div><div class="g list">${on.map(p => row(p, true)).join('') || '<div class="it m">Kimse yok</div>'}</div>
  ${off.length ? `<div class="cap" style="padding:4px 4px 0">Diğerleri</div><div class="g list">${off.map(p => row(p, false)).join('')}</div>` : ''}</div>`;
}

// ---------- YTBS (düzen B) ----------
function slots(entries, ds, now) {
  const by = {}; entries.forEach(e => by[e.t] = e);
  const out = [];
  for (let t = ds + SLOT; t <= Math.min(now, ds + 864e5); t += SLOT) { const e = by[t]; if (e || t <= now - 6e5) out.push({ t, e }); }
  return out.reverse();
}
function botLook(st, now) {
  const alive = st && st.son_sinyal && now - Date.parse(st.son_sinyal) < 60000;
  if (!st) return { title: 'Bağlanıyor', color: 'var(--muted)', start: false, alive };
  if (!alive) return { title: 'Bot kapalı', color: 'var(--bad)', start: true, alive };
  if (st.istenen === 'dur') return { title: 'Kapatılıyor', color: 'var(--warn)', start: true, alive };
  return { title: 'Çalışıyor', color: 'var(--ok)', start: false, alive };
}
function ytbsView() {
  const now = Date.now(), ds = dayStart(), st = S.durum, look = botLook(st, now);
  const rows = slots(S.ytbs, ds, now), by = {}; S.ytbs.forEach(e => by[e.t] = e);
  const ok = rows.filter(r => r.e?.durum === 'ok').length;
  let cells = '';
  for (let i = 1; i <= 96; i++) {
    const t = ds + i * SLOT, e = by[t];
    const c = e?.durum === 'ok' ? 'var(--ok)' : e?.durum === 'atlandi' ? 'var(--warn)' : e ? 'var(--bad)' : t <= now - 6e5 ? 'var(--bad)' : 'color-mix(in srgb,var(--faint) 22%,transparent)';
    cells += `<span style="background:${c}" title="${hm(t)}"></span>`;
  }
  const last = rows.find(r => r.e)?.e, m = S.manual[0], mToday = m && sameDay(m.t, now);
  const pending = st && st.komut && st.komut_zaman && now - Date.parse(st.komut_zaman) < 6e5 ? st.komut : null;
  const launcherOn = st && st.baslatici_sinyal && now - Date.parse(st.baslatici_sinyal) < 12e4;
  const info = [st?.son_sinyal ? 'Son sinyal ' + clock(Date.parse(st.son_sinyal)) : null, st?.mesaj || null].filter(Boolean).join(' · ');
  const tagOf = e => !e ? tag('Yok', 'bad') : e.durum === 'ok' ? tag('Girildi', 'ok') : e.durum === 'atlandi' ? tag('Atlandı', 'warn') : tag('Hata', 'bad');
  let listHtml;
  if (!rows.length) listHtml = `<div class="empty">Bugün henüz giriş zamanı gelmedi.</div>`;
  else listHtml = hourGroups(rows, tagOf);
  return `<div class="page">
  ${header('YTBS', 'Otomatik değer girişi', `<span class="row" style="gap:6px;padding:6px 10px;border-radius:99px;background:color-mix(in srgb,${look.color} 14%,transparent);color:${look.color};font-size:13px;font-weight:500;margin-bottom:4px"><i class="dot" style="width:8px;height:8px;background:${look.color}"></i>${look.title}</span>`)}
  <div class="g col" style="padding:14px"><div class="row" style="align-items:baseline"><span class="grow" style="font-weight:500">Bugün</span><span class="t" style="font-size:22px;font-weight:600">${ok}</span><span class="m sm">&nbsp;/ ${rows.length} giriş</span></div>
  <div class="grid96">${cells}</div>
  <div class="row m xs"><span class="grow">00:15</span><span><span style="color:var(--ok)">■</span> girildi</span><span><span style="color:var(--bad)">■</span> yok/hata</span><span>24:00</span></div></div>
  <div class="row" style="gap:10px;align-items:stretch">
    <div class="g grow" style="padding:12px"><div class="cap">Son giriş</div><div class="t" style="font-size:18px;font-weight:600;margin-top:2px">${last ? hm(last.t) : '-'}</div><div class="t m sm ell">${last ? `${fmtNum(last.yg)} · ${fmtNum(last.og)} · ${fmtNum(last.mw)} MW` : 'Bugün giriş yok'}</div></div>
    <div class="g grow click" style="padding:12px" data-act="manual"><div class="cap">Kademe / Yağ</div><div class="t" style="font-size:18px;font-weight:600;margin-top:2px;${m ? '' : 'color:var(--warn)'}">${m ? `${m.kademe ?? '-'} · ${fmtNum(m.yag)} °C` : 'Girilmedi'}</div><div class="sm" style="color:${m && !mToday ? 'var(--warn)' : 'var(--brandText)'}">${m && !mToday ? 'Bugün girilmedi · Değiştir' : 'Değiştir'}</div></div>
  </div>
  <div class="row" style="gap:10px"><button class="btn ${look.start ? 'pri' : ''}" data-act="${look.start ? 'botStart' : 'botStop'}" ${st ? '' : 'disabled'}>${look.start ? 'Başlat' : 'Durdur'}</button><button class="btn" data-act="botTest" ${st ? '' : 'disabled'}>Test</button></div>
  ${info ? `<div class="m sm" style="padding:0 4px">${esc(info)}</div>` : ''}
  ${pending ? `<div class="sm" style="padding:0 4px;color:var(--warn)">${pending === 'test' ? 'Test komutu gönderildi, bot bekleniyor...' : 'Başlatma komutu gönderildi, bot bekleniyor...'}</div>` : (st && !look.alive && !launcherOn ? `<div class="sm" style="padding:0 4px;color:var(--bad)">PC başlatıcısı kapalı, bot telefondan açılamaz</div>` : '')}
  <div class="row" style="padding:6px 4px 0"><span class="cap grow">Bugünkü girişler</span></div>
  ${listHtml}
  <div class="f xs" style="padding:0 4px">Durdur botu PC'de kapatır. Test: değerleri okur ve kutulara yazar, kaydetmez (+ basmaz).</div>
  </div>`;
}
/** Vardiya sekmeleri (00-08, 08-16, 16-24); her satır bir saat, dokununca 15 dakikalıkları açılır. */
function hourGroups(rows, tagOf) {
  const nowH = new Date().getHours();
  if (UI.block == null) UI.block = Math.floor(nowH / 8);
  if (UI.openHour === undefined) UI.openHour = nowH;
  const by = {};
  rows.forEach(r => { const d = new Date(r.t), h = d.getHours() === 0 && d.getMinutes() === 0 ? 24 : d.getHours(); (by[h] = by[h] || []).push(r); });
  const seg = `<div class="g seg">${['00–08', '08–16', '16–24'].map((l, i) => `<div class="${UI.block === i ? 'on' : ''}" data-act="block" data-v="${i}">${l}</div>`).join('')}</div>`;
  const hours = [...Array(8)].map((_, i) => UI.block * 8 + i).filter(h => by[h]).reverse();
  if (!hours.length) return seg + `<div class="empty">${UI.block * 8 > nowH ? 'Bu vardiyanın saati henüz gelmedi.' : 'Bu aralıkta giriş yok.'}</div>`;
  return seg + `<div class="g" style="overflow:hidden">${hours.map((h, i) => {
    const list = by[h].slice().sort((a, b) => a.t - b.t), ok = list.filter(r => r.e?.durum === 'ok').length;
    const head = (list.find(r => r.e && new Date(r.t).getMinutes() === 0) || [...list].reverse().find(r => r.e))?.e;
    const open = UI.openHour === h;
    return `<div style="${i ? 'border-top:1px solid var(--line)' : ''}"><div class="row click" style="padding:12px 14px" data-act="hour" data-v="${h}">
      <span class="t" style="width:52px;font-weight:600">${pad(h)}:00</span><span class="grow m sm t ell">${head ? `YG ${fmtNum(head.yg)} · ${fmtNum(head.mw)} MW` : 'Kayıt yok'}</span>
      <span class="sm" style="color:${ok === list.length ? 'var(--ok)' : 'var(--warn)'}">${ok}/${list.length}</span><span class="m">${open ? '▾' : '▸'}</span></div>
      ${open ? `<div class="tbl">${list.slice().reverse().map(r => `<div class="tr t ${!r.e || r.e.durum !== 'ok' ? 'bad' : ''}" style="padding-left:26px"><span class="c1">${hm(r.t)}</span><span class="cn">${fmtNum(r.e?.yg)}</span><span class="cn">${fmtNum(r.e?.og)}</span><span class="cn">${fmtNum(r.e?.mw)}</span><span class="cs">${tagOf(r.e)}</span></div>`).join('')}</div>` : ''}</div>`;
  }).join('')}</div>`;
}
function tag(t, k) { const c = { ok: 'var(--ok)', warn: 'var(--warn)', bad: 'var(--bad)' }[k]; return `<span class="tag" style="color:${c};background:color-mix(in srgb,${c} 15%,transparent)">${t}</span>`; }
function groupProblems(ps) {
  const reason = r => (r.e && r.e.hata) || (!r.e ? 'Kayıt yok, bot kapalıydı' : 'Hata');
  const out = []; let cur = [];
  for (const r of ps) { const l = cur[cur.length - 1]; if (l && l.t - r.t === SLOT && reason(l) === reason(r)) cur.push(r); else { if (cur.length) out.push([cur, reason(cur[0])]); cur = [r]; } }
  if (cur.length) out.push([cur, reason(cur[0])]);
  return out;
}

// ---------- Profil ----------
function profileView() {
  const p = me(), t = localStorage.getItem('tema') || 'system';
  const roleTag = isFounder(p.kadi || sess.username) ? FOUNDER_TAG : p.rol === 'yonetici' ? `<span class="tag" style="color:var(--warn);background:color-mix(in srgb,var(--warn) 15%,transparent)">Yönetici</span>` : `<span class="tag" style="color:var(--brandText);background:color-mix(in srgb,var(--brand) 15%,transparent)">Üye</span>`;
  const item = (act, ic, title, sub, color, icColor) => `<div class="it click" data-act="${act}"><span class="iconbtn" style="width:38px;height:38px;border-radius:12px;${color || icColor ? `color:${color || acc(icColor)}` : ''}">${ico(ic)}</span><div class="grow"><div style="font-weight:500;${color ? `color:${color}` : ''}">${title}</div>${sub ? `<div class="m sm">${sub}</div>` : ''}</div>${color ? '' : ico('right')}</div>`;
  return `<div class="page">${header('Profil')}
  <div class="g col" style="padding:20px;align-items:center;text-align:center">
    <span style="position:relative" class="click" data-act="photo">${avatar(p, 92)}<span style="position:absolute;right:-2px;bottom:-2px;width:32px;height:32px;border-radius:50%;background:var(--brand);color:var(--onBrand);display:flex;align-items:center;justify-content:center;border:3px solid var(--raised)"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="${P.cam}"/></svg></span></span>
    <div><div style="font-size:20px;font-weight:600">${esc(myName())}</div><div class="m sm">${esc(sess.username)}</div></div>${roleTag}
  </div>
  <div class="g list">
    ${item('name', 'user', 'Görünen ad', esc(displayName(p)))}
    ${item('password', 'lock', 'Şifre değiştir', '', null, '#A3B3CE')}
    ${item('theme', 'moon', 'Tema', { system: 'Sistem', dark: 'Koyu', light: 'Açık' }[t], null, '#FFC83D')}
    ${item('homeLayout', 'home', 'Ana sayfa', '', null, '#7FB0FF')}
    ${p.foto ? item('photoDel', 'cam', 'Fotoğrafı kaldır', '') : ''}
  </div>
  <div class="g list">${item('logout', 'logout', 'Çıkış yap', '', 'var(--bad)')}</div>
  <div class="f xs" style="text-align:center">${VERSION}</div>
  </div>`;
}

// ---------- pencereler ----------
function modalView() {
  const m = UI.modal;
  let inner = '';
  if (m.type === 'confirm') inner = `<h3>${esc(m.title)}</h3><div class="m">${esc(m.text)}</div><div class="row"><button class="btn" data-act="mclose">Vazgeç</button><button class="btn pri" data-act="mok" style="${m.danger ? 'background:var(--bad);box-shadow:none' : ''}">${esc(m.ok || 'Tamam')}</button></div>`;
  if (m.type === 'name') inner = `<h3>Görünen ad</h3><div class="m sm">Yüklediğin dosyalarda bu ad görünür.</div><input class="inp" id="mName" maxlength="40" value="${esc(displayName(me()))}"><div class="row"><button class="btn" data-act="mclose">Vazgeç</button><button class="btn pri" data-act="saveName">Kaydet</button></div>`;
  if (m.type === 'password') inner = `<h3>Şifre değiştir</h3><div class="field"><label>Mevcut şifre</label><input class="inp" id="pw0" type="password"></div><div class="field"><label>Yeni şifre</label><input class="inp" id="pw1" type="password"></div><div class="field"><label>Yeni şifre (tekrar)</label><input class="inp" id="pw2" type="password"></div><div id="pwErr" class="sm" style="color:var(--bad)"></div><div class="row"><button class="btn" data-act="mclose">Vazgeç</button><button class="btn pri" data-act="savePw">Değiştir</button></div>`;
  if (m.type === 'theme') inner = `<h3>Tema</h3>${[['system', 'Sistem'], ['dark', 'Koyu'], ['light', 'Açık']].map(([k, l]) => `<div class="chip ${(localStorage.getItem('tema') || 'system') === k ? 'on' : ''}" style="text-align:center" data-act="setTheme" data-v="${k}">${l}</div>`).join('')}`;
  if (m.type === 'home') {
    const L = homeLayout();
    inner = `<h3>Ana sayfa</h3><div class="m sm">Görmek istediklerini aç, sırayı oklarla değiştir.</div>${L.order.map((k, i) => { const [ad, alt, ic, col] = HOME_INFO[k], on = !L.hidden.includes(k);
      return `<div class="row hl-it" style="gap:8px"><div style="display:flex;flex-direction:column;gap:2px"><button class="hl-ok" data-act="homeMove" data-v="${i}:-1" ${i ? '' : 'disabled'}>▲</button><button class="hl-ok" data-act="homeMove" data-v="${i}:1" ${i < L.order.length - 1 ? '' : 'disabled'}>▼</button></div>
      <span class="hl-ic" style="background:${acc(col)}24;color:${acc(col)};opacity:${on ? 1 : .4}">${ico(ic)}</span><div class="grow" style="opacity:${on ? 1 : .45}"><div style="font-size:14px">${ad}</div><div class="m xs">${alt}</div></div>
      <span class="hl-sw ${on ? 'on' : ''}" data-act="homeToggle" data-v="${k}"></span></div>`; }).join('')}
      <div class="row"><button class="btn" data-act="homeReset">Varsayılana dön</button><button class="btn pri" data-act="mclose">Tamam</button></div>`;
  }
  if (m.type === 'manual') { const l = S.manual[0]; inner = `<h3>Kademe ve yağ sıcaklığı</h3><div class="m sm">Bot bundan sonraki saatlik satırlara bu değerleri yazar. Günde bir kez girmen yeterli.</div><div class="field"><label>Kademe</label><input class="inp" id="mk" inputmode="numeric" value="${l?.kademe ?? ''}"></div><div class="field"><label>Yağ sıcaklığı (°C)</label><input class="inp" id="my" inputmode="decimal" value="${l ? fmtNum(l.yag) : ''}"></div><div class="row"><button class="btn" data-act="mclose">Vazgeç</button><button class="btn pri" data-act="saveManual">Kaydet</button></div>`; }
  if (m.type === 'code') inner = `<h3>${esc(m.name)} · ${m.day + 1}. gün</h3><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px">${ALL_CODES.map(c => `<div class="chip" style="text-align:center;padding:8px 4px" data-act="setCode" data-v="${esc(c)}">${c || 'Boş'}</div>`).join('')}</div><div class="m xs">${esc(LABELS[norm(m.cur)] || '')}</div>`;
  if (m.type === 'addrow') inner = `<h3>Kişi ekle</h3><input class="inp" id="newRow" placeholder="Ad Soyad"><div class="row"><button class="btn" data-act="mclose">Vazgeç</button><button class="btn pri" data-act="saveRow">Ekle</button></div>`;
  return `<div class="modal" data-act="mbg"><div class="box">${inner}</div></div>`;
}
function confirmBox(title, text, ok, fn, danger) { UI.modal = { type: 'confirm', title, text, ok, fn, danger }; render(); }

// ---------- olaylar ----------
document.addEventListener('click', async ev => {
  const el = ev.target.closest('[data-act]');
  if (!el) { if (UI.menuFile) { UI.menuFile = null; render(); } return; }
  const a = el.dataset.act, v = el.dataset.v;
  if (a === 'mbg' && ev.target !== el) return;
  if (a !== 'fmenu' && a !== 'smenu' && UI.menuFile && !['fopen', 'fshare', 'fdel', 'sedit', 'sdel'].includes(a)) UI.menuFile = null;
  switch (a) {
    case 'eye': { const i = document.querySelector('input[name=p]'); i.type = i.type === 'password' ? 'text' : 'password'; break; }
    case 'drawer': UI.drawer = !UI.drawer; render(); break;
    case 'go': go(v); break;
    case 'chart': UI.chart = +v; render(); break;
    case 'span': UI.span = +v; render(); break;
    case 'sema': {
      UI.semaOpen = !UI.semaOpen;
      const k = $('#semaKart'); if (k) k.classList.toggle('acik', UI.semaOpen);
      const t = $('#semaAlt'); if (t) t.textContent = UI.semaOpen ? 'Kapatmak için dokun' : 'Belkıs → Mobil TM → Nizip OSB';
      if (UI.semaOpen) setTimeout(semaFit, 360);
      break;
    }
    case 'sday': UI.shiftDay = +v; render(); break;
    case 'mtoggle': UI.monthOpen = !UI.monthOpen; render(); break;
    case 'mprev': case 'mnext': { const [Y, M] = (UI.shiftMonth || ymStr(new Date())).split('-').map(Number); UI.shiftMonth = ymStr(new Date(Y, M - 1 + (a === 'mnext' ? 1 : -1), 1)); UI.editMonth = null; render(); break; }
    case 'smenu': UI.menuFile = UI.menuFile === 'shift' ? null : 'shift'; render(); break;
    case 'sedit': {
      UI.menuFile = null;
      if (!isAdmin()) { toast(NO_PERM, 'warn'); render(); break; }
      const ym = UI.shiftMonth || ymStr(new Date()), m = S.shifts.find(x => x.ay === ym);
      UI.editMonth = { ay: ym, rows: m ? JSON.parse(JSON.stringify(m.rows)) : S.people.map(p => ({ ad: p.ad || p.kadi, kodlar: [] })) };
      UI.monthOpen = true; render(); toast('Hücreye dokunup kod seç, sonra Kaydet', 'info'); break;
    }
    case 'spdf': UI.menuFile = null; render(); if (!isAdmin()) { toast(NO_PERM, 'warn'); break; } importShiftPdf(); break;
    case 'sdel': {
      UI.menuFile = null;
      if (!isAdmin()) { toast(NO_PERM, 'warn'); render(); break; }
      const ym = UI.shiftMonth || ymStr(new Date()); const [Y, M] = ym.split('-').map(Number);
      if (!S.shifts.find(x => x.ay === ym)) { toast('Bu ay için çizelge yok', 'warn'); render(); break; }
      confirmBox('Çizelgeyi sil', `${AYLAR[M - 1]} ${Y} çizelgesi silinsin mi? Bu geri alınamaz.`, 'Sil', async () => { await tryDo(() => api('DELETE', `/rest/v1/vardiya_cizelge?ay=eq.${ym}`), 'Çizelge silindi'); reload('vardiya_cizelge'); }, true);
      break;
    }
    case 'cell': { const r = UI.editMonth.rows[+el.dataset.r]; UI.modal = { type: 'code', r: +el.dataset.r, day: +el.dataset.d, name: r.ad, cur: r.kodlar[+el.dataset.d] || '' }; render(); break; }
    case 'setCode': { const m = UI.modal, r = UI.editMonth.rows[m.r]; while (r.kodlar.length <= m.day) r.kodlar.push(''); r.kodlar[m.day] = v; UI.modal = null; render(); break; }
    case 'cancelMonth': UI.editMonth = null; render(); break;
    case 'addrow': UI.modal = { type: 'addrow' }; render(); setTimeout(() => $('#newRow')?.focus(), 50); break;
    case 'saveRow': { const n = $('#newRow').value.trim(); if (n) UI.editMonth.rows.push({ ad: n, kodlar: [] }); UI.modal = null; render(); break; }
    case 'saveMonth': {
      const e = UI.editMonth, [Y, M] = e.ay.split('-').map(Number), n = new Date(Y, M, 0).getDate();
      const rows = e.rows.map(r => ({ ad: r.ad, kodlar: [...Array(n)].map((_, i) => norm(r.kodlar[i] || '')) }));
      if (await tryDo(() => api('POST', '/rest/v1/vardiya_cizelge', { ay: e.ay, veri: { kisiler: rows }, guncelleyen: myName(), zaman: Date.now() }, 'resolution=merge-duplicates,return=minimal'), 'Çizelge kaydedildi')) { UI.editMonth = null; reload('vardiya_cizelge'); }
      break;
    }
    case 'section': UI.section = v; UI.search = ''; render(); window.scrollTo(0, 0); break;
    case 'secback': UI.section = null; render(); break;
    case 'upload': if (!isAdmin()) { toast(NO_PERM, 'warn'); break; } pickFiles(); break;
    case 'fmenu': UI.menuFile = UI.menuFile === v ? null : v; render(); break;
    case 'fopen': case 'fshare': UI.menuFile = null; render(); openFile(S.files.find(f => f.id === v), a === 'fshare'); break;
    case 'fdel': {
      UI.menuFile = null;
      if (!isAdmin()) { toast(NO_PERM, 'warn'); render(); break; }
      const f = S.files.find(x => x.id === v);
      confirmBox('Dosyayı sil', `"${f.ad}" herkes için silinsin mi?`, 'Sil', async () => { if (await tryDo(() => api('DELETE', `/rest/v1/dosyalar?id=eq.${f.id}`), 'Dosya silindi')) { storageDel('dosyalar', [f.yol]); reload('dosyalar'); } }, true);
      break;
    }
    case 'manual': if (!isAdmin()) { toast(NO_PERM, 'warn'); break; } UI.modal = { type: 'manual' }; render(); break;
    case 'saveManual': {
      const k = parseInt($('#mk').value, 10), y = parseNum($('#my').value);
      if (!(k >= 1 && k <= 40)) { toast('Kademe 1-40 arası tam sayı olmalı', 'warn'); break; }
      if (y == null || y < 0 || y > 150) { toast('Yağ sıcaklığı 0-150 arası olmalı', 'warn'); break; }
      if (await tryDo(() => api('POST', '/rest/v1/ytbs_elle', { zaman: new Date().toISOString(), kademe: k, yag: y, giren: myName(), guncelleme: new Date().toISOString() }, 'resolution=merge-duplicates,return=minimal'), 'Kaydedildi')) { UI.modal = null; reload('ytbs_elle'); }
      break;
    }
    case 'botStart': case 'botStop': case 'botTest': {
      if (!isAdmin()) { toast(NO_PERM, 'warn'); break; }
      const t = new Date().toISOString();
      const body = a === 'botTest' ? { komut: 'test', komut_zaman: t, degistiren: myName(), guncelleme: t }
        : a === 'botStart' ? { istenen: 'calis', komut: 'baslat', komut_zaman: t, degistiren: myName(), guncelleme: t }
        : { istenen: 'dur', degistiren: myName(), guncelleme: t };
      await tryDo(() => api('PATCH', '/rest/v1/ytbs_durum?id=eq.bot', body, 'return=minimal'), { botTest: 'Test komutu gönderildi', botStart: 'Başlat komutu gönderildi', botStop: 'Durdur komutu gönderildi, bot kapanacak' }[a]);
      reload('ytbs_durum'); break;
    }
    case 'showAll': UI.showAll = !UI.showAll; render(); break;
    case 'block': UI.block = +v; render(); break;
    case 'hour': UI.openHour = UI.openHour === +v ? -1 : +v; render(); break;
    case 'name': UI.modal = { type: 'name' }; render(); break;
    case 'saveName': { const n = $('#mName').value.trim(); if (!n) { toast('Ad boş olamaz', 'warn'); break; } if (await tryDo(() => api('POST', '/rest/v1/kullanicilar', { uid: sess.uid, ad: n }, 'resolution=merge-duplicates,return=minimal'), 'Ad kaydedildi')) { UI.modal = null; reload('kullanicilar'); } break; }
    case 'password': UI.modal = { type: 'password' }; render(); break;
    case 'savePw': await changePassword(); break;
    case 'theme': UI.modal = { type: 'theme' }; render(); break;
    case 'homeLayout': UI.modal = { type: 'home' }; render(); break;
    case 'homeToggle': { const L = homeLayout(); setHomeLayout(L.order, L.hidden.includes(v) ? L.hidden.filter(k => k !== v) : [...L.hidden, v]); render(); break; }
    case 'homeMove': { const L = homeLayout(); const [i, d] = v.split(':').map(Number), j = i + d; if (j >= 0 && j < L.order.length) { [L.order[i], L.order[j]] = [L.order[j], L.order[i]]; setHomeLayout(L.order, L.hidden); } render(); break; }
    case 'homeReset': setHomeLayout(HOME_DEF, []); render(); break;
    case 'setTheme': localStorage.setItem('tema', v); applyTheme(); UI.modal = null; render(); break;
    case 'photo': pickPhoto(); break;
    case 'photoDel': confirmBox('Fotoğrafı kaldır', 'Profil fotoğrafın kaldırılsın mı?', 'Kaldır', async () => { const p = me(); if (await tryDo(() => api('PATCH', `/rest/v1/kullanicilar?uid=eq.${sess.uid}`, { foto: 0 }, 'return=minimal'), 'Fotoğraf kaldırıldı')) { storageDel('avatarlar', [`${sess.uid}/foto-${p.foto}.jpg`]); reload('kullanicilar'); } }, true); break;
    case 'logout': confirmBox('Çıkış yap', 'Oturumun kapatılsın mı?', 'Çıkış yap', () => logout(false)); break;
    case 'mclose': case 'mbg': UI.modal = null; render(); break;
    case 'mok': { const fn = UI.modal.fn; UI.modal = null; render(); await fn(); break; }
  }
});
document.addEventListener('input', ev => { if (ev.target.id === 'search') { UI.search = ev.target.value; render(); } });
document.addEventListener('submit', async ev => {
  if (ev.target.id !== 'loginForm') return;
  ev.preventDefault();
  const f = ev.target, u = f.u.value.trim().toLowerCase().replace(/@.*/, ''), btn = $('#loginBtn');
  btn.disabled = true; btn.innerHTML = '<div class="spin"></div>';
  try { setSess(await authReq({ email: `${u}@${DOMAIN}`, password: f.p.value }, 'password')); start(); }
  catch (e) { toast(e.message, 'err'); btn.disabled = false; btn.textContent = 'Giriş yap'; }
});

// ---------- vardiya çizelgesi PDF'i (pdf.js, cdnjs'ten gerektiğinde yüklenir) ----------
const PDFJS = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
function loadPdfJs() {
  if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
  return new Promise((ok, fail) => {
    const sc = document.createElement('script'); sc.src = PDFJS + 'pdf.min.js';
    sc.onload = () => { window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.js'; ok(window.pdfjsLib); };
    sc.onerror = () => fail(new Error('PDF okuyucu yüklenemedi, internet bağlantını kontrol et'));
    document.head.appendChild(sc);
  });
}
/** PDF metni, satırlar konumlarına göre sıralı (uygulamadaki PDFBox "sortByPosition" gibi). */
async function pdfText(buf) {
  const lib = await loadPdfJs();
  const doc = await lib.getDocument({ data: buf }).promise;
  const out = [];
  for (let n = 1; n <= doc.numPages; n++) {
    const page = await doc.getPage(n), vp = page.getViewport({ scale: 1 });
    const items = (await page.getTextContent()).items.filter(i => i.str && i.str.trim());
    const lines = [];
    for (const it of items) {
      // Ekrandaki konuma çevrilir: sayfa döndürülmüş (yatay) olsa da satırlar doğru çıkar
      const t = lib.Util.transform(vp.transform, it.transform);
      const x = t[4], y = t[5], h = Math.hypot(t[2], t[3]) || 8;
      let l = lines.find(L => Math.abs(L.y - y) < h * 0.5);
      if (!l) { l = { y, parts: [] }; lines.push(l); }
      l.parts.push([x, it.str]);
    }
    lines.sort((a, b) => a.y - b.y).forEach(l => out.push(l.parts.sort((a, b) => a[0] - b[0]).map(p => p[1]).join(' ')));
  }
  return out.join('\n');
}
const AYLAR_UP = ['OCAK', 'ŞUBAT', 'MART', 'NİSAN', 'MAYIS', 'HAZİRAN', 'TEMMUZ', 'AĞUSTOS', 'EYLÜL', 'EKİM', 'KASIM', 'ARALIK'];
/** Uygulamadaki ShiftPdfParser'ın aynısı: "AY YYYY VARDİYA" başlığı, personel satırları, gün sayısı tutmayan satır atlanır. */
function parseShiftPdf(text) {
  const up = trUp(text);
  const m = new RegExp('(' + AYLAR_UP.join('|') + ')\\s+(20\\d\\d)\\s+VARDİYA').exec(up);
  if (!m) return { error: 'Çizelgenin ayı bulunamadı ("Aralık 2026 Vardiya Çizelgesi" gibi bir başlık olmalı)' };
  const Y = +m[2], M = AYLAR_UP.indexOf(m[1]) + 1, days = new Date(Y, M, 0).getDate();
  const st = up.indexOf('VARDİYA PERSONELİ'), s0 = st >= 0 ? st : 0;
  const en = up.indexOf('VARDİYA ÇALIŞMA KODU', s0), e0 = en >= 0 ? en : up.length;
  const rows = [], skipped = [];
  for (const line of text.substring(s0, e0).split('\n')) {
    const tokens = line.trim().split(/\s+/).filter(Boolean);
    if (!tokens.length || trUp(line).includes('PERSONEL')) continue;
    const nameParts = [];
    for (const t of tokens) { if (ALL_CODES.includes(norm(t)) || !/\p{L}/u.test(t) || /\d/.test(t)) break; nameParts.push(t); }
    if (nameParts.length < 2) continue;
    const codes = tokens.slice(nameParts.length).map(norm);
    const name = nameParts.map(w => { const l = w.toLocaleLowerCase('tr'); return l.charAt(0).toLocaleUpperCase('tr') + l.slice(1); }).join(' ');
    if (codes.length === days && codes.every(c => ALL_CODES.includes(c))) rows.push({ ad: name, kodlar: codes }); else skipped.push(name);
  }
  if (!rows.length) return { error: 'Çizelgede kişi satırı bulunamadı', skipped };
  return { ay: `${Y}-${pad(M)}`, rows, skipped };
}
function importShiftPdf() {
  const i = document.createElement('input'); i.type = 'file'; i.accept = 'application/pdf,.pdf';
  i.onchange = async () => {
    const file = i.files[0]; if (!file) return;
    toast('Çizelge okunuyor...');
    try {
      const r = parseShiftPdf(await pdfText(await file.arrayBuffer()));
      if (r.error) { toast(r.error, 'err'); return; }
      const [Y, M] = r.ay.split('-').map(Number);
      UI.shiftMonth = r.ay; UI.monthOpen = true; UI.editMonth = { ay: r.ay, rows: r.rows };
      render();
      toast(`${AYLAR[M - 1]} ${Y}: ${r.rows.length} kişi okundu. Kontrol edip Kaydet'e bas.` + (r.skipped.length ? ` Atlanan: ${r.skipped.join(', ')}` : ''), 'ok');
    } catch (e) { toast(e.message || 'PDF okunamadı', 'err'); }
  };
  i.click();
}

// ---------- dosya işleri ----------
function pickFiles() {
  const i = document.createElement('input'); i.type = 'file'; i.multiple = true; i.accept = '.pdf,.xls,.xlsx,application/pdf,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
  i.onchange = async () => {
    for (const file of i.files) {
      const ext = file.name.split('.').pop().toLowerCase();
      if (!['pdf', 'xls', 'xlsx'].includes(ext)) { toast(`${file.name}: sadece PDF ve Excel yüklenebilir`, 'warn'); continue; }
      const path = crypto.randomUUID() + '.' + ext;
      toast(`${file.name} yükleniyor...`);
      const ok = await tryDo(async () => {
        await storagePut('dosyalar', path, file, file.type || 'application/octet-stream');
        try { await api('POST', '/rest/v1/dosyalar', { ad: file.name, yol: path, boyut: file.size, tur: file.type || 'application/octet-stream', ekleyen: myName(), zaman: Date.now(), bolum: UI.section || 'diger' }, 'return=minimal'); }
        catch (e) { storageDel('dosyalar', [path]); throw e; }
      }, `${file.name} yüklendi`);
      if (ok) reload('dosyalar');
    }
  };
  i.click();
}
async function openFile(f, share) {
  if (!f) return;
  const pdf = /pdf/i.test(f.tur || '') || /\.pdf$/i.test(f.ad);
  // Pencere tıklama anında açılır; indirme bitince içine yüklenir (yoksa telefonlar engelliyor)
  const win = !share && pdf ? window.open('', '_blank') : null;
  toast('Dosya açılıyor...');
  try {
    const blob = await storageGet('dosyalar', f.yol);
    const file = new File([blob], f.ad, { type: f.tur || blob.type });
    if (share && navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], title: f.ad }); return; }
      catch (e) { if (e.name === 'AbortError') return; } // paylaşım açılamadıysa indirilir
    }
    const url = URL.createObjectURL(file);
    if (win) { win.location.href = url; }
    else { const a = document.createElement('a'); a.href = url; a.download = f.ad; document.body.appendChild(a); a.click(); a.remove(); }
    setTimeout(() => URL.revokeObjectURL(url), 120000);
  } catch (e) { if (win) win.close(); toast(e.message || 'Dosya indirilemedi', 'err'); }
}
function pickPhoto() {
  const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*';
  i.onchange = () => {
    const file = i.files[0]; if (!file) return;
    const img = new Image();
    img.onload = async () => {
      const side = Math.min(img.width, img.height), c = document.createElement('canvas'); c.width = c.height = 320;
      c.getContext('2d').drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, 320, 320);
      c.toBlob(async b => {
        const old = me().foto, v = Date.now();
        if (await tryDo(async () => { await storagePut('avatarlar', `${sess.uid}/foto-${v}.jpg`, b, 'image/jpeg', true); await api('POST', '/rest/v1/kullanicilar', { uid: sess.uid, foto: v }, 'resolution=merge-duplicates,return=minimal'); }, 'Fotoğraf güncellendi')) {
          if (old) storageDel('avatarlar', [`${sess.uid}/foto-${old}.jpg`]);
          reload('kullanicilar');
        }
      }, 'image/jpeg', .88);
      URL.revokeObjectURL(img.src);
    };
    img.src = URL.createObjectURL(file);
  };
  i.click();
}
async function changePassword() {
  const c = $('#pw0').value, n1 = $('#pw1').value, n2 = $('#pw2').value, err = $('#pwErr');
  if (!c) return err.textContent = 'Mevcut şifreyi gir';
  if (n1.length < 6) return err.textContent = 'Yeni şifre en az 6 karakter olmalı';
  if (n1 !== n2) return err.textContent = 'Yeni şifreler aynı değil';
  try { setSess(await authReq({ email: `${sess.username}@${DOMAIN}`, password: c }, 'password')); }
  catch (_) { return err.textContent = 'Mevcut şifre yanlış'; }
  const r = await fetch(`${URL_}/auth/v1/user`, { method: 'PUT', headers: { apikey: KEY, Authorization: 'Bearer ' + sess.access, 'Content-Type': 'application/json' }, body: JSON.stringify({ password: n1 }) });
  if (!r.ok) { const j = await r.json().catch(() => ({})); return err.textContent = /same|different/i.test(j.msg || '') ? 'Yeni şifre eskisiyle aynı olamaz' : (j.msg || 'Değiştirilemedi'); }
  UI.modal = null; render(); toast('Şifre değiştirildi', 'ok');
}

// ---------- geri tuşu (telefon/tarayıcı) ----------
// Geçmişte hep bir adım tutulur: geri basılınca önce pencere, menü, bölüm kapanır, sonra ana sayfaya dönülür.
function armBack() { if (!history.state || !history.state.bara) history.pushState({ bara: 1 }, ''); }
window.addEventListener('popstate', () => {
  if (!sess) return;
  let handled = true;
  if (UI.modal) UI.modal = null;
  else if (UI.drawer) UI.drawer = false;
  else if (UI.menuFile) UI.menuFile = null;
  else if (UI.tab === 'files' && UI.section) UI.section = null;
  else if (UI.tab !== 'home') { UI.tab = 'home'; sessionStorage.setItem('tab', 'home'); window.scrollTo(0, 0); }
  else handled = false;
  if (handled) { render(); armBack(); } else history.back();
});

// ---------- başlatma ----------
function logout(expired) {
  untrack(); try { ws && ws.close(); } catch (_) {}
  if (sess && !expired) fetch(`${URL_}/auth/v1/logout`, { method: 'POST', headers: { apikey: KEY, Authorization: 'Bearer ' + sess.access } }).catch(() => {});
  sess = null; saveSess(); S.loaded = false; UI.modal = null; UI.drawer = false;
  if (expired) toast('Oturum süresi doldu, tekrar giriş yap', 'warn');
  render();
}
async function start() {
  armBack();
  render();
  api('POST', '/rest/v1/kullanicilar', { uid: sess.uid, kadi: sess.username }, 'resolution=merge-duplicates,return=minimal').catch(() => {});
  touch();
  await reloadAll();
  connectRealtime();
}
try { sess = JSON.parse(sessionStorage.getItem('bara') || 'null'); } catch (_) { sess = null; }
if (sess) start(); else render();

// ---------- ana sayfa hava efektleri (Nizip'in havasına göre; yalnız koyu temada, ana sayfada) ----------
(() => {
let LT = false; // açık tema
const LMAP = {"175,200,255": "79,110,158", "190,210,255": "79,110,158", "200,220,255": "91,122,170", "210,225,255": "255,255,255", "225,233,247": "255,255,255", "225,235,255": "90,110,158", "235,242,255": "255,226,122", "240,245,255": "143,166,204", "245,248,255": "167,185,216", "255,236,190": "224,163,58", "255,224,150": "255,200,110", "255,255,255": "90,110,158"};
const cc = rgb => LT ? (LMAP[rgb] || rgb) : rgb;
let hava = null, hava_ = null, W = 0, H = 0, P = [], flash = 0, bolt = null, t = 0, son = 0, wxRaf = 0;
const A = document.getElementById('wxBack'), O = document.getElementById('wxFront'), a = A.getContext('2d');
function wxHava() {
  if (!WX.v || UI.tab !== 'home' || !sess) return null;
  const c = WX.v.code;
  if (c <= 1) return WX.v.day ? 'gunes' : 'gece';
  if (c === 2) return 'bulut';
  if (c === 45 || c === 48) return 'sis';
  if ((c >= 71 && c <= 77) || c === 85 || c === 86) return 'kar';
  if (c >= 95) return 'firtina';
  if ((c >= 51 && c <= 67) || (c >= 80 && c <= 82)) return 'yagmur';
  return 'kapali';
}
function boyut() { W = innerWidth; H = innerHeight; for (const c of [A, O]) { c.width = W * devicePixelRatio; c.height = H * devicePixelRatio; c.getContext('2d').setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0); } }
const R = Math.random;
// Efekt yalnız sağ üst köşede (hava ve saat haplarının arkasında) çizilir ve aşağı-sola doğru söner
// Merkez: saat hapının ortası (bulunamazsa sağ üst köşeye yakın tahmini yer)
const pill = () => { const el = document.getElementById('wcSaat'); const r = el && el.getBoundingClientRect(); return r && r.width ? r : null; };
const OX = () => { const r = pill(); if (r) return r.left + r.width / 2; const el = document.getElementById('app'); return (el ? Math.min(W, el.getBoundingClientRect().right) : W) - 50; },
  OY = () => { const r = pill(); return r ? r.top + r.height / 2 : 30; };
function kur() { const h = (hava_ || '').split(':')[0]; P = []; const n = { gunes: 12, gece: 40, bulut: 0, kapali: 0, yagmur: 60, kar: 40, sis: 0, firtina: 75 }[h] || 0; const ox = OX();
  for (let i = 0; i < n; i++) P.push({ x: ox - 260 + R() * 290, y: R() * 330, z: R(), a: R() * 6.28, s: R() }); P.sort((p, q) => p.z - q.z); }
function isik(cx, cy, r, renk, al) { const g = a.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, `rgba(${renk},${al})`); g.addColorStop(.45, `rgba(${renk},${al * .35})`); g.addColorStop(1, `rgba(${renk},0)`); a.fillStyle = g; a.fillRect(0, 0, W, H); }
function kure(cx, cy, r, c1, c2, c3) { const g = a.createRadialGradient(cx - r * .38, cy - r * .42, r * .05, cx, cy, r); g.addColorStop(0, c1); g.addColorStop(.6, c2); g.addColorStop(1, c3); a.fillStyle = g; a.beginPath(); a.arc(cx, cy, r, 0, 7); a.fill();
  a.strokeStyle = 'rgba(255,255,255,.18)'; a.lineWidth = 1; a.beginPath(); a.arc(cx, cy, r - .5, Math.PI * .95, Math.PI * 1.6); a.stroke(); }
function bulut(cx, cy, s, ton, al) { // yumuşak, hacimli, düz tabanlı bulut
  const lob = [[-1.2, .25, .42], [-.78, .02, .58], [-.3, -.22, .72], [.22, -.32, .8], [.72, -.12, .64], [1.12, .12, .48], [-.5, .3, .5], [.05, .3, .56], [.6, .3, .5], [1.0, .32, .4]];
  const [u, a2] = ton; a.save(); a.globalAlpha = al;
  a.filter = `blur(${7 * s}px)`; a.fillStyle = 'rgba(0,0,0,.22)'; a.beginPath(); a.ellipse(cx + 4 * s, cy + 34 * s, 88 * s, 11 * s, 0, 0, 7); a.fill();
  a.filter = `blur(${2.2 * s}px)`;
  for (const [dx, dy, r] of lob) { const px = cx + dx * 55 * s, py = cy + dy * 55 * s, rr = r * 46 * s; a.fillStyle = a2; a.beginPath(); a.arc(px, py + rr * .15, rr, 0, 7); a.fill(); }
  a.filter = `blur(${1.2 * s}px)`;
  for (const [dx, dy, r] of lob) { const px = cx + dx * 55 * s, py = cy + dy * 55 * s, rr = r * 46 * s; const g = a.createRadialGradient(px - rr * .2, py - rr * .55, rr * .05, px, py, rr); g.addColorStop(0, u); g.addColorStop(.65, u.replace(/[\d.]+\)$/, m => parseFloat(m) * .8 + ')')); g.addColorStop(1, u.replace(/[\d.]+\)$/, '0)')); a.fillStyle = g; a.beginPath(); a.arc(px, py - rr * .05, rr * .95, 0, 7); a.fill(); }
  a.restore(); a.filter = 'none'; }
function ay(ox, oy, r) {
  kure(ox, oy, r, LT ? '#FFFFFF' : '#FFFFFF', LT ? '#D5DDEE' : '#DCE4F5', LT ? '#8E9CBD' : '#8E9CBD');
  for (const [dx, dy, rr] of [[-.3, -.22, .2], [.22, .18, .15], [-.08, .4, .11], [.36, -.3, .09]]) { a.fillStyle = 'rgba(120,135,170,.28)'; a.beginPath(); a.arc(ox + dx * r, oy + dy * r, rr * r, 0, 7); a.fill(); }
  a.save(); a.beginPath(); a.arc(ox, oy, r, 0, 7); a.clip(); const g = a.createRadialGradient(ox + r * .95, oy - r * .25, r * .3, ox + r * .95, oy - r * .25, r * 1.25); const k = LT ? '120,135,170' : '11,26,53'; g.addColorStop(0, `rgba(${k},${LT ? .55 : .92})`); g.addColorStop(1, `rgba(${k},0)`); a.fillStyle = g; a.fillRect(ox - r, oy - r, 3 * r, 2 * r); a.restore(); }
function kare(now) { const h = (hava_ || '').split(':')[0]; const dt = Math.min(50, now - (son || now)); son = now; t += dt; a.clearRect(0, 0, W, H);
  const ox = OX(), oy = OY(), gun = !WX.v || WX.v.day;
  // Gün doğumu / batımı: olaydan 30 dk önce ve sonra köşede turuncu-pembe ışık
  if (WX.v) { const nw = Date.now(), tw = Math.max(0, ...[WX.v.sunrise, WX.v.sunset].filter(x => x > 0).map(x => Math.min(1, Math.max(0, 1 - Math.abs(nw - x) / 18e5)))); if (tw > 0) { isik(ox, oy, 280, '255,127,160', .3 * tw); isik(ox, oy, 180, '255,154,91', .35 * tw); } }
  if (h === 'gunes') { isik(ox, oy, 260, '255,196,92', LT ? .55 : .42);
    a.save(); a.filter = 'blur(4px)'; a.translate(ox, oy); a.rotate(t / 14000); for (let i = 0; i < 9; i++) { a.rotate(Math.PI * 2 / 9); const L = 150 + 20 * Math.sin(t / 1800 + i * 1.7); const g = a.createLinearGradient(0, 0, 0, L); g.addColorStop(0, `rgba(255,${LT ? '200,110' : '226,150'},${LT ? .3 : .22})`); g.addColorStop(1, 'rgba(255,226,150,0)'); a.fillStyle = g; a.beginPath(); a.moveTo(-9, 30); a.lineTo(9, 30); a.lineTo(2, L); a.lineTo(-2, L); a.fill(); } a.restore(); a.filter = 'none';
    kure(ox, oy, 30, '#FFF4CC', '#FFC23B', '#EE8A1E');
    for (const p of P) { p.y -= dt * .006 * (.5 + p.z); p.x += Math.sin(t / 1600 + p.a) * .12; if (p.y < 0) p.y = 330; const al = (.15 + .45 * p.z) * Math.abs(Math.sin(t / 900 + p.a)); a.fillStyle = `rgba(${LT ? '224,163,58' : '255,236,190'},${al})`; a.beginPath(); a.arc(p.x, p.y, .5 + p.z * 1.3, 0, 7); a.fill(); } }
  if (h === 'bulut') {
    if (gun) { isik(ox + 18, oy - 12, 220, '255,196,92', .32); kure(ox + 18, oy - 12, 24, '#FFF4CC', '#FFC23B', '#EE8A1E'); }
    else { isik(ox + 18, oy - 12, 200, LT ? '120,140,190' : '170,195,255', .2); ay(ox + 18, oy - 12, 20); }
    bulut(ox + Math.sin(t / 5200) * 4, oy + 2, .55, LT ? ['rgba(255,255,255,.95)', 'rgba(170,184,206,.9)'] : ['rgba(250,252,255,.9)', 'rgba(150,168,198,.85)'], .9); }
  if (h === 'gece') { isik(ox, oy, 220, LT ? '120,140,190' : '170,195,255', .22);
    for (const p of P) { const al = (.2 + .8 * Math.abs(Math.sin(t / (700 + p.s * 1200) + p.a))) * (.3 + .7 * p.z); a.fillStyle = `rgba(${LT ? '90,110,158' : '230,238,255'},${al})`; a.beginPath(); a.arc(p.x, p.y * .9, .4 + p.z * 1.2, 0, 7); a.fill(); }
    const kp = (t % 7000) / 1000; if (kp < 1.1) { const k = kp / 1.1, sx = ox - 20 - k * 150, sy = oy + 6 + k * 70, L = 46 * (1 - Math.abs(k - .5) * 1.2), al = Math.sin(k * Math.PI); const g = a.createLinearGradient(sx, sy, sx + L, sy - L * .47); g.addColorStop(0, `rgba(${LT ? '90,110,158' : '255,255,255'},${.85 * al})`); g.addColorStop(1, 'rgba(255,255,255,0)'); a.strokeStyle = g; a.lineWidth = 1.6; a.lineCap = 'round'; a.beginPath(); a.moveTo(sx, sy); a.lineTo(sx + L, sy - L * .47); a.stroke(); }
    ay(ox, oy, 24); }
  if (['kapali', 'yagmur', 'kar', 'firtina'].includes(h)) { const koyu = h === 'firtina';
    const T = LT ? (koyu ? ['rgba(190,198,214,.95)', 'rgba(110,122,146,.95)'] : ['rgba(255,255,255,.96)', 'rgba(170,184,206,.92)'])
      : koyu ? ['rgba(140,152,176,.95)', 'rgba(52,62,86,.95)'] : h === 'kar' ? ['rgba(246,249,253,.96)', 'rgba(160,176,204,.92)'] : ['rgba(214,222,236,.95)', 'rgba(110,126,156,.92)'];
    isik(ox, oy, 240, LT ? '120,135,160' : (koyu ? '10,16,30' : '20,30,50'), LT ? .18 : .35);
    bulut(ox + 22 + Math.sin(t / 6000) * 4, oy - 12, .5, T, .85);
    if (koyu && flash > 0) { a.save(); a.globalCompositeOperation = LT ? 'source-over' : 'lighter'; isik(ox - 20, oy + 30, 170, LT ? '255,255,255' : '190,210,255', flash * .55); a.restore(); }
    bulut(ox - 6 + Math.sin(t / 4800 + 1) * 4, oy + 2, .58, T, .92);
    if (koyu) { if (flash <= 0 && R() < .006) { flash = 1; const b = [[ox - 20, oy + 34]]; while (b.length < 6) b.push([b[b.length - 1][0] + (R() - .5) * 26, b[b.length - 1][1] + 17]); bolt = b; }
      if (flash > .6 && bolt) { a.save(); a.strokeStyle = LT ? 'rgba(255,200,40,.95)' : 'rgba(255,248,214,.95)'; a.lineWidth = 2; a.lineJoin = 'round'; a.shadowColor = '#BFD4FF'; a.shadowBlur = 18; a.beginPath(); a.moveTo(...bolt[0]); for (const q of bolt) a.lineTo(...q); a.stroke(); a.restore(); }
      flash -= dt * .0025; } }
  if (h === 'yagmur' || h === 'firtina') { const eg = h === 'firtina' ? .28 : .14, rc = LT ? '79,110,158' : '205,222,255';
    for (const p of P) { const v = dt * (.25 + p.z * .6); p.y += v; p.x -= v * eg; if (p.y > 330) { p.y = oy + 30 - R() * 20; p.x = ox - 80 + R() * 150; }
      const l = 8 + p.z * 16, g = a.createLinearGradient(p.x, p.y - l, p.x, p.y); g.addColorStop(0, `rgba(${rc},0)`); g.addColorStop(1, `rgba(${rc},${.18 + p.z * .42})`); a.strokeStyle = g; a.lineWidth = .6 + p.z * 1.1; a.lineCap = 'round'; a.beginPath(); a.moveTo(p.x + l * eg, p.y - l); a.lineTo(p.x, p.y); a.stroke(); } }
  if (h === 'kar') { for (const p of P) { p.y += dt * (.02 + p.z * .05); p.x += Math.sin(t / 1400 + p.a) * .3 * (p.z + .3); p.a += dt * .0012 * (1 + p.z); if (p.y > 330) { p.y = oy + 28 - R() * 20; p.x = ox - 90 + R() * 160; }
      const r = .9 + p.z * 2.6; a.save(); a.translate(p.x, p.y); a.scale(.4 + .6 * Math.abs(Math.cos(p.a)), 1); if (p.z > .75) a.filter = 'blur(1.2px)';
      const g = a.createRadialGradient(-r * .3, -r * .3, 0, 0, 0, r); g.addColorStop(0, LT ? 'rgba(130,150,190,.95)' : 'rgba(255,255,255,.95)'); g.addColorStop(1, LT ? 'rgba(130,150,190,.3)' : 'rgba(220,232,250,.25)'); a.fillStyle = g; a.beginPath(); a.arc(0, 0, r, 0, 7); a.fill(); a.restore(); a.filter = 'none'; } }
  if (h === 'sis') { // pus: köşeden yayılan gri örtü + yavaş kayan yatay katmanlar + ince akıntılar
    const fc = LT ? '120,132,152' : '214,222,234';
    isik(ox - 30, oy + 20, 300, LT ? '120,132,152' : '190,200,216', LT ? .22 : .38);
    const el = (cx, cy, rx, ry, al) => { a.save(); a.translate(cx, cy); a.scale(rx / ry, 1); const g = a.createRadialGradient(0, 0, 0, 0, 0, ry); g.addColorStop(0, `rgba(${fc},${al})`); g.addColorStop(.6, `rgba(${fc},${al * .45})`); g.addColorStop(1, `rgba(${fc},0)`); a.fillStyle = g; a.beginPath(); a.arc(0, 0, ry, 0, 7); a.fill(); a.restore(); };
    for (let i = 0; i < 6; i++) el(ox - 50 + Math.sin(t / (7000 + i * 1300) + i * 1.7) * 70, oy + 6 + i * 24 + Math.sin(t / (5200 + i * 700) + i) * 4, 190 + i * 22, 20 + i * 2, (.28 - i * .03) * (LT ? .7 : 1));
    for (let i = 0; i < 5; i++) { const L = 360, k = ((t * .012 * (1 + i * .25) + i * 97) % L); el(ox + 110 - k, oy + 14 + i * 31, 110, 5, .16 * Math.sin(k / L * Math.PI) * (LT ? .7 : 1)); } }
  // köşeden dışa doğru sönme
  a.save(); a.globalCompositeOperation = 'destination-in'; const rad = Math.min(Math.min(W, 560) * .62, 240); const g = a.createRadialGradient(ox, oy, 20, ox, oy, rad); g.addColorStop(0, '#000'); g.addColorStop(.45, 'rgba(0,0,0,.75)'); g.addColorStop(1, 'rgba(0,0,0,0)'); a.fillStyle = g; a.fillRect(0, 0, W, H); a.restore();
}
function wxDongu(ts) {
  const h0 = wxHava(), lt = document.documentElement.classList.contains('light'), h = h0 && (h0 + (lt ? ':l' : ''));
  if (h !== hava) { hava = h; hava_ = h; LT = lt; A.style.background = 'none'; A.style.opacity = h ? '1' : '0'; document.body.classList.toggle('wxon', !!h); O.style.display = 'none'; if (h) { boyut(); kur(); } else a.clearRect(0, 0, W, H); }
  if (hava && !document.hidden) kare(ts);
  wxRaf = requestAnimationFrame(wxDongu);
}
addEventListener('resize', () => { if (hava) { boyut(); kur(); } });
requestAnimationFrame(wxDongu);
})();
