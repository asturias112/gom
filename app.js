/* Visor GOM · SEPA
   Todo se guarda en el propio dispositivo (localStorage). No hay servidor ni login. */
(() => {
'use strict';
const VERSION = '0.21';
const $ = s => document.querySelector(s);
const CAT = window.CATALOGOS;
const DPR = 2;
// Colores GOM (verde personas, rojo incendio, azul agua, cian agua en peligro/sensibles, naranja riesgo tecnológico, violeta mando, negro no definido) + amarillo y blanco
const GOMC = { verde: '#2db82d', rojo: '#e60000', azul: '#1e6bff', cian: '#00b0f0', naranja: '#ff9500', violeta: '#8e44ad', magenta: '#e01ee0', negro: '#111111' };
const PALETA = [GOMC.rojo, GOMC.verde, GOMC.azul, GOMC.cian, GOMC.naranja, GOMC.violeta, GOMC.negro, '#fdd835', '#ffffff'];
const GROSORES = [3, 5, 8, 12];
const LS = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { toast('No se pudo guardar en el dispositivo'); } }
};
const uid = () => Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-5);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clone = o => JSON.parse(JSON.stringify(o));

/* ---------- iconos de la interfaz ---------- */
const ICO = {
  hand: '<path d="M18 11V6a2 2 0 0 0-4 0v5M14 10V4a2 2 0 0 0-4 0v6M10 10.5V6a2 2 0 0 0-4 0v8M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.3l-3.6-3.6a2 2 0 0 1 2.8-2.8L7 15"/>',
  pencil: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  undo: '<path d="M9 14 4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
  redo: '<path d="m15 14 5-5-5-5M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7Z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
  map: '<path d="M9 3 3 6v15l6-3 6 3 6-3V3l-6 3-6-3Z"/><path d="M9 3v15M15 6v15"/>',
  share: '<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13"/>',
  gps: '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
  ruler: '<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.4 2.4 0 0 1 0-3.4l2.6-2.6a2.4 2.4 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2M11.5 9.5l2-2M8.5 6.5l2-2M17.5 15.5l2-2"/>',
  cube: '<path d="M21 16V8l-9-5-9 5v8l9 5 9-5Z"/><path d="M3.3 7 12 12l8.7-5M12 22V12"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  marker: '<path d="M3 21c3 0 4-1 5-3s2-4 5-4"/><path d="m14 4 6 6-8 8-6-6Z"/>',
  line: '<path d="M4 19 10 9l5 6 5-10"/><circle cx="4" cy="19" r="1.5"/><circle cx="10" cy="9" r="1.5"/><circle cx="15" cy="15" r="1.5"/><circle cx="20" cy="5" r="1.5"/>',
  poly: '<path d="M12 3 21 9l-3.5 11h-11L3 9Z"/>',
  text: '<path d="M4 7V4h16v3M9 20h6M12 4v16"/>',
  arrow: '<path d="M4 12h15M13 6l6 6-6 6"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  up: '<path d="m18 15-6-6-6 6"/>',
  rotl: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  rotr: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  edit: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  tag: '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z"/><circle cx="8" cy="8" r="1.5"/>',
  zona: '<circle cx="12" cy="12" r="10" stroke="#ff3b30" stroke-width="2.4"/><path d="M12 6.8 17 15.6H7Z" stroke="#ffb300"/><path d="M12 10.4v2.4M12 14.1v.2" stroke="#ffb300"/>',
  wind: '<path d="M3 8h10a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7"/>',
  mando: '<rect x="5" y="4" width="14" height="18" rx="2"/><path d="M9 4V2h6v2M9 10h6M9 14h6M9 18h3"/>',
  send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  track: '<circle cx="5" cy="18" r="2.5"/><path d="M7.5 18H14a3.5 3.5 0 0 0 0-7h-4a3.5 3.5 0 0 1 0-7h7"/><circle cx="19" cy="4" r="2"/>',
  copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>'
};
const ico = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICO[n] || ''}</svg>`;
document.querySelectorAll('[data-i]').forEach(b => b.insertAdjacentHTML('afterbegin', ico(b.dataset.i)));

/* ---------- geodesia ---------- */
const rad = d => d * Math.PI / 180;
const RT = 6371008.8;
function dist(a, b) {
  const dp = rad(b[1] - a[1]), dl = rad(b[0] - a[0]);
  const h = Math.sin(dp / 2) ** 2 + Math.cos(rad(a[1])) * Math.cos(rad(b[1])) * Math.sin(dl / 2) ** 2;
  return 2 * RT * Math.asin(Math.sqrt(h));
}
const largo = cs => { let s = 0; for (let i = 1; i < cs.length; i++) s += dist(cs[i - 1], cs[i]); return s; };
function area(cs) {
  if (cs.length < 3) return 0;
  let s = 0;
  for (let i = 0; i < cs.length; i++) {
    const p1 = cs[i], p2 = cs[(i + 1) % cs.length];
    s += rad(p2[0] - p1[0]) * (2 + Math.sin(rad(p1[1])) + Math.sin(rad(p2[1])));
  }
  return Math.abs(s * 6378137 * 6378137 / 2);
}
function rumbo(a, b) {
  const p1 = rad(a[1]), p2 = rad(b[1]), dl = rad(b[0] - a[0]);
  const y = Math.sin(dl) * Math.cos(p2), x = Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dl);
  return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
}
const centro = cs => { let x = 0, y = 0; cs.forEach(c => { x += c[0]; y += c[1]; }); return [x / cs.length, y / cs.length]; };
const nf = (v, d) => v.toLocaleString('es-ES', { maximumFractionDigits: d, minimumFractionDigits: 0 });
const fmtD = m => m < 1000 ? `${Math.round(m)} m` : `${nf(m / 1000, 2)} km`;
const fmtA = m2 => `${nf(m2 / 1e4, m2 < 1e4 ? 3 : m2 < 1e6 ? 2 : 1)} ha`;

/* UTM huso 30, ETRS89 (GRS80) */
const UTM = (() => {
  const a = 6378137, f = 1 / 298.257222101, e2 = f * (2 - f), ep2 = e2 / (1 - e2), k0 = 0.9996, l0 = rad(-3);
  const e4 = e2 * e2, e6 = e4 * e2;
  const M = p => a * ((1 - e2 / 4 - 3 * e4 / 64 - 5 * e6 / 256) * p - (3 * e2 / 8 + 3 * e4 / 32 + 45 * e6 / 1024) * Math.sin(2 * p)
    + (15 * e4 / 256 + 45 * e6 / 1024) * Math.sin(4 * p) - (35 * e6 / 3072) * Math.sin(6 * p));
  function fwd(lon, lat) {
    const p = rad(lat), s = Math.sin(p), c = Math.cos(p), t = Math.tan(p);
    const N = a / Math.sqrt(1 - e2 * s * s), T = t * t, C = ep2 * c * c, A = c * (rad(lon) - l0);
    const x = k0 * N * (A + (1 - T + C) * A ** 3 / 6 + (5 - 18 * T + T * T + 72 * C - 58 * ep2) * A ** 5 / 120) + 500000;
    const y = k0 * (M(p) + N * t * (A * A / 2 + (5 - T + 9 * C + 4 * C * C) * A ** 4 / 24 + (61 - 58 * T + T * T + 600 * C - 330 * ep2) * A ** 6 / 720));
    return [x, y];
  }
  function inv(x, y) {
    const mu = (y / k0) / (a * (1 - e2 / 4 - 3 * e4 / 64 - 5 * e6 / 256));
    const e1 = (1 - Math.sqrt(1 - e2)) / (1 + Math.sqrt(1 - e2));
    const p1 = mu + (3 * e1 / 2 - 27 * e1 ** 3 / 32) * Math.sin(2 * mu) + (21 * e1 * e1 / 16 - 55 * e1 ** 4 / 32) * Math.sin(4 * mu)
      + (151 * e1 ** 3 / 96) * Math.sin(6 * mu) + (1097 * e1 ** 4 / 512) * Math.sin(8 * mu);
    const s = Math.sin(p1), c = Math.cos(p1), t = Math.tan(p1);
    const N1 = a / Math.sqrt(1 - e2 * s * s), T1 = t * t, C1 = ep2 * c * c, R1 = a * (1 - e2) / Math.pow(1 - e2 * s * s, 1.5), D = (x - 500000) / (N1 * k0);
    const lat = p1 - (N1 * t / R1) * (D * D / 2 - (5 + 3 * T1 + 10 * C1 - 4 * C1 * C1 - 9 * ep2) * D ** 4 / 24
      + (61 + 90 * T1 + 298 * C1 + 45 * T1 * T1 - 252 * ep2 - 3 * C1 * C1) * D ** 6 / 720);
    const lon = l0 + (D - (1 + 2 * T1 + C1) * D ** 3 / 6 + (5 - 2 * C1 + 28 * T1 - 3 * C1 * C1 + 8 * ep2 + 24 * T1 * T1) * D ** 5 / 120) / c;
    return [lon * 180 / Math.PI, lat * 180 / Math.PI];
  }
  return { fwd, inv };
})();
const fmtUTM = c => { const u = UTM.fwd(c[0], c[1]); return `X ${Math.round(u[0])} · Y ${Math.round(u[1])}`; };

/* ---------- estado y planos ---------- */
const S = {
  catalogo: LS.get('catalogo', 'gom'), categoria: 0, simbolo: null,
  modo: 'mano', herr: null, color: GOMC.rojo, grosor: 5, flecha: false, og: false, estilo: 'normal',
  plan: null, sel: null, dibujo: null, medida: null,
  watch: null, gps: null, tresD: false,
  base: LS.get('base', 'hibrido'), rejilla: false, wms: LS.get('wms', []),
  hist: [], redo: []
};
if (!CAT[S.catalogo]) S.catalogo = 'gom';

function planNuevo(extra) {
  return Object.assign({ id: uid(), titulo: 'Plano táctico', lugar: '', autor: '', sitac: 1, creado: Date.now(), features: [], vista: null }, extra || {});
}
function planes() { return LS.get('planes', {}); }
let tGuardar = null;
function guardar() {
  clearTimeout(tGuardar);
  tGuardar = setTimeout(() => {
    if (!S.plan) return;
    if (map) S.plan.vista = { c: map.getCenter().toArray(), z: map.getZoom(), b: map.getBearing(), p: map.getPitch() };
    S.plan.mod = Date.now();
    const p = planes(); p[S.plan.id] = S.plan; LS.set('planes', p); LS.set('actual', S.plan.id);
  }, 300);
}
S.plan = planes()[LS.get('actual', '')] || planNuevo();

const findSym = (cat, sid) => {
  const c = CAT[cat];
  if (c) for (const g of c.categorias) for (const s of g.simbolos) if (s.id === sid) return s;
  return { id: sid, nombre: sid, code: '?', shape: 'circle', color: '#777' };
};
const feat = id => S.plan.features.find(f => f.id === id);
function commit() { S.hist.push(JSON.stringify(S.plan.features)); if (S.hist.length > 150) S.hist.shift(); S.redo = []; }
function cambiado() { render(); guardar(); ui(); }
function anadir(f) { f.id = uid(); if (enHoja() && f.modo !== 'trk') f.hoja = 1; S.plan.features.push(f); cambiado(); return f; }
function deshacer() {
  if (!S.hist.length) return toast('Nada que deshacer');
  S.redo.push(JSON.stringify(S.plan.features)); S.plan.features = JSON.parse(S.hist.pop());
  if (S.sel && !feat(S.sel)) seleccionar(null); cambiado(); panelSel();
}
function rehacer() {
  if (!S.redo.length) return toast('Nada que rehacer');
  S.hist.push(JSON.stringify(S.plan.features)); S.plan.features = JSON.parse(S.redo.pop());
  if (S.sel && !feat(S.sel)) seleccionar(null); cambiado(); panelSel();
}

/* ---------- toast, popover, modal ---------- */
let tToast;
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('ver'); clearTimeout(tToast); tToast = setTimeout(() => el.classList.remove('ver'), 2600); }

function popover(anchor, html, onPick) {
  const p = $('#pop');
  p.innerHTML = html; p.classList.remove('hidden');
  const r = anchor.getBoundingClientRect(), pw = p.offsetWidth, ph = p.offsetHeight;
  let x = r.right + 8, y = r.top;
  if (x + pw > innerWidth - 8) x = r.left - pw - 8;
  if (x < 8) x = Math.max(8, Math.min(innerWidth - pw - 8, r.left));
  if (y + ph > innerHeight - 8) y = Math.max(8, innerHeight - ph - 8);
  if (x === r.left || x === 8) { y = r.bottom + 8 > innerHeight - ph ? r.top - ph - 8 : r.bottom + 8; }
  p.style.left = x + 'px'; p.style.top = Math.max(8, y) + 'px';
  p.onclick = ev => { const b = ev.target.closest('[data-v]'); if (!b) return; cerrarPop(); onPick(b.dataset.v); };
  setTimeout(() => document.addEventListener('pointerdown', fueraPop, true), 0);
}
function fueraPop(ev) { if (!$('#pop').contains(ev.target)) cerrarPop(); }
function cerrarPop() { $('#pop').classList.add('hidden'); document.removeEventListener('pointerdown', fueraPop, true); }

function modal({ titulo, cuerpo, botones, alAbrir }) {
  return new Promise(res => {
    const m = $('#modal');
    m.innerHTML = `<form class="dlg" autocomplete="off"><h2>${esc(titulo)}</h2><div class="body">${cuerpo}</div>
      <div class="acts">${botones.map(b => `<button type="submit" value="${b.v}" class="${b.cls || ''}">${esc(b.t)}</button>`).join('')}</div></form>`;
    m.classList.remove('hidden');
    const form = m.querySelector('form');
    const cerrar = r => { m.classList.add('hidden'); m.innerHTML = ''; res(r); };
    form.onsubmit = ev => { ev.preventDefault(); const v = (ev.submitter && ev.submitter.value) || 'ok'; cerrar({ v, data: Object.fromEntries(new FormData(form)) }); };
    m.onpointerdown = ev => { if (ev.target === m) cerrar({ v: 'cancel', data: {} }); };
    form.cerrar = cerrar;
    if (alAbrir) alAbrir(form);
  });
}
const swatches = (name, actual) => `<div class="sw">${PALETA.map(c => `<label title="${c}"><input type="radio" name="${name}" value="${c}" ${c === actual ? 'checked' : ''}><span style="background:${c}"></span></label>`).join('')}</div>`;

/* ---------- imágenes de símbolos y etiquetas ---------- */
const IMGC = {};            // id -> canvas o imagen (para la leyenda del PNG)
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const lum = hex => { const n = parseInt(hex.slice(1), 16); return (0.299 * (n >> 16 & 255) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255)) / 255; };
function forma(x, shape, cx, cy, r) {
  x.beginPath();
  if (shape === 'square') x.rect(cx - r * 0.85, cy - r * 0.85, r * 1.7, r * 1.7);
  else if (shape === 'rect') x.rect(cx - r, cy - r * 0.62, r * 2, r * 1.24);
  else if (shape === 'triangle') { x.moveTo(cx, cy - r); x.lineTo(cx + r * 0.98, cy + r * 0.72); x.lineTo(cx - r * 0.98, cy + r * 0.72); }
  else if (shape === 'diamond') { x.moveTo(cx, cy - r); x.lineTo(cx + r, cy); x.lineTo(cx, cy + r); x.lineTo(cx - r, cy); }
  else if (shape === 'hex') { for (let i = 0; i < 6; i++) { const an = Math.PI / 3 * i; x[i ? 'lineTo' : 'moveTo'](cx + r * Math.cos(an), cy + r * Math.sin(an)); } }
  else if (shape === 'shield') { x.moveTo(cx - r * 0.85, cy - r * 0.85); x.lineTo(cx + r * 0.85, cy - r * 0.85); x.lineTo(cx + r * 0.85, cy + r * 0.2); x.lineTo(cx, cy + r); x.lineTo(cx - r * 0.85, cy + r * 0.2); }
  else x.arc(cx, cy, r, 0, Math.PI * 2);
  x.closePath();
}
function lienzoSimbolo(def) {
  const s = 64 * DPR, c = mk(s, s), x = c.getContext('2d'), cx = s / 2, cy = s / 2, r = s * 0.4;
  x.lineJoin = 'round';
  forma(x, def.shape, cx, cy, r + s * 0.03); x.fillStyle = 'rgba(0,0,0,.55)'; x.fill();
  forma(x, def.shape, cx, cy, r); x.fillStyle = def.color; x.fill();
  x.lineWidth = s * 0.055; x.strokeStyle = '#fff'; x.stroke();
  const code = def.code || '';
  let fs = s * 0.3;
  const fnt = () => `800 ${fs}px system-ui,sans-serif`;
  x.font = fnt();
  while (x.measureText(code).width > r * 1.55 && fs > 10) { fs -= 2; x.font = fnt(); }
  x.fillStyle = lum(def.color) > 0.62 ? '#111' : '#fff';
  x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText(code, cx, cy + (def.shape === 'triangle' ? r * 0.22 : def.shape === 'shield' ? -r * 0.05 : 0) + fs * 0.04);
  return c;
}

/* ---------- símbolos GOM (dibujo vectorial según el manual ENPC 2016) ---------- */
function pathEstrella(x, cx, cy, R, r, n, irr) {
  x.beginPath();
  for (let i = 0; i < 2 * n; i++) { const rr = i % 2 ? r : (irr && i % 4 === 0 ? R * 0.84 : R), a = Math.PI * i / n - Math.PI / 2; x.lineTo(cx + rr * Math.cos(a), cy + rr * Math.sin(a)); }
  x.closePath();
}
function lienzoGOM(def, og, ti) {
  const s = 64 * DPR, c = mk(s, s), x = c.getContext('2d');
  x.scale(s / 64, s / 64); x.lineJoin = 'round'; x.lineCap = 'round';
  const g = def.gom, col = GOMC[g.c] || '#111', txt = String(ti != null ? ti : (g.t || ''));
  const HALO = 'rgba(255,255,255,.95)';
  const contorno = lw => { x.setLineDash([]); x.strokeStyle = HALO; x.lineWidth = lw + 3; x.stroke(); x.setLineDash(og ? [4, 3] : []); x.strokeStyle = col; x.lineWidth = lw; x.stroke(); x.setLineDash([]); };
  const lleno = () => { if (og) { x.fillStyle = col; x.globalAlpha = 0.28; x.fill(); x.globalAlpha = 1; contorno(2.5); } else { x.setLineDash([]); x.strokeStyle = HALO; x.lineWidth = 4; x.stroke(); x.fillStyle = col; x.fill(); } };
  const fondo = a => { x.fillStyle = `rgba(255,255,255,${a || 0.92})`; x.fill(); };
  const caja = (x0, y0, w, h, r) => { x.beginPath(); if (r && x.roundRect) x.roundRect(x0, y0, w, h, r); else x.rect(x0, y0, w, h); };
  const texto = (t, cx, cy, maxw, color, maxfs, halo) => {
    if (!t) return;
    let fs = maxfs || 14, lineas = [t];
    const F = () => { x.font = `800 ${fs}px system-ui,sans-serif`; };
    F();
    while (Math.max(...lineas.map(l => x.measureText(l).width)) > maxw && fs > 5) {
      if (lineas.length === 1 && t.includes(' ') && fs < 11) { const i = t.lastIndexOf(' ', Math.ceil(t.length / 2) + 2); lineas = [t.slice(0, i > 0 ? i : t.indexOf(' ')), t.slice((i > 0 ? i : t.indexOf(' ')) + 1)]; fs = maxfs || 14; F(); continue; }
      fs -= 0.5; F();
    }
    x.textAlign = 'center'; x.textBaseline = 'middle';
    lineas.forEach((l, k) => {
      const yy = cy + (k - (lineas.length - 1) / 2) * fs * 1.05;
      if (halo !== false) { x.lineWidth = 3; x.strokeStyle = HALO; x.strokeText(l, cx, yy); }
      x.fillStyle = color || col; x.fillText(l, cx, yy);
    });
  };
  const caja_medio = () => { caja(4, 27, 56, 27); fondo(); contorno(3); texto(txt, 32, 40.5, 50, col, 13, false); };
  // puntos violeta del nivel de mando: 1 dotación, 2 grupo, 3 puesto de mando, 4 PMA
  const puntos = (n, cx, cy, color) => { for (let i = 0; i < n; i++) { x.beginPath(); x.arc(cx + (i - (n - 1) / 2) * 11, cy, 4, 0, 7); x.strokeStyle = HALO; x.lineWidth = 3; x.stroke(); x.fillStyle = color || col; x.fill(); } };
  // línea abierta de las acciones y vías: en «Previsto», guiones largos para que se distinga sobre la ortofoto
  const via = lw => { x.setLineDash([]); x.strokeStyle = HALO; x.lineWidth = lw + 3; x.stroke(); if (og) { x.setLineDash([6, 5]); x.lineCap = 'butt'; } x.strokeStyle = col; x.lineWidth = lw; x.stroke(); x.setLineDash([]); x.lineCap = 'round'; };
  const palo = (px, y0, y1) => { x.beginPath(); x.moveTo(px, y0); x.lineTo(px, y1); contorno(3); };
  switch (g.f) {
    case 'estrella': pathEstrella(x, 32, 35, 28, 11.5, 5); lleno(); texto(txt, 32, 38, 18, '#fff', 10, false); break;
    case 'superficie': pathEstrella(x, 32, 32, 30, 17, 11, true); fondo(0.35); contorno(3); break;
    case 'peligro': x.beginPath(); x.moveTo(32, 6); x.lineTo(59, 55); x.lineTo(5, 55); x.closePath(); lleno(); texto(txt, 32, 41, 20, '#fff', 20, false); break;
    case 'sensible': x.beginPath(); x.moveTo(5, 9); x.lineTo(59, 9); x.lineTo(32, 58); x.closePath(); lleno(); texto(txt, 32, 24, 20, '#fff', 20, false); break;
    case 'hid-inf': x.beginPath(); x.arc(32, 32, 22, 0, 7); lleno(); break;
    case 'hid-lim': x.beginPath(); x.arc(32, 32, 22, 0, 7); fondo(); x.save(); x.clip(); x.fillStyle = col; x.fillRect(8, 32, 48, 26); x.restore(); x.beginPath(); x.moveTo(10, 32); x.lineTo(54, 32); x.strokeStyle = col; x.lineWidth = 2; x.stroke(); x.beginPath(); x.arc(32, 32, 22, 0, 7); contorno(3); break;
    case 'asp-inf': caja(10, 10, 44, 44); lleno(); break;
    case 'asp-lim': caja(8, 8, 48, 48); fondo(); x.fillStyle = col; x.fillRect(8, 30, 48, 26); caja(8, 8, 48, 48); contorno(3); texto(txt, 32, 19, 42, '#111', 11, false); break;
    case 'agua-heli': caja(6, 14, 52, 36); fondo(); x.beginPath(); x.moveTo(6, 14); x.lineTo(58, 50); x.moveTo(58, 14); x.lineTo(6, 50); x.strokeStyle = col; x.lineWidth = 2.5; x.stroke(); caja(6, 14, 52, 36); contorno(3); break;
    case 'estructura': caja(4, 14, 56, 36, 9); fondo(); contorno(3.5); texto(txt, 32, 32, 46, col, 16, false); break;
    case 'logistica': x.beginPath(); x.moveTo(16, 10); x.lineTo(48, 10); contorno(3); caja(4, 18, 56, 34, 9); fondo(); contorno(3.5); texto(txt, 32, 35, 46, col, 15, false); break;
    case 'vehiculo': palo(32, 8, 27); caja_medio(); break;
    case 'grupo': palo(27, 8, 27); palo(37, 8, 27); caja_medio(); break;
    case 'columna': palo(23, 8, 27); palo(32, 8, 27); palo(41, 8, 27); caja_medio(); break;
    case 'servicio': x.beginPath(); x.ellipse(32, 17, 9, 6.5, 0, 0, 7); contorno(3); caja_medio(); break;
    case 'aereo':
      caja(6, 14, 52, 36); fondo(); contorno(3);
      x.beginPath(); x.moveTo(13, 21); x.lineTo(32, 32); x.lineTo(13, 43); x.closePath(); x.moveTo(51, 21); x.lineTo(32, 32); x.lineTo(51, 43); x.closePath();
      x.fillStyle = col; x.globalAlpha = og ? 0.4 : 1; x.fill(); x.globalAlpha = 1; break;
    case 'caja': caja(3, 15, 58, 34); fondo(); x.setLineDash([]); x.strokeStyle = HALO; x.lineWidth = 5.5; x.stroke(); x.setLineDash(og ? [4, 3] : []); x.strokeStyle = '#111'; x.lineWidth = 2.5; x.stroke(); x.setLineDash([]); texto(txt, 32, 32, 52, col, 13, false); break;
    case 'cota': x.beginPath(); x.arc(9, 32, 3.5, 0, 7); x.fillStyle = '#111'; x.strokeStyle = HALO; x.lineWidth = 3; x.stroke(); x.fill(); x.textAlign = 'left'; x.textBaseline = 'middle'; x.font = '800 17px system-ui,sans-serif'; x.lineWidth = 4; x.strokeStyle = HALO; x.strokeText(txt, 16, 33, 46); x.fillStyle = '#111'; x.fillText(txt, 16, 33, 46); break;
    case 'personas': caja(2, 17, 60, 30, 8); fondo(); contorno(2); texto(txt, 32, 33, 54, col, 21, false); break;
    case 'pmando': puntos(g.n, 34, 9); palo(8, 18, 60); caja(8, 18, 52, 26); fondo(); contorno(3); texto(txt, 34, 31.5, 46, col, 15, false); break;
    case 'transito': x.beginPath(); x.moveTo(3, 32); x.lineTo(56, 32); via(3); x.beginPath(); x.moveTo(62, 32); x.lineTo(52, 26); x.lineTo(52, 38); x.closePath(); lleno(); x.beginPath(); x.arc(28, 32, 15, 0, 7); fondo(1); contorno(3); texto(txt, 28, 32.5, 23, col, 13, false); break;
    case 'secfun': {
      const vio = GOMC.violeta, rombo = () => { x.beginPath(); x.moveTo(32, 16); x.lineTo(56, 38); x.lineTo(32, 60); x.lineTo(8, 38); x.closePath(); };
      puntos(Math.min(4, Math.max(1, parseInt(txt, 10) || 2)), 32, 8, vio);
      rombo(); x.strokeStyle = HALO; x.lineWidth = 5.5; x.stroke(); fondo(1);
      x.save(); rombo(); x.clip(); x.globalAlpha = og ? 0.35 : 1; x.fillStyle = col; x.fillRect(8, 16, 48, 22); x.fillStyle = vio; x.fillRect(8, 38, 48, 22); x.restore();
      rombo(); x.setLineDash(og ? [4, 3] : []); x.strokeStyle = vio; x.lineWidth = 2; x.stroke(); x.setLineDash([]); break;
    }
    case 'recon': x.beginPath(); x.moveTo(3, 42); x.lineTo(15, 42); x.lineTo(23, 24); x.lineTo(37, 24); x.lineTo(45, 42); x.lineTo(53, 42); via(3.5); x.beginPath(); x.moveTo(62, 42); x.lineTo(50, 35); x.lineTo(50, 49); x.closePath(); lleno(); break;
    case 'defper':
      x.beginPath();
      for (let i = 0; i < 8; i++) { const a0 = Math.PI * i / 4, p = (r, a) => [32 + r * Math.cos(a), 32 + r * Math.sin(a)]; x.moveTo(...p(16, a0 - 0.37)); x.lineTo(...p(30, a0)); x.lineTo(...p(16, a0 + 0.37)); x.closePath(); }
      lleno(); x.beginPath(); x.arc(32, 32, 15, 0, 7); via(3); break;
    case 'noria':
      x.beginPath(); x.moveTo(20, 18); x.lineTo(44, 18); x.arc(44, 32, 14, -Math.PI / 2, Math.PI / 2); x.lineTo(20, 46); x.arc(20, 32, 14, Math.PI / 2, Math.PI * 1.5); via(3.5);
      x.beginPath(); x.moveTo(39, 18); x.lineTo(28, 11); x.lineTo(28, 25); x.closePath(); x.moveTo(25, 46); x.lineTo(36, 39); x.lineTo(36, 53); x.closePath(); lleno(); break;
    case 'via-acc': x.beginPath(); x.moveTo(4, 24); x.lineTo(60, 24); via(4); [14, 32, 50].forEach(px => { x.beginPath(); x.arc(px, 40, 6, 0, 7); lleno(); }); break;
    case 'via-sen': x.beginPath(); x.moveTo(4, 26); x.lineTo(60, 26); via(4); x.beginPath(); x.moveTo(16, 40); x.lineTo(46, 40); x.lineTo(35, 48); via(3); break;
    case 'via-lim': x.beginPath(); x.moveTo(4, 26); x.lineTo(60, 26); via(4); x.beginPath(); x.moveTo(4, 40); x.lineTo(60, 40); x.strokeStyle = HALO; x.lineWidth = 7; x.stroke(); x.setLineDash([9, 7]); x.lineCap = 'butt'; x.strokeStyle = col; x.lineWidth = 4; x.stroke(); x.setLineDash([]); x.lineCap = 'round'; break;
    case 'via-cor': x.beginPath(); x.moveTo(4, 32); x.lineTo(60, 32); via(4); x.beginPath(); x.moveTo(20, 18); x.lineTo(44, 46); x.moveTo(44, 18); x.lineTo(20, 46); via(4.5); break;
    case 'vegetal':
      x.beginPath(); x.moveTo(12, 18); x.bezierCurveTo(20, 6, 40, 14, 48, 10); x.bezierCurveTo(60, 8, 60, 30, 54, 36); x.bezierCurveTo(58, 52, 38, 56, 30, 52); x.bezierCurveTo(18, 58, 4, 50, 10, 38); x.bezierCurveTo(2, 30, 6, 22, 12, 18); x.closePath();
      fondo(0.5); contorno(2.5); texto(txt, 32, 34, 30, '#111', 20); break;
    default: x.beginPath(); x.arc(32, 32, 20, 0, 7); lleno();
  }
  return c;
}

/* ---------- símbolos RD 38/2026 (Anexo IV) ---------- */
const RDC = { rojo: '#ff1a1a', verde: '#2e9e2e', azul: '#0070c0', cian: '#00aeef', amarillo: '#ffee00', morado: '#b35cf0', negro: '#111111' };
function lienzoRD(def, og, ti, ext) {
  const s = 64 * DPR, c = mk(s, s), x = c.getContext('2d');
  x.scale(s / 64, s / 64); x.lineJoin = 'round'; x.lineCap = 'round';
  const g = def.rd, txt = String(ti != null ? ti : (g.t || '')), HALO = 'rgba(255,255,255,.95)';
  const raya = (col, lw, halo) => { x.setLineDash([]); if (halo !== false) { x.strokeStyle = halo || HALO; x.lineWidth = lw + 3; x.stroke(); } x.setLineDash(og ? [4, 3] : []); x.strokeStyle = col; x.lineWidth = lw; x.stroke(); x.setLineDash([]); };
  const llena = col => { if (og) { x.globalAlpha = 0.3; x.fillStyle = col; x.fill(); x.globalAlpha = 1; raya(col, 2.5); } else { x.strokeStyle = HALO; x.lineWidth = 4; x.stroke(); x.fillStyle = col; x.fill(); } };
  const blanco = a => { x.fillStyle = `rgba(255,255,255,${a || 0.92})`; x.fill(); };
  const texto = (t, cx, cy, maxw, col, fs0) => {
    if (!t) return; let fs = fs0 || 15; x.font = `800 ${fs}px system-ui,sans-serif`;
    while (x.measureText(t).width > maxw && fs > 5) { fs -= 0.5; x.font = `800 ${fs}px system-ui,sans-serif`; }
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = col; x.fillText(t, cx, cy);
  };
  const casa = (cx, by, w, h) => { const l = cx - w / 2, r = cx + w / 2, t = by - h, roof = h * 0.32; x.beginPath(); x.moveTo(l, t + roof); x.lineTo(cx, t); x.lineTo(r, t + roof); x.lineTo(r, by); x.lineTo(l, by); x.closePath(); blanco(); raya('#111', 2.5); x.beginPath(); x.moveTo(l, t + roof); x.lineTo(r, t + roof); raya('#111', 2, false); };
  if (ext) { x.save(); x.translate(32, 32); x.scale(0.72, 0.72); x.translate(-32, -32); }
  switch (g.f) {
    case 'inicio': x.beginPath(); x.arc(32, 32, 17, 0, 7); blanco(); raya(RDC.rojo, 4); x.beginPath(); x.moveTo(22, 22); x.lineTo(42, 42); x.moveTo(42, 22); x.lineTo(22, 42); raya(RDC.rojo, 4, false); break;
    case 'nudo': x.beginPath(); x.moveTo(10, 18); x.lineTo(54, 18); x.lineTo(32, 48); x.closePath(); llena('#111'); break;
    case 'hidrante': x.beginPath(); x.arc(32, 32, 16, 0, 7); llena(RDC.cian); break;
    case 'toma-ilim': x.beginPath(); x.rect(11, 19, 42, 26); llena(RDC.cian); break;
    case 'toma-lim': case 'toma-sin':
      x.beginPath(); x.rect(11, 19, 42, 26); llena(RDC.cian); x.fillStyle = '#fff'; x.fillRect(15, 22, 34, 7);
      if (g.f === 'toma-sin') { x.beginPath(); x.moveTo(6, 14); x.lineTo(58, 50); x.moveTo(58, 14); x.lineTo(6, 50); raya('#222', 1.8, false); }
      break;
    case 'casa': casa(32, 54, 26, 44); break;
    case 'confin': x.beginPath(); x.arc(32, 32, 27, 0, 7); raya(RDC.verde, 4); casa(32, 47, 18, 30); break;
    case 'pma': x.beginPath(); x.moveTo(14, 60); x.lineTo(14, 8); raya(RDC.morado, 3); x.beginPath(); x.rect(14, 8, 44, 26); blanco(); raya(RDC.morado, 3); texto(txt, 36, 21.5, 38, RDC.morado, 13); break;
    case 'crm': x.beginPath(); x.arc(32, 32, 21, 0, 7); blanco(); raya(RDC.morado, 3.5); texto(txt, 32, 32.5, 32, RDC.morado, 14); break;
    case 'movil': x.beginPath(); x.moveTo(7, 10); x.lineTo(57, 10); x.lineTo(32, 56); x.closePath(); blanco(); raya(RDC.morado, 3.5); texto(txt, 32, 24, 26, RDC.morado, 15); break;
    case 'mmtt': x.beginPath(); x.moveTo(32, 6); x.lineTo(59, 56); x.lineTo(5, 56); x.closePath(); blanco(0.95); raya(RDC.amarillo, 6, 'rgba(0,0,0,.75)'); texto(txt, 32, 41, 30, '#111', 17); break;
    case 'mmaa': x.beginPath(); x.moveTo(32, 4); x.lineTo(60, 32); x.lineTo(32, 60); x.lineTo(4, 32); x.closePath(); blanco(0.95); raya(RDC.amarillo, 6, 'rgba(0,0,0,.75)'); texto(txt, 32, 33, 32, '#111', 17); break;
    case 'formacion':
      x.beginPath(); x.moveTo(32, 4); x.lineTo(60, 32); x.lineTo(32, 60); x.lineTo(4, 32); x.closePath(); blanco(0.95); raya(RDC.amarillo, 6, 'rgba(0,0,0,.75)');
      x.beginPath(); x.moveTo(32, 18); x.lineTo(46, 32); x.lineTo(32, 46); x.lineTo(18, 32); x.closePath(); raya(RDC.amarillo, 5, 'rgba(0,0,0,.75)'); break;
    case 'servicio': {
      const col = RDC[g.c] || '#111';
      x.beginPath(); x.ellipse(32, 17, 8, 6, 0, 0, 7); raya(col, 3); x.beginPath(); x.rect(4, 26, 56, 26); blanco(); raya(col, 3); texto(txt, 32, 39.5, 50, col, 13); break;
    }
    default: x.beginPath(); x.arc(32, 32, 18, 0, 7); llena('#777');
  }
  if (ext) { x.restore(); x.beginPath(); x.arc(32, 32, 29, 0, 7); x.setLineDash([]); x.strokeStyle = HALO; x.lineWidth = 6; x.stroke(); x.strokeStyle = '#111'; x.lineWidth = 3.2; x.stroke(); }
  return c;
}
const imgCargando = {};
function lienzoDesdeImagen(im) { const s = 64 * DPR, c = mk(s, s), x = c.getContext('2d'), k = Math.min(s / im.width, s / im.height), w = im.width * k, h = im.height * k; x.drawImage(im, (s - w) / 2, (s - h) / 2, w, h); return c; }
function registrar(id, c) {
  IMGC[id] = c;
  if (map && !map.hasImage(id)) map.addImage(id, c.getContext('2d').getImageData(0, 0, c.width, c.height), { pixelRatio: DPR });
  return id;
}
function imgSimbolo(cat, def, f) {
  if (def.gom || def.rd) {
    const og = !!(f && f.og), ti = f && f.ti != null ? f.ti : null, ext = !!(f && f.ext);
    const id = `g:${cat}:${def.id}:${og ? 1 : 0}:${ext ? 1 : 0}:${ti == null ? '' : hash(ti)}`;
    if (!IMGC[id]) IMGC[id] = def.gom ? lienzoGOM(def, og, ti) : lienzoRD(def, og, ti, ext);
    return registrar(id, IMGC[id]);
  }
  const id = `s:${cat}:${def.id}`;
  if (IMGC[id]) { if (map && !map.hasImage(id)) registrar(id, IMGC[id]); return id; }
  if (def.src) {
    if (!imgCargando[id]) {
      imgCargando[id] = true;
      const im = new Image(); im.crossOrigin = 'anonymous';
      im.onload = () => { registrar(id, lienzoDesdeImagen(im)); render(); construirSimbolos(); };
      im.onerror = () => { registrar(id, lienzoSimbolo(Object.assign({ shape: 'square', color: '#2f4a68', code: '?' }, def, { src: null }))); render(); };
      im.src = def.src;
    }
    const tmp = 'tmp:' + id;
    if (!IMGC[tmp]) IMGC[tmp] = mk(64 * DPR, 64 * DPR);
    return registrar(tmp, IMGC[tmp]);
  }
  return registrar(id, lienzoSimbolo(def));
}
const urlSimbolo = (cat, def) => { if (def.src) return def.src; if (def.gom || def.rd) { const k = `g:${cat}:${def.id}:0:0:`; if (!IMGC[k]) IMGC[k] = def.gom ? lienzoGOM(def, false, null) : lienzoRD(def, false, null, false); return IMGC[k].toDataURL(); } const id = `s:${cat}:${def.id}`; if (!IMGC[id] && !def.src) IMGC[id] = lienzoSimbolo(def); return IMGC[id] ? IMGC[id].toDataURL() : def.src; };

function lienzoEtiqueta(lineas, acento, grande, color) {
  const fs = (grande ? 18 : 13) * DPR, pad = 6 * DPR, lh = fs * 1.25, bar = acento ? 5 * DPR : 0;
  const t = mk(10, 10).getContext('2d');
  let w = 0;
  lineas.forEach((l, i) => { t.font = `${i === 0 ? 700 : 500} ${fs}px system-ui,sans-serif`; w = Math.max(w, t.measureText(l).width); });
  const c = mk(Math.ceil(w + pad * 2 + bar), Math.ceil(lineas.length * lh + pad * 1.2)), x = c.getContext('2d');
  const oscuro = !(color && lum(color) < 0.25);
  x.fillStyle = oscuro ? 'rgba(10,14,20,.84)' : 'rgba(245,245,245,.92)';
  x.beginPath(); x.roundRect ? x.roundRect(0, 0, c.width, c.height, 5 * DPR) : x.rect(0, 0, c.width, c.height); x.fill();
  if (acento) { x.fillStyle = acento; x.fillRect(0, 0, bar, c.height); }
  x.textBaseline = 'top';
  lineas.forEach((l, i) => {
    x.font = `${i === 0 ? 700 : 500} ${fs}px system-ui,sans-serif`;
    x.fillStyle = color || (i === 0 ? '#fff' : '#cfd8e3');
    x.fillText(l, bar + pad, pad * 0.6 + i * lh + fs * 0.08);
  });
  return c;
}
function hash(s) { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
function imgEtiqueta(lineas, acento, grande, color) {
  const id = 'l:' + hash(lineas.join('\n') + '|' + acento + '|' + grande + '|' + color);
  if (!IMGC[id]) IMGC[id] = lienzoEtiqueta(lineas, acento, grande, color);
  return registrar(id, IMGC[id]);
}
function imgFlecha(color) {
  const id = 'a:' + color;
  if (!IMGC[id]) {
    const s = 32 * DPR, c = mk(s, s), x = c.getContext('2d');
    x.beginPath(); x.moveTo(s / 2, s * 0.04); x.lineTo(s * 0.94, s * 0.9); x.lineTo(s / 2, s * 0.7); x.lineTo(s * 0.06, s * 0.9); x.closePath();
    x.fillStyle = color; x.fill(); x.lineWidth = 2 * DPR; x.strokeStyle = lum(color) > 0.8 ? '#333' : '#fff'; x.stroke();
    IMGC[id] = c;
  }
  return registrar(id, IMGC[id]);
}

/* ---------- mapa ---------- */
const IGN = (svc, layer, fmt) => `https://www.ign.es/wmts/${svc}?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=${layer}&STYLE=default&TILEMATRIXSET=GoogleMapsCompatible&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&FORMAT=${fmt}`;
const BASES = {
  hibrido: { nombre: 'Ortofoto con etiquetas', capas: ['b-pnoa', 'b-etq'] },
  orto: { nombre: 'Ortofoto sin etiquetas', capas: ['b-pnoa'] },
  ign: { nombre: 'Mapa topográfico IGN', capas: ['b-ign'] },
  osm: { nombre: 'OpenStreetMap', capas: ['b-osm'] },
  hoja: { nombre: 'Hoja en blanco (interiores y alzados)', capas: [] }
};
const baseMapa = () => { const b = LS.get('base', 'hibrido'); return BASES[b] && b !== 'hoja' ? b : 'hibrido'; };
S.base = S.plan.hoja ? 'hoja' : baseMapa();
// Hoja en blanco: cada plano tiene su dibujo sobre el mapa y su croquis en la hoja (f.hoja). Solo se ve el de la base elegida.
const enHoja = () => S.base === 'hoja';
const visibles = () => S.plan.features.filter(f => !!f.hoja === enHoja());
const supTxt = cs => enHoja() ? '' : ' · ' + fmtA(area(cs));   // en la hoja no hay escala: no se dan medidas
const vista = S.plan.vista;
const map = new maplibregl.Map({
  container: 'map',
  style: {
    version: 8,
    sources: {
      pnoa: { type: 'raster', tiles: [IGN('pnoa-ma', 'OI.OrthoimageCoverage', 'image/jpeg')], tileSize: 256, maxzoom: 20, attribution: 'PNOA © IGN · CNIG (CC BY 4.0)' },
      etq: { type: 'raster', tiles: [IGN('ign-base', 'IGNBaseOrto', 'image/png')], tileSize: 256, maxzoom: 20, attribution: 'IGN Base © IGN' },
      ign: { type: 'raster', tiles: [IGN('ign-base', 'IGNBaseTodo', 'image/jpeg')], tileSize: 256, maxzoom: 20, attribution: 'IGN Base © IGN' },
      osm: { type: 'raster', tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'], tileSize: 256, maxzoom: 19, attribution: '© OpenStreetMap' },
      dem: { type: 'raster-dem', tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'], tileSize: 256, maxzoom: 15, encoding: 'terrarium', attribution: 'Relieve: Terrain Tiles (AWS)' }
    },
    layers: [
      { id: 'fondo', type: 'background', paint: { 'background-color': '#0c1117' } },
      { id: 'b-pnoa', type: 'raster', source: 'pnoa' },
      { id: 'b-ign', type: 'raster', source: 'ign', layout: { visibility: 'none' } },
      { id: 'b-osm', type: 'raster', source: 'osm', layout: { visibility: 'none' } },
      { id: 'b-etq', type: 'raster', source: 'etq' }
    ]
  },
  center: vista ? vista.c : [-5.86, 43.36],
  zoom: vista ? vista.z : 9,
  bearing: vista ? vista.b : 0,
  maxPitch: 75,
  preserveDrawingBuffer: true,
  attributionControl: false
});
map.addControl(new maplibregl.ScaleControl({ unit: 'metric', maxWidth: 140 }), 'bottom-left');
map.addControl(new maplibregl.NavigationControl({ showZoom: false, visualizePitch: true }), 'top-right');
map.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-right');
let listo = false;
const vacio = () => ({ type: 'FeatureCollection', features: [] });
const P = (c, p) => ({ type: 'Feature', properties: p, geometry: { type: 'Point', coordinates: c } });
const L = (cs, p) => ({ type: 'Feature', properties: p, geometry: { type: 'LineString', coordinates: cs } });
const G = (r, p) => ({ type: 'Feature', properties: p, geometry: { type: 'Polygon', coordinates: r } });
const poner = (src, fs) => { const s = map.getSource(src); if (s) s.setData({ type: 'FeatureCollection', features: fs }); };

map.on('load', () => {
  map.addSource('grid', { type: 'geojson', data: vacio() });
  map.addLayer({ id: 'grid', type: 'line', source: 'grid', paint: { 'line-color': '#ffffff', 'line-opacity': 0.55, 'line-width': 1 } });
  ['f-zona', 'f-pol', 'f-lin', 'f-pt', 'sel', 'tmp', 'tmp-pt', 'trk', 'gps'].forEach(s => map.addSource(s, { type: 'geojson', data: vacio() }));
  map.addSource('hoja', { type: 'geojson', data: vacio() });
  map.addLayer({ id: 'hoja-fondo', type: 'background', layout: { visibility: 'none' }, paint: { 'background-color': '#ffffff' } });
  map.addLayer({ id: 'hoja-lin', type: 'line', source: 'hoja', layout: { visibility: 'none' }, paint: { 'line-color': '#c3d0dd', 'line-width': 1 } });
  map.addLayer({ id: 'zona-fill', type: 'fill', source: 'f-zona', filter: ['==', ['geometry-type'], 'Polygon'], paint: { 'fill-color': ['get', 'color'], 'fill-opacity': 0.2 } });
  map.addLayer({ id: 'zona-line', type: 'line', source: 'f-zona', filter: ['all', ['==', ['geometry-type'], 'Polygon'], ['!=', ['get', 'tipo'], 'conf']], paint: { 'line-color': ['get', 'color'], 'line-width': 3.5 } });
  map.addLayer({ id: 'zona-line-d', type: 'line', source: 'f-zona', filter: ['all', ['==', ['geometry-type'], 'Polygon'], ['==', ['get', 'tipo'], 'conf']], paint: { 'line-color': ['get', 'color'], 'line-width': 3.5, 'line-dasharray': [3, 1.5] } });
  map.addLayer({ id: 'zona-centro', type: 'circle', source: 'f-zona', filter: ['==', ['geometry-type'], 'Point'], paint: { 'circle-radius': 5, 'circle-color': ['get', 'color'], 'circle-stroke-color': '#fff', 'circle-stroke-width': 2 } });
  map.addLayer({ id: 'pol-fill', type: 'fill', source: 'f-pol', paint: { 'fill-color': ['get', 'color'], 'fill-opacity': 0.22 } });
  map.addLayer({ id: 'pol-line', type: 'line', source: 'f-pol', paint: { 'line-color': ['get', 'color'], 'line-width': 3 } });
  const LC = { 'line-cap': 'round', 'line-join': 'round' };
  const T = t => ['==', ['get', 'trazo'], t];
  map.addLayer({ id: 'lin-d-o', type: 'line', source: 'f-lin', filter: T('doble'), layout: LC, paint: { 'line-color': ['get', 'co'], 'line-width': ['get', 'wo'] } });
  map.addLayer({ id: 'lin-d-i', type: 'line', source: 'f-lin', filter: T('doble'), layout: LC, paint: { 'line-color': ['get', 'ci'], 'line-width': ['get', 'wi'] } });
  map.addLayer({ id: 'lin-halo', type: 'line', source: 'f-lin', filter: T('solid'), layout: LC, paint: { 'line-color': 'rgba(255,255,255,.55)', 'line-width': ['+', ['get', 'w'], 3] } });
  map.addLayer({ id: 'lin', type: 'line', source: 'f-lin', filter: T('solid'), layout: LC, paint: { 'line-color': ['get', 'color'], 'line-width': ['get', 'w'] } });
  map.addLayer({ id: 'lin-og', type: 'line', source: 'f-lin', filter: T('dash'), layout: { 'line-join': 'round' }, paint: { 'line-color': ['get', 'color'], 'line-width': ['get', 'w'], 'line-dasharray': [1.6, 1.1] } });
  map.addLayer({ id: 'lin-dd', type: 'line', source: 'f-lin', filter: T('dashdot'), layout: { 'line-join': 'round' }, paint: { 'line-color': ['get', 'color'], 'line-width': ['get', 'w'], 'line-dasharray': [4, 1.6, 0.7, 1.6] } });
  map.addLayer({ id: 'lin-ld', type: 'line', source: 'f-lin', filter: T('longdash'), layout: { 'line-join': 'round' }, paint: { 'line-color': ['get', 'color'], 'line-width': ['get', 'w'], 'line-dasharray': [3.5, 2.4] } });
  ESPACIOS.forEach(sp => map.addLayer({ id: 'ls-' + sp, type: 'symbol', source: 'f-lin', filter: ['==', ['get', 'sp'], sp], layout: { 'symbol-placement': 'line', 'symbol-spacing': sp, 'icon-image': ['get', 'img'], 'icon-offset': ['get', 'off'], 'icon-allow-overlap': true, 'icon-ignore-placement': true, 'icon-rotation-alignment': 'map', 'icon-keep-upright': false } }));
  map.addLayer({ id: 'sel-line', type: 'line', source: 'sel', filter: ['!=', ['geometry-type'], 'Point'], layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#00e5ff', 'line-width': 12, 'line-opacity': 0.45 } });
  map.addLayer({ id: 'sel-pt', type: 'circle', source: 'sel', filter: ['==', ['geometry-type'], 'Point'], paint: { 'circle-radius': ['get', 'r'], 'circle-color': 'rgba(0,229,255,.15)', 'circle-stroke-color': '#00e5ff', 'circle-stroke-width': 3 } });
  const simb = { 'icon-image': ['get', 'img'], 'icon-allow-overlap': true, 'icon-ignore-placement': true };
  map.addLayer({ id: 'pt-arrow', type: 'symbol', source: 'f-pt', filter: ['==', ['get', 'k'], 'arrow'], layout: Object.assign({}, simb, { 'icon-rotate': ['get', 'rot'], 'icon-rotation-alignment': 'map', 'icon-size': ['get', 'size'] }) });
  map.addLayer({ id: 'pt-zlab', type: 'symbol', source: 'f-pt', filter: ['==', ['get', 'k'], 'zlab'], layout: Object.assign({}, simb, { 'icon-anchor': 'bottom' }) });
  map.addLayer({ id: 'pt-plab', type: 'symbol', source: 'f-pt', filter: ['==', ['get', 'k'], 'plab'], layout: simb });
  map.addLayer({ id: 'pt-sym', type: 'symbol', source: 'f-pt', filter: ['in', ['get', 'k'], ['literal', ['sym', 'txt']]], layout: Object.assign({}, simb, { 'icon-rotate': ['get', 'rot'], 'icon-size': ['get', 'size'] }) });
  map.addLayer({ id: 'pt-lab', type: 'symbol', source: 'f-pt', filter: ['==', ['get', 'k'], 'lab'], layout: Object.assign({}, simb, { 'icon-anchor': 'top', 'icon-offset': ['get', 'off'] }) });
  map.addLayer({ id: 'tmp-fill', type: 'fill', source: 'tmp', filter: ['==', ['geometry-type'], 'Polygon'], paint: { 'fill-color': ['get', 'color'], 'fill-opacity': 0.18 } });
  map.addLayer({ id: 'tmp-line', type: 'line', source: 'tmp', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': ['get', 'color'], 'line-width': ['get', 'w'], 'line-dasharray': [2, 1.2] } });
  map.addLayer({ id: 'tmp-vert', type: 'circle', source: 'tmp-pt', filter: ['==', ['get', 'k'], 'v'], paint: { 'circle-radius': 6, 'circle-color': '#fff', 'circle-stroke-color': ['get', 'color'], 'circle-stroke-width': 3 } });
  map.addLayer({ id: 'tmp-lab', type: 'symbol', source: 'tmp-pt', filter: ['==', ['get', 'k'], 'lab'], layout: simb });
  map.addLayer({ id: 'trk-halo', type: 'line', source: 'trk', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': 'rgba(0,0,0,.5)', 'line-width': 7 } });
  map.addLayer({ id: 'trk', type: 'line', source: 'trk', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#00e5ff', 'line-width': 4 } });
  map.addLayer({ id: 'gps-acc', type: 'fill', source: 'gps', filter: ['==', ['geometry-type'], 'Polygon'], paint: { 'fill-color': '#2196f3', 'fill-opacity': 0.15, 'fill-outline-color': '#2196f3' } });
  map.addLayer({ id: 'gps-dot', type: 'circle', source: 'gps', filter: ['==', ['geometry-type'], 'Point'], paint: { 'circle-radius': 8, 'circle-color': '#2196f3', 'circle-stroke-color': '#fff', 'circle-stroke-width': 3 } });
  listo = true;
  aplicarBase(); S.wms.forEach(anadirWMSCapa);
  if (vista && vista.p) map.setPitch(vista.p);
  render(); ui();
});
map.on('error', e => {
  const u = e && e.error && String(e.error.message || '');
  if (/ign\.es|tile/i.test(u) && !map._avisoTeselas) { map._avisoTeselas = true; toast('Algunas teselas no cargan. Prueba otro mapa base.'); }
});

const vistaActual = () => ({ c: map.getCenter().toArray(), z: map.getZoom(), b: map.getBearing(), p: map.getPitch() });
const irVista = v => map.jumpTo({ center: v.c, zoom: v.z, bearing: v.b, pitch: v.p });
function soltarHoja() { map.setMaxBounds(null); map.setMinZoom(0); map.setMaxZoom(22); }
function aplicarBase() {
  const h = enHoja();
  ['b-pnoa', 'b-etq', 'b-ign', 'b-osm'].forEach(l => map.setLayoutProperty(l, 'visibility', BASES[S.base].capas.includes(l) ? 'visible' : 'none'));
  ['hoja-fondo', 'hoja-lin'].forEach(l => map.setLayoutProperty(l, 'visibility', h ? 'visible' : 'none'));
  ['trk-halo', 'trk', 'gps-acc', 'gps-dot'].forEach(l => map.setLayoutProperty(l, 'visibility', h ? 'none' : 'visible'));
  document.body.classList.toggle('hoja', h);
  [map.dragRotate, map.touchPitch].forEach(m => h ? m.disable() : m.enable());
  h ? map.touchZoomRotate.disableRotation() : map.touchZoomRotate.enableRotation();
  if (h) {
    // la cuadrícula tiene tamaño fijo y la vista no puede salirse de ella, para no perder el croquis
    const [x, y] = S.plan.cHoja || (S.plan.cHoja = map.getCenter().toArray()), kx = 1 / (111320 * Math.cos(rad(y))), ky = 1 / 110574, M = 500, cs = [];
    for (let i = -M; i <= M; i += 5) { cs.push([[x + i * kx, y - M * ky], [x + i * kx, y + M * ky]], [[x - M * kx, y + i * ky], [x + M * kx, y + i * ky]]); }
    poner('hoja', cs.map(l => L(l, {})));
    map.setMinZoom(17.5); map.setMaxBounds([[x - M * kx, y - M * ky], [x + M * kx, y + M * ky]]);
  } else soltarHoja();
}
function ponerBase(v) {
  if (v === S.base) return;
  if (S.dibujo) cancelarDibujo();
  if (S.medida) { S.medida = null; pintarTemp(); panelMedida(); }
  seleccionar(null);
  if (v === 'hoja') {
    if (V.on) ponerViento(false);
    if (S.tresD) { S.tresD = false; map.setTerrain(null); }
    if (S.herr === 'zona') ponerHerr(null);
    $('#coordpanel').classList.add('hidden');
    S.plan.vistaMapa = vistaActual(); S.plan.hoja = true; S.base = v; S.hist = []; S.redo = [];
    irVista(S.plan.vistaHoja || { c: S.plan.vistaMapa.c, z: 19, b: 0, p: 0 });
    toast('Hoja en blanco: dibuja aquí el edificio o el interior. El plano del mapa se conserva');
  } else {
    if (enHoja()) { S.plan.vistaHoja = vistaActual(); S.plan.hoja = false; S.hist = []; S.redo = []; soltarHoja(); if (S.plan.vistaMapa) irVista(S.plan.vistaMapa); }
    S.base = v; LS.set('base', v);
  }
  aplicarBase(); render(); guardar(); ui();
}

/* ---------- pintar ---------- */
function render() {
  if (!listo) return;
  const pol = [], lin = [], pt = [], zon = [];
  for (const f of visibles()) {
    if (f.t === 'zona') {
      zon.push(G([circulo(f.c, f.r, 96)], { fid: f.id, color: f.color, tipo: f.tipo }));
      zon.push(P(f.c, { fid: f.id, color: f.color }));
      const lineas = [`⚠ ${TIPOZ[f.tipo] || 'Zona'} · ${fmtD(f.r)}`]; if (f.titulo) lineas.push(f.titulo);
      pt.push(P([f.c[0], f.c[1] + f.r / 110540], { fid: f.id, k: 'zlab', img: imgEtiqueta(lineas, f.color, false) }));
      continue;
    }
    if (f.t === 'sym') {
      const d = findSym(f.cat, f.sid), sz = f.size || 1;
      pt.push(P(f.c, { fid: f.id, k: 'sym', img: imgSimbolo(f.cat, d, f), rot: f.rot || 0, size: (d.gom || d.rd ? 0.85 : d.src ? 1.35 : 0.72) * (d.escala || 1) * sz }));
      if (f.etq) pt.push(P(f.c, { fid: f.id, k: 'lab', img: imgEtiqueta(f.etq.split('\n'), null, false), off: [0, 25 * sz] }));
    } else if (f.t === 'txt') {
      pt.push(P(f.c, { fid: f.id, k: 'txt', img: imgEtiqueta(f.txt.split('\n'), null, true, f.color), rot: 0, size: f.size || 1 }));
    } else if (f.t === 'lin') {
      const E = EST[f.estilo] || EST.normal;
      let trazo = E.trazo; if (f.og && trazo === 'solid') trazo = 'dash';
      const pr = { fid: f.id, color: f.color, w: E.w || f.w, trazo, sp: E.sym ? E.sym.sp : 0, img: E.sym ? imgLinea(E.sym.k, f.color, f.og) : '', off: [0, (E.sym && E.sym.off) || 0] };
      if (trazo === 'doble') Object.assign(pr, { co: f.color, ci: '#ffffff', wo: f.w + 5, wi: Math.max(2, f.w - 1) });
      if (trazo === 'banda') Object.assign(pr, { trazo: 'doble', co: NEGRO, ci: 'rgba(255,255,255,.55)', wo: 20, wi: 15 });
      lin.push(L(f.cs, pr));
      const conFlecha = f.flecha || E.flecha;
      if (conFlecha && f.cs.length > 1) {
        const n = f.cs.length, a = f.cs[n - 1];
        let b = f.cs[n - 2];
        if (f.modo === 'free') { for (let i = n - 2; i >= 0; i--) { b = f.cs[i]; if (dist(b, a) > 3 * f.w * metrosPx()) break; } }
        pt.push(P(a, { fid: f.id, k: 'arrow', img: imgFlecha(f.color), rot: rumbo(b, a), size: Math.min(1.5, Math.max(0.7, (trazo === 'doble' ? f.w + 4 : f.w) / 5)) }));
      }
      if (E.inicio && f.cs.length > 1) pt.push(P(f.cs[0], { fid: f.id, k: 'arrow', img: imgLinea('bar', f.color, f.og), rot: rumbo(f.cs[0], f.cs[1]) + 90, size: Math.max(0.8, f.w / 4) }));
    } else if (f.t === 'pol') {
      pol.push(G([[...f.cs, f.cs[0]]], { fid: f.id, color: f.color }));
      const lineas = [`${f.nombre || 'Sector'}${supTxt(f.cs)}`];
      if (f.medios) lineas.push(...f.medios.split('\n').filter(Boolean));
      pt.push(P(centro(f.cs), { fid: f.id, k: 'plab', img: imgEtiqueta(lineas, f.color, false) }));
    }
  }
  poner('f-pol', pol); poner('f-lin', lin); poner('f-pt', pt); poner('f-zona', zon);
  pintarSel(); pintarTemp(); pintarRejilla(); mandoVivo();
}
const metrosPx = () => 40075016.686 * Math.cos(rad(map.getCenter().lat)) / (512 * 2 ** map.getZoom());

function pintarSel() {
  if (!listo) return;
  const f = S.sel && feat(S.sel);
  if (!f) return poner('sel', []);
  if (f.t === 'sym' || f.t === 'txt') poner('sel', [P(f.c, { r: 28 * (f.size || 1) })]);
  else if (f.t === 'lin') poner('sel', [L(f.cs, {})]);
  else if (f.t === 'zona') poner('sel', [L(circulo(f.c, f.r, 96), {})]);
  else poner('sel', [L([...f.cs, f.cs[0]], {})]);
}

function pintarTemp() {
  if (!listo) return;
  const ln = [], pts = [];
  const d = S.dibujo;
  if (d && d.pts.length) {
    const pr = { color: S.color, w: d.tipo === 'pol' ? 3 : S.grosor };
    if (d.tipo === 'pol' && d.pts.length > 2) ln.push(G([[...d.pts, d.pts[0]]], pr));
    if (d.pts.length > 1) ln.push(L(d.tipo === 'pol' && d.pts.length > 2 ? [...d.pts, d.pts[0]] : d.pts, pr));
    d.pts.forEach(c => pts.push(P(c, { k: 'v', color: S.color })));
  }
  if (trazo && trazo.pts.length > 1) ln.push(L(trazo.pts, { color: S.color, w: S.grosor }));
  const m = S.medida;
  if (m && m.pts.length) {
    const pr = { color: '#ffeb3b', w: 3 };
    if (m.tipo === 'area' && m.pts.length > 2) { ln.push(G([[...m.pts, m.pts[0]]], pr)); ln.push(L([...m.pts, m.pts[0]], pr)); }
    else if (m.pts.length > 1) ln.push(L(m.pts, pr));
    m.pts.forEach(c => pts.push(P(c, { k: 'v', color: '#ffeb3b' })));
    if (m.tipo === 'dist') for (let i = 1; i < m.pts.length; i++) {
      const a = m.pts[i - 1], b = m.pts[i];
      pts.push(P([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], { k: 'lab', img: imgEtiqueta([fmtD(dist(a, b))], null, false) }));
    }
  }
  poner('tmp', ln); poner('tmp-pt', pts);
}

function pintarRejilla() {
  if (!listo) return;
  if (!S.rejilla || enHoja()) { S.paso = 0; return poner('grid', []); }
  const b = map.getBounds();
  const esq = [b.getSouthWest(), b.getNorthEast(), b.getNorthWest(), b.getSouthEast()].map(p => UTM.fwd(p.lng, p.lat));
  const xs = esq.map(e => e[0]), ys = esq.map(e => e[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const span = Math.max(x1 - x0, y1 - y0);
  const paso = [100, 200, 500, 1000, 2000, 5000, 10000, 20000, 50000].find(p => span / p <= 14) || 100000;
  S.paso = paso;
  const fs = [], n = 12;
  for (let x = Math.ceil(x0 / paso) * paso; x <= x1; x += paso) {
    const cs = []; for (let i = 0; i <= n; i++) cs.push(UTM.inv(x, y0 + (y1 - y0) * i / n)); fs.push(L(cs, {}));
  }
  for (let y = Math.ceil(y0 / paso) * paso; y <= y1; y += paso) {
    const cs = []; for (let i = 0; i <= n; i++) cs.push(UTM.inv(x0 + (x1 - x0) * i / n, y)); fs.push(L(cs, {}));
  }
  poner('grid', fs);
}
map.on('moveend', () => { pintarRejilla(); guardar(); });

/* ---------- interfaz ---------- */
function construirCategorias() {
  const c = CAT[S.catalogo];
  if (S.categoria >= c.categorias.length) S.categoria = 0;
  $('#cats').innerHTML = c.categorias.map((g, i) => `<button class="chip ${i === S.categoria ? 'on' : ''}" data-c="${i}">${esc(g.nombre)}</button>`).join('');
  construirSimbolos();
}
function construirSimbolos() {
  const g = CAT[S.catalogo].categorias[S.categoria];
  $('#syms').innerHTML = g.simbolos.map(s => {
    const on = S.simbolo && S.simbolo.cat === S.catalogo && S.simbolo.id === s.id;
    return `<button class="sym ${on ? 'on' : ''}" data-s="${esc(s.id)}" title="${esc(s.nombre)}" aria-label="${esc(s.nombre)}"><img alt="" src="${urlSimbolo(S.catalogo, s)}"></button>`;
  }).join('');
  marcarDesborde();
}
$('#cats').onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; S.categoria = +b.dataset.c; construirCategorias(); };
$('#syms').onclick = e => {
  const b = e.target.closest('[data-s]'); if (!b) return;
  const id = b.dataset.s;
  if (S.simbolo && S.simbolo.cat === S.catalogo && S.simbolo.id === id) { S.simbolo = null; ponerHerr(null); }
  else {
    ponerModo('lapiz'); ponerHerr('sym'); S.simbolo = { cat: S.catalogo, id };
    toast(`Toca el mapa para colocar «${findSym(S.catalogo, id).nombre}»`);
  }
  construirSimbolos(); ui();
};
$('#topFold').onclick = () => $('#top').classList.toggle('fold');
// la barra superior puede ocupar 1, 2 o 3 filas según el ancho: los paneles laterales se colocan justo debajo
// si una fila de categorías o de símbolos no cabe, se difumina el borde que tiene más contenido (se desliza con el dedo)
function marcarDesborde() {
  for (const el of [$('#cats'), $('#syms')]) {
    el.classList.toggle('masDer', el.scrollLeft + el.clientWidth < el.scrollWidth - 2);
    el.classList.toggle('masIzq', el.scrollLeft > 2);
  }
}
$('#cats').addEventListener('scroll', marcarDesborde, { passive: true });
$('#syms').addEventListener('scroll', marcarDesborde, { passive: true });
new ResizeObserver(() => {
  document.documentElement.style.setProperty('--topH', Math.round($('#top').getBoundingClientRect().bottom + 8) + 'px');
  marcarDesborde();
}).observe($('#top'));

$('#catBtn').onclick = e => {
  popover(e.currentTarget, Object.entries(CAT).map(([k, c]) =>
    `<button class="it ${k === S.catalogo ? 'on' : ''}" data-v="${k}"><b>${esc(c.nombre)}</b><span style="color:var(--mute);font-size:12px">${esc(c.largo)}${c.provisional ? ' · provisional' : ''}</span></button>`).join(''),
  v => { S.catalogo = v; S.categoria = 0; LS.set('catalogo', v); if (!estilosDe(v).some(([k]) => k === S.estilo)) S.estilo = 'normal'; if (S.herr === 'sym') { S.simbolo = null; ponerHerr(null); } construirCategorias(); ui(); });
};

function ponerModo(m) {
  S.modo = m;
  if (m === 'mano') { S.herr = null; S.simbolo = null; cancelarDibujo(); map.dragPan.enable(); map.doubleClickZoom.enable(); construirSimbolos(); }
  else { seleccionar(null); map.doubleClickZoom.disable(); }
  ui();
}
function ponerHerr(h) {
  if (S.dibujo && S.dibujo.tipo !== h) cancelarDibujo();
  S.herr = h;
  if (h !== 'sym') { S.simbolo = null; construirSimbolos(); }
  if (h === 'free') map.dragPan.disable(); else map.dragPan.enable();
  if (h === 'seg') toast('Toca puntos en el mapa y pulsa Terminar');
  if (h === 'pol') toast('Toca los vértices del sector y pulsa Terminar');
  if (h === 'txt') toast('Toca el mapa donde quieras el texto');
  if (h === 'zona') toast('Toca el centro de la zona');
  if (h === 'free') toast('Dibuja con un dedo. Con dos dedos mueves el mapa');
  ui();
}
$('#bMano').onclick = () => ponerModo('mano');
$('#bLapiz').onclick = () => ponerModo('lapiz');
$('#bUndo').onclick = deshacer;
$('#bRedo').onclick = rehacer;
$('#right').onclick = e => {
  const b = e.target.closest('[data-h]'); if (!b) return;
  ponerHerr(S.herr === b.dataset.h ? null : b.dataset.h);
};
$('#bColor').onclick = e => popover(e.currentTarget, `<div class="row">${PALETA.map(c => `<button data-v="${c}" class="${c === S.color ? 'on' : ''}" style="background:${c}" aria-label="${c}"></button>`).join('')}</div>`, v => { S.color = v; ui(); pintarTemp(); });
$('#bGrosor').onclick = e => popover(e.currentTarget, GROSORES.map(g => `<button class="it ${g === S.grosor ? 'on' : ''}" data-v="${g}"><span style="display:block;width:70px;height:${g}px;background:var(--ink);border-radius:4px"></span>${g} px</button>`).join(''), v => { S.grosor = +v; ui(); });
$('#bFlecha').onclick = () => { S.flecha = !S.flecha; ui(); toast(S.flecha ? 'Las líneas acabarán en flecha' : 'Líneas sin flecha'); };
$('#bOG').onclick = () => { S.og = !S.og; ui(); toast(S.og ? 'Previsto (OG): lo que dibujes saldrá discontinuo' : 'Situación actual (SITAC): trazo continuo'); };
function listaEstilos(act, cat) { return `<div style="max-height:min(70vh,520px);overflow-y:auto;display:flex;flex-direction:column;gap:2px">${estilosDe(cat).map(([k, v]) => `<button class="it ${k === act ? 'on' : ''}" data-v="${k}">${esc(v.n)}</button>`).join('')}</div>`; }
$('#bEstilo').onclick = e => popover(e.currentTarget, listaEstilos(S.estilo, S.catalogo), v => {
  S.estilo = v; const pre = EST[v].pre || {}; if (pre.color) S.color = pre.color; if (pre.w) S.grosor = pre.w; if (v !== 'normal') S.flecha = false;
  ui(); if (S.herr !== 'seg' && S.herr !== 'free') ponerHerr('seg'); toast(`${EST[v].n}: dibuja la línea`);
});

function ui() {
  document.body.classList.toggle('lapiz', S.modo === 'lapiz');
  $('#bMano').classList.toggle('on', S.modo === 'mano');
  $('#bLapiz').classList.toggle('on', S.modo === 'lapiz');
  document.querySelectorAll('#right [data-h]').forEach(b => b.classList.toggle('on', S.herr === b.dataset.h));
  $('#bColor .swatch').style.background = S.color;
  $('#bGrosor .grosor').style.height = Math.min(S.grosor, 10) + 'px';
  $('#bFlecha').classList.toggle('on', S.flecha);
  $('#bOG').classList.toggle('on', S.og);
  $('#bEstilo').classList.toggle('on', S.estilo !== 'normal');
  $('#bUndo').style.opacity = S.hist.length ? 1 : 0.45;
  $('#bRedo').style.opacity = S.redo.length ? 1 : 0.45;
  $('#b3d').classList.toggle('on', S.tresD);
  $('#bGps').classList.toggle('on', S.watch != null);
  $('#bMedir').classList.toggle('on', !!S.medida);
  $('#bViento').classList.toggle('on', typeof V !== 'undefined' && V.on);
  const c = CAT[S.catalogo];
  $('#catBtn').innerHTML = `${esc(c.nombre)}${c.provisional ? '<small>provisional</small>' : ''}`;
  $('#planTit').textContent = S.plan.titulo || 'Plano táctico';
  $('#planSit').textContent = `${enHoja() ? 'Hoja · ' : ''}Situación ${S.plan.sitac}${S.plan.lugar ? ' · ' + S.plan.lugar : ''}`;
}

/* ---------- selección y edición ---------- */
function seleccionar(id) { S.sel = id; pintarSel(); panelSel(); }
function tocado(pt) {
  const capas = ['pt-sym', 'pt-arrow', 'pt-lab', 'pt-zlab', 'pt-plab', 'zona-centro', 'lin', 'lin-og', 'lin-dd', 'lin-ld', 'lin-d-o', ...ESPACIOS.map(sp => 'ls-' + sp), 'pol-line', 'zona-line', 'zona-line-d', 'pol-fill', 'zona-fill'];
  const fs = map.queryRenderedFeatures([[pt.x - 14, pt.y - 14], [pt.x + 14, pt.y + 14]], { layers: capas });
  return fs.length ? fs[0].properties.fid : null;
}
function panelSel() {
  const el = $('#selpanel'), f = S.sel && feat(S.sel);
  if (!f) { el.classList.add('hidden'); return; }
  const B = (a, i, t, cls) => `<button class="btn ${cls || ''}" data-a="${a}">${ico(i)}${t}</button>`;
  let h = '';
  if (f.t === 'sym') { const d = findSym(f.cat, f.sid); const gr = d.gom || d.rd; h = `<span class="tit">${esc(d.nombre)}</span>${gr && gr.ed ? B('ti', 'text', 'Texto') : ''}${gr ? B('og', 'pencil', 'Previsto', f.og ? 'on' : '') : ''}${d.rd && d.rd.ext ? B('ext', 'zona', 'Externo', f.ext ? 'on' : '') : ''}${B('rotl', 'rotl', '')}${B('rotr', 'rotr', '')}${B('menos', 'minus', '')}${B('mas', 'plus', '')}${B('etq', 'tag', 'Etiqueta')}`; }
  else if (f.t === 'txt') h = `<span class="tit">Texto</span>${B('txt', 'edit', 'Editar')}${B('menos', 'minus', '')}${B('mas', 'plus', '')}`;
  else if (f.t === 'lin' && f.modo === 'trk') h = `<span class="tit">${esc(f.nombre || 'Track')} · ${fmtD(largo(f.cs))}</span>${B('gpx', 'share', 'GPX')}${B('color', 'edit', 'Color')}`;
  else if (f.t === 'lin') h = `<span class="tit">${esc(ESTILOS[f.estilo] || ESTILOS.normal)}${f.flecha ? ' · flecha' : ''}${enHoja() ? '' : ' · ' + fmtD(largo(f.cs))}</span>${B('color', 'edit', 'Color')}${B('estilo', 'line', 'Estilo')}${B('og', 'pencil', 'Previsto', f.og ? 'on' : '')}${B('wmenos', 'minus', '')}${B('wmas', 'plus', '')}${(EST[f.estilo] || EST.normal).trazo !== 'none' && !(EST[f.estilo] || {}).flecha ? B('flecha', 'arrow', 'Flecha', f.flecha ? 'on' : '') : ''}`;
  else if (f.t === 'zona') h = `<span class="tit">${esc(TIPOZ[f.tipo] || 'Zona')} · radio ${fmtD(f.r)} · ${fmtA(Math.PI * f.r * f.r)}</span>${B('zona', 'edit', 'Editar zona')}`;
  else h = `<span class="tit">${esc(f.nombre || 'Sector')}${supTxt(f.cs)}</span>${B('sector', 'edit', 'Editar sector')}`;
  el.innerHTML = h + B('borrar', 'trash', 'Borrar', 'pri') + B('cerrar', 'x', '');
  el.classList.remove('hidden');
}
$('#selpanel').onclick = async e => {
  const b = e.target.closest('[data-a]'); if (!b) return;
  const f = feat(S.sel); if (!f) return;
  const a = b.dataset.a;
  if (a === 'cerrar') return seleccionar(null);
  if (a === 'borrar') { commit(); S.plan.features = S.plan.features.filter(x => x.id !== f.id); seleccionar(null); return cambiado(); }
  if (a === 'rotl' || a === 'rotr') { commit(); f.rot = ((f.rot || 0) + (a === 'rotl' ? -15 : 15) + 360) % 360; }
  if (a === 'menos' || a === 'mas') { commit(); f.size = Math.min(2.5, Math.max(0.5, (f.size || 1) + (a === 'mas' ? 0.25 : -0.25))); }
  if (a === 'wmenos' || a === 'wmas') { commit(); f.w = Math.min(16, Math.max(2, f.w + (a === 'wmas' ? 2 : -2))); }
  if (a === 'flecha') { commit(); f.flecha = !f.flecha; }
  if (a === 'og') { commit(); f.og = !f.og; }
  if (a === 'ext') { commit(); f.ext = !f.ext; }
  if (a === 'estilo') return popover(b, listaEstilos(f.estilo || 'normal', f.cat || S.catalogo), v => { commit(); f.estilo = v; const pre = EST[v].pre || {}; if (pre.color) f.color = pre.color; if (pre.w) f.w = pre.w; if (v !== 'normal') f.flecha = false; cambiado(); panelSel(); });
  if (a === 'ti') {
    const d = findSym(f.cat, f.sid);
    if (esPersonas(d)) { const ti = await dlgPersonas(f.ti); if (!ti) return; commit(); f.ti = ti; cambiado(); return panelSel(); }
    const r = await modal({ titulo: 'Texto del símbolo', cuerpo: `<label>${esc((d.gom && d.gom.lab) || 'Texto dentro del símbolo')}<input type="text" name="ti" value="${esc(f.ti != null ? f.ti : ((d.gom || d.rd).t || ''))}" maxlength="24"></label><p class="nota"${d.gom && d.gom.lab ? ' hidden' : ''}>Por ejemplo, el indicativo del medio (BUP, B1 Valdés, FF Zona N) o el número de personas.</p>`, botones: [{ t: 'Cancelar', v: 'cancel' }, { t: 'Guardar', v: 'ok', cls: 'pri' }] });
    if (r.v !== 'ok') return;
    commit(); f.ti = r.data.ti.trim();
  }
  if (a === 'gpx') return entregar(new Blob([aGPX(f)], { type: 'application/gpx+xml' }), nombreFichero('gpx').replace('.gpx', '_track.gpx'));
  if (a === 'color') return popover(b, `<div class="row">${PALETA.map(c => `<button data-v="${c}" class="${c === f.color ? 'on' : ''}" style="background:${c}"></button>`).join('')}</div>`, v => { commit(); f.color = v; cambiado(); });
  if (a === 'etq') {
    const r = await modal({ titulo: 'Etiqueta del símbolo', cuerpo: `<label>Indicativo, dotación o nota<textarea name="etq" rows="2" placeholder="B1 Valdés · 5 efectivos">${esc(f.etq || '')}</textarea></label>`, botones: [{ t: 'Cancelar', v: 'cancel' }, { t: 'Guardar', v: 'ok', cls: 'pri' }] });
    if (r.v !== 'ok') return;
    commit(); f.etq = r.data.etq.trim();
  }
  if (a === 'txt') { const d = await dlgTexto(f); if (!d) return; commit(); Object.assign(f, d); }
  if (a === 'sector') { const d = await dlgSector(f); if (!d) return; commit(); Object.assign(f, d); }
  if (a === 'zona') { const d = await dlgZona(f); if (!d) return; commit(); Object.assign(f, d); }
  cambiado(); panelSel();
};

// Personas (GOM): número + letra de triaje + letra de ubicación + «?» si es dudoso. Ej.: 1RX = 1 rojo atrapado
const TRIAJE = [['', 'Sin triaje'], ['N', 'Negro'], ['R', 'Rojo'], ['A', 'Amarillo'], ['V', 'Verde']];
const UBICA = [['', 'Sin indicar'], ['X', 'Atrapados'], ['C', 'Confinados'], ['E', 'Evacuados'], ['D', 'Desaparecidos'], ['I', 'Implicados (no víctimas)']];
const esPersonas = d => !!(d && d.gom && d.gom.f === 'personas');
const RE_PERSONAS = /^(\d*) ?([NRAV]?) ?([XCEDI]?)(\??)$/;
async function dlgPersonas(ti) {
  const m = String(ti || '').match(RE_PERSONAS) || [], op = (l, v) => l.map(([k, t]) => `<option value="${k}" ${k === (v || '') ? 'selected' : ''}>${k ? k + ' · ' : ''}${t}</option>`).join('');
  const r = await modal({
    titulo: 'Personas',
    cuerpo: `<label>Número<input type="number" name="n" inputmode="numeric" value="${m[1] || 1}"></label>
      <div class="grid2"><label>Triaje<select name="tri">${op(TRIAJE, m[2])}</select></label><label>Ubicación<select name="ubi">${op(UBICA, m[3])}</select></label></div>
      <label class="chk"><input type="checkbox" name="duda" ${m[4] ? 'checked' : ''}>Dato sin confirmar (?)</label>`,
    botones: [{ t: 'Cancelar', v: 'cancel' }, { t: 'Guardar', v: 'ok', cls: 'pri' }]
  });
  if (r.v !== 'ok') return null;
  return [Math.min(999, Math.max(1, parseInt(r.data.n, 10) || 1)), r.data.tri, r.data.ubi].filter(Boolean).join(' ') + (r.data.duda ? '?' : '');
}

async function dlgSector(f) {
  const n = visibles().filter(x => x.t === 'pol').length + 1;
  const r = await modal({
    titulo: f ? 'Editar sector' : 'Nuevo sector',
    cuerpo: `<label>Nombre<input type="text" name="nombre" value="${esc(f ? f.nombre : 'S' + n)}"></label>
      <label>Medios y misión<textarea name="medios" rows="3" placeholder="B1 Valdés + BRIF · ataque directo flanco derecho">${esc(f ? f.medios : '')}</textarea></label>
      <div><div class="nota" style="margin-bottom:6px">Color</div>${swatches('color', f ? f.color : S.color)}</div>`,
    botones: [{ t: 'Cancelar', v: 'cancel' }, { t: 'Guardar', v: 'ok', cls: 'pri' }]
  });
  if (r.v !== 'ok') return null;
  return { nombre: (r.data.nombre || '').trim() || 'S' + n, medios: (r.data.medios || '').trim(), color: r.data.color || S.color };
}
// Estilos de línea por catálogo. trazo: solid | dash | dashdot | longdash | doble | banda | none. sym: icono repetido a lo largo (k, separación px, desplazamiento).
const ROJO_RD = '#ff1a1a', NEGRO = '#111111', CIAN = '#00aeef';
const EST = {
  normal: { n: 'Línea / acción', cat: '*', trazo: 'solid' },
  defensiva: { n: 'Línea defensiva', cat: 'gom', trazo: 'solid', w: 2.5, sym: { k: 'tri', sp: 24, off: -9 }, pre: { color: GOMC.rojo } },
  'aerea-h': { n: 'Descarga de helicóptero', cat: 'gom rd38', trazo: 'none', sym: { k: 'ring', sp: 13 }, pre: { color: CIAN } },
  'aerea-a': { n: 'Descarga de avión', cat: 'gom rd38', trazo: 'none', sym: { k: 'ell', sp: 19 }, pre: { color: CIAN } },
  'aerea-r': { n: 'Descarga de avión con retardante', cat: 'gom rd38', trazo: 'none', sym: { k: 'ellx', sp: 19 }, pre: { color: CIAN } },
  'per-act': { n: 'Perímetro activo', cat: 'rd38', trazo: 'solid', pre: { color: ROJO_RD, w: 3 } },
  'per-est': { n: 'Perímetro estabilizado', cat: 'rd38', trazo: 'solid', sym: { k: 'tick', sp: 16 }, pre: { color: ROJO_RD, w: 3 } },
  'per-pot': { n: 'Perímetro potencial', cat: 'rd38', trazo: 'dash', pre: { color: ROJO_RD, w: 3 } },
  manual: { n: 'Línea manual', cat: 'rd38', trazo: 'solid', w: 2.5, sym: { k: 'tri', sp: 15, off: -5 }, pre: { color: NEGRO } },
  mecanizada: { n: 'Línea mecanizada', cat: 'rd38', trazo: 'solid', w: 2, sym: { k: 'x', sp: 10 }, flecha: true, pre: { color: NEGRO, w: 3 } },
  ataque: { n: 'Ataque directo', cat: 'rd38', trazo: 'solid', flecha: true, inicio: true, pre: { color: NEGRO, w: 4 } },
  'fuego-tec': { n: 'Fuego técnico', cat: 'rd38', trazo: 'none', sym: { k: 'zig', sp: 14 }, pre: { color: NEGRO } },
  eje: { n: 'Eje principal de propagación', cat: 'rd38', trazo: 'doble', flecha: true, pre: { color: ROJO_RD, w: 5 } },
  'carrera-p': { n: 'Carrera principal', cat: 'rd38', trazo: 'solid', flecha: true, pre: { color: ROJO_RD, w: 9 } },
  'carrera-s': { n: 'Carrera secundaria', cat: 'rd38', trazo: 'solid', flecha: true, pre: { color: ROJO_RD, w: 4 } },
  oportunidad: { n: 'Zona de oportunidad', cat: 'rd38', trazo: 'banda', sym: { k: 'zx', sp: 12 }, pre: { color: '#7cc243' } },
  critica: { n: 'Zona crítica', cat: 'rd38', trazo: 'banda', sym: { k: 'zv', sp: 13 }, pre: { color: ROJO_RD } },
  electrica: { n: 'Línea eléctrica', cat: 'rd38', trazo: 'longdash', sym: { k: 'x', sp: 22 }, pre: { color: NEGRO, w: 4 } },
  preventiva: { n: 'Infraestructura preventiva', cat: 'rd38', trazo: 'none', sym: { k: 'chev', sp: 9 }, pre: { color: NEGRO } },
  via: { n: 'Vía de comunicación', cat: 'rd38', trazo: 'doble', pre: { color: NEGRO, w: 3 } },
  cresta: { n: 'Cresta', cat: 'rd38', trazo: 'dashdot', pre: { color: NEGRO, w: 3 } },
  vaguada: { n: 'Vaguada', cat: 'rd38', trazo: 'longdash', pre: { color: CIAN, w: 3 } }
};
const ESTILOS = Object.fromEntries(Object.entries(EST).map(([k, v]) => [k, v.n]));
const estilosDe = cat => Object.entries(EST).filter(([, v]) => v.cat === '*' || v.cat.split(' ').includes(cat));
const ESPACIOS = [...new Set(Object.values(EST).filter(v => v.sym).map(v => v.sym.sp))];
function imgLinea(k, color, og) {
  const id = `li:${k}:${color}:${og ? 1 : 0}`;
  if (IMGC[id]) return registrar(id, IMGC[id]);
  const D = DPR, dims = { tri: [22, 22], ring: [30, 30], ell: [40, 18], ellx: [40, 18], tick: [6, 22], x: [12, 12], chev: [10, 14], zig: [14, 10], zx: [12, 18], zv: [13, 16], bar: [6, 24] }[k] || [16, 16];
  const w = dims[0] * D, h = dims[1] * D, c = mk(w, h), x = c.getContext('2d');
  x.lineCap = 'round'; x.lineJoin = 'round';
  const linea = (lw, halo) => { if (halo !== false && !og) { x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineWidth = (lw + 2.5) * D; x.stroke(); } x.setLineDash(og ? [3 * D, 2.5 * D] : []); x.strokeStyle = color; x.lineWidth = lw * D; x.stroke(); x.setLineDash([]); };
  x.beginPath();
  if (k === 'tri') { x.moveTo(w * 0.08, h / 2); x.lineTo(w * 0.92, h / 2); x.lineTo(w / 2, h * 0.05); x.closePath(); if (og) { x.globalAlpha = 0.35; x.fillStyle = color; x.fill(); x.globalAlpha = 1; linea(1.5, false); } else { x.strokeStyle = 'rgba(255,255,255,.9)'; x.lineWidth = 1.5 * D; x.stroke(); x.fillStyle = color; x.fill(); } }
  else if (k === 'ring' || k === 'ell' || k === 'ellx') { x.ellipse(w / 2, h / 2, w / 2 - 3 * D, h / 2 - 3 * D, 0, 0, 7); linea(2.5); if (k === 'ellx') { x.beginPath(); x.moveTo(w * 0.25, h * 0.25); x.lineTo(w * 0.75, h * 0.75); x.moveTo(w * 0.75, h * 0.25); x.lineTo(w * 0.25, h * 0.75); linea(2, false); } }
  else if (k === 'tick' || k === 'bar') { x.moveTo(w / 2, 2 * D); x.lineTo(w / 2, h - 2 * D); linea(k === 'bar' ? 3.5 : 2.2); }
  else if (k === 'x') { x.moveTo(3 * D, 3 * D); x.lineTo(w - 3 * D, h - 3 * D); x.moveTo(w - 3 * D, 3 * D); x.lineTo(3 * D, h - 3 * D); linea(2); }
  else if (k === 'chev') { x.moveTo(2 * D, 2 * D); x.lineTo(w - 3 * D, h / 2); x.lineTo(2 * D, h - 2 * D); linea(2.2); }
  else if (k === 'zig') { x.moveTo(0, h - 2 * D); x.lineTo(w / 2, 2 * D); x.lineTo(w, h - 2 * D); linea(3); }
  else if (k === 'zx') { x.moveTo(1 * D, 2 * D); x.lineTo(w - 1 * D, h - 2 * D); x.moveTo(w - 1 * D, 2 * D); x.lineTo(1 * D, h - 2 * D); linea(2.4, false); }
  else if (k === 'zv') { x.moveTo(1 * D, 2 * D); x.lineTo(w / 2, h - 2 * D); x.lineTo(w - 1 * D, 2 * D); linea(2.6, false); }
  IMGC[id] = c;
  return registrar(id, IMGC[id]);
}
const TIPOZ = { evac: 'Evacuación', conf: 'Confinamiento', otra: 'Zona de riesgo' };
const COLZ = { evac: '#e8380d', conf: '#ff9800', otra: '#fdd835' };
async function dlgZona(f) {
  const tipo = f ? f.tipo : 'evac';
  const r = await modal({
    titulo: f ? 'Editar zona' : 'Nueva zona por radio',
    cuerpo: `<label>Título<input type="text" name="titulo" value="${esc(f ? f.titulo : '')}" placeholder="Fuga de amoniaco · nave 3"></label>
      <div class="sw" style="gap:16px">${Object.entries(TIPOZ).map(([k, t]) => `<label class="chk"><input type="radio" name="tipo" value="${k}" ${k === tipo ? 'checked' : ''}>${t}</label>`).join('')}</div>
      <label>Radio en metros<input type="number" name="r" min="10" step="10" value="${f ? f.r : 1000}" inputmode="numeric"></label>
      <div class="sw">${[100, 250, 500, 1000, 2000, 5000].map(v => `<button type="button" class="b2" data-r="${v}">${fmtD(v)}</button>`).join('')}</div>
      <div><div class="nota" style="margin-bottom:6px">Color</div>${swatches('color', f ? f.color : COLZ[tipo])}</div>`,
    botones: [{ t: 'Cancelar', v: 'cancel' }, { t: 'Aceptar', v: 'ok', cls: 'pri' }],
    alAbrir: form => {
      form.addEventListener('click', e => { const b = e.target.closest('[data-r]'); if (b) form.r.value = b.dataset.r; });
      form.addEventListener('change', e => {
        if (e.target.name !== 'tipo') return;
        const c = form.querySelector(`input[name=color][value="${COLZ[e.target.value]}"]`); if (c) c.checked = true;
      });
    }
  });
  if (r.v !== 'ok') return null;
  const radio = Math.round(+r.data.r);
  if (!(radio > 0)) { toast('Pon un radio válido'); return null; }
  return { titulo: (r.data.titulo || '').trim(), tipo: r.data.tipo || 'evac', r: radio, color: r.data.color || COLZ.evac };
}
async function dlgTexto(f) {
  const r = await modal({
    titulo: f ? 'Editar texto' : 'Nuevo texto',
    cuerpo: `<label>Texto<textarea name="txt" rows="3">${esc(f ? f.txt : '')}</textarea></label>
      <div><div class="nota" style="margin-bottom:6px">Color</div>${swatches('color', f ? f.color : (S.color === '#111111' ? '#ffffff' : S.color))}</div>`,
    botones: [{ t: 'Cancelar', v: 'cancel' }, { t: 'Guardar', v: 'ok', cls: 'pri' }]
  });
  if (r.v !== 'ok' || !(r.data.txt || '').trim()) return null;
  return { txt: r.data.txt.trim(), color: r.data.color || '#ffffff' };
}

/* ---------- dibujo de líneas y sectores ---------- */
function cancelarDibujo() { S.dibujo = null; trazo = null; pintarTemp(); panelDibujo(); }
function panelDibujo() {
  const el = $('#drawpanel'), d = S.dibujo;
  if (!d) { el.classList.add('hidden'); return; }
  const n = d.pts.length;
  const dato = enHoja() ? `${n} punto${n === 1 ? '' : 's'}` : d.tipo === 'pol' ? (n > 2 ? fmtA(area(d.pts)) : `${n} punto${n === 1 ? '' : 's'}`) : (n > 1 ? fmtD(largo(d.pts)) : `${n} punto${n === 1 ? '' : 's'}`);
  el.innerHTML = `<span class="tit">${d.tipo === 'pol' ? 'Sector' : 'Línea'}</span><span class="dato">${dato}</span>
    <button class="btn" data-a="quitar">${ico('undo')}Quitar punto</button><button class="btn" data-a="cancelar">${ico('x')}Cancelar</button>
    <button class="btn pri" data-a="fin">${ico('check')}Terminar</button>`;
  el.classList.remove('hidden');
}
$('#drawpanel').onclick = async e => {
  const b = e.target.closest('[data-a]'); if (!b || !S.dibujo) return;
  const d = S.dibujo;
  if (b.dataset.a === 'quitar') { d.pts.pop(); pintarTemp(); return panelDibujo(); }
  if (b.dataset.a === 'cancelar') return cancelarDibujo();
  if (d.tipo === 'seg') {
    if (d.pts.length < 2) return toast('Hacen falta al menos 2 puntos');
    commit(); anadir({ t: 'lin', modo: 'seg', cs: d.pts, color: S.color, w: S.grosor, flecha: S.flecha && S.estilo === 'normal', og: S.og, estilo: S.estilo, cat: S.catalogo });
  } else {
    if (d.pts.length < 3) return toast('Hacen falta al menos 3 vértices');
    const datos = await dlgSector(null); if (!datos) return;
    commit(); anadir(Object.assign({ t: 'pol', cs: d.pts }, datos));
  }
  cancelarDibujo();
};

/* ---------- medir ---------- */
function panelMedida() {
  const el = $('#measpanel'), m = S.medida;
  if (!m) { el.classList.add('hidden'); return; }
  let dato = 'Toca puntos en el mapa';
  if (m.tipo === 'dist' && m.pts.length > 1) dato = fmtD(largo(m.pts));
  if (m.tipo === 'area' && m.pts.length > 2) dato = `${fmtA(area(m.pts))} · perímetro ${fmtD(largo([...m.pts, m.pts[0]]))}`;
  el.innerHTML = `<button class="btn ${m.tipo === 'dist' ? 'on' : ''}" data-a="dist">Distancia</button><button class="btn ${m.tipo === 'area' ? 'on' : ''}" data-a="area">Área</button>
    <span class="dato">${dato}</span><button class="btn" data-a="quitar">${ico('undo')}</button><button class="btn" data-a="limpiar">${ico('trash')}</button><button class="btn" data-a="cerrar">${ico('x')}</button>`;
  el.classList.remove('hidden');
}
$('#measpanel').onclick = e => {
  const b = e.target.closest('[data-a]'); if (!b || !S.medida) return;
  const a = b.dataset.a;
  if (a === 'dist' || a === 'area') S.medida.tipo = a;
  if (a === 'quitar') S.medida.pts.pop();
  if (a === 'limpiar') S.medida.pts = [];
  if (a === 'cerrar') S.medida = null;
  pintarTemp(); panelMedida(); ui();
};
$('#bMedir').onclick = () => {
  if (S.medida) S.medida = null;
  else { S.medida = { tipo: 'dist', pts: [] }; seleccionar(null); cancelarDibujo(); }
  pintarTemp(); panelMedida(); ui();
};

/* ---------- gestos sobre el mapa ---------- */
let trazo = null, arrastre = null, pulsacion = null;
map.on('click', async e => {
  const ll = e.lngLat.toArray();
  if (S.medida) { S.medida.pts.push(ll); pintarTemp(); return panelMedida(); }
  if (S.modo === 'lapiz' && S.herr) {
    if (S.herr === 'sym' && S.simbolo) {
      const nuevo = { t: 'sym', c: ll, cat: S.simbolo.cat, sid: S.simbolo.id, rot: 0, size: 1, etq: '', og: S.og };
      if (esPersonas(findSym(nuevo.cat, nuevo.sid))) { const ti = await dlgPersonas(''); if (!ti) return; nuevo.ti = ti; }
      commit(); anadir(nuevo); return;
    }
    if (S.herr === 'seg' || S.herr === 'pol') { if (!S.dibujo) S.dibujo = { tipo: S.herr, pts: [] }; S.dibujo.pts.push(ll); pintarTemp(); return panelDibujo(); }
    if (S.herr === 'txt') { const d = await dlgTexto(null); if (d) { commit(); anadir(Object.assign({ t: 'txt', c: ll, size: 1 }, d)); } return; }
    if (S.herr === 'zona') { const d = await dlgZona(null); if (d) { commit(); anadir(Object.assign({ t: 'zona', c: ll }, d)); } return; }
    if (S.herr === 'free') return;
  }
  seleccionar(tocado(e.point));
});
function abajo(e) {
  const dedos = e.points ? e.points.length : 1;
  if (S.modo === 'lapiz' && S.herr === 'free' && !S.medida) {
    if (dedos > 1) { trazo = null; pintarTemp(); return; }
    e.preventDefault(); trazo = { pts: [e.lngLat.toArray()], ult: e.point }; return;
  }
  if (S.modo === 'mano' && S.sel && dedos === 1 && !S.medida && tocado(e.point) === S.sel) {
    e.preventDefault(); map.dragPan.disable();
    arrastre = { ini: e.lngLat, orig: clone(feat(S.sel)), foto: JSON.stringify(S.plan.features), movido: false };
    return;
  }
  if (S.modo === 'mano' && dedos === 1 && e.type === 'touchstart') {
    const ll = e.lngLat; pulsacion = { pt: e.point, t: setTimeout(() => { pulsacion = null; verCoordenadas(ll.toArray()); }, 650) };
  }
}
function mover(e) {
  if (pulsacion && (Math.hypot(e.point.x - pulsacion.pt.x, e.point.y - pulsacion.pt.y) > 10 || (e.points && e.points.length > 1))) { clearTimeout(pulsacion.t); pulsacion = null; }
  if (trazo) {
    if (e.points && e.points.length > 1) { trazo = null; pintarTemp(); return; }
    if (Math.hypot(e.point.x - trazo.ult.x, e.point.y - trazo.ult.y) >= 4) { trazo.pts.push(e.lngLat.toArray()); trazo.ult = e.point; pintarTemp(); }
    return;
  }
  if (arrastre) {
    const f = feat(S.sel); if (!f) return;
    const dx = e.lngLat.lng - arrastre.ini.lng, dy = e.lngLat.lat - arrastre.ini.lat, o = arrastre.orig;
    if (o.c) f.c = [o.c[0] + dx, o.c[1] + dy];
    if (o.cs) f.cs = o.cs.map(c => [c[0] + dx, c[1] + dy]);
    arrastre.movido = true; render();
  }
}
function arriba() {
  if (pulsacion) { clearTimeout(pulsacion.t); pulsacion = null; }
  if (trazo) {
    if (trazo.pts.length > 1) { commit(); anadir({ t: 'lin', modo: 'free', cs: trazo.pts, color: S.color, w: S.grosor, flecha: S.flecha && S.estilo === 'normal', og: S.og, estilo: S.estilo, cat: S.catalogo }); }
    trazo = null; pintarTemp();
  }
  if (arrastre) {
    if (arrastre.movido) { S.hist.push(arrastre.foto); S.redo = []; guardar(); ui(); }
    arrastre = null; map.dragPan.enable();
  }
}
['mousedown', 'touchstart'].forEach(t => map.on(t, abajo));
['mousemove', 'touchmove'].forEach(t => map.on(t, mover));
['mouseup', 'touchend', 'touchcancel'].forEach(t => map.on(t, arriba));
map.on('contextmenu', e => verCoordenadas(e.lngLat.toArray()));

const enlaceMaps = c => `https://www.google.com/maps/search/?api=1&query=${c[1].toFixed(6)},${c[0].toFixed(6)}`;
async function direccionEn(c) {
  try {
    const r = await fetch(`https://www.cartociudad.es/geocoder/api/geocoder/reverseGeocode?lon=${c[0]}&lat=${c[1]}`);
    if (r.ok) {
      const d = await r.json();
      if (d && d.address) {
        const pk = !d.tip_via && /^[A-Z]{1,4}-?\d/i.test(d.address);
        const calle = [d.tip_via, d.address, d.portalNumber ? (pk ? 'PK ' : '') + d.portalNumber : ''].filter(Boolean).join(' ');
        return [calle, d.poblacion && d.poblacion !== d.muni ? d.poblacion : '', d.muni].filter(Boolean).join(', ');
      }
    }
  } catch (e) { /* probar con OSM */ }
  try {
    const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&zoom=18&accept-language=es&lat=${c[1]}&lon=${c[0]}`);
    const a = (await r.json()).address || {};
    return [[a.road, a.house_number].filter(Boolean).join(' '), a.hamlet || a.village || a.suburb || a.town || a.city, a.municipality || a.city || a.town].filter((v, i, arr) => v && arr.indexOf(v) === i).join(', ');
  } catch (e) { return ''; }
}
/* ---------- Catastro (datos no protegidos) ---------- */
const USOS = { '1_residential': 'Residencial', '2_agriculture': 'Agrario', '3_industrial': 'Industrial', '4_1_office': 'Oficinas', '4_2_retail': 'Comercial', '4_3_publicServices': 'Servicios públicos' };
const USOS_DNP = { V: 'Vivienda', A: 'Almacén / aparcamiento', I: 'Industrial', O: 'Oficinas', C: 'Comercial', K: 'Deportivo', T: 'Espectáculos', G: 'Ocio y hostelería', Y: 'Sanidad y beneficencia', E: 'Cultural', R: 'Religioso', M: 'Obras de urbanización', P: 'Edificio singular', B: 'Almacén agrario', J: 'Industrial agrario', Z: 'Agrario' };
async function pedir(url, tipo) {
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 9000);
  try { const r = await fetch(url, { signal: ctl.signal }); if (!r.ok) throw new Error(r.status); return tipo === 'xml' ? new DOMParser().parseFromString(await r.text(), 'text/xml') : await r.json(); }
  finally { clearTimeout(t); }
}
function buscarClave(o, k, out) { out = out || []; if (o && typeof o === 'object') for (const [kk, v] of Object.entries(o)) { if (kk === k) out.push(v); buscarClave(v, k, out); } return out; }
const tags = (doc, n) => [...doc.getElementsByTagNameNS('*', n)].map(e => e.textContent.trim()).filter(Boolean);
async function catastroEn(c) {
  const OVC = 'https://ovc.catastro.meh.es/';
  let pc1 = '', pc2 = '', ldt = '';
  try {
    const js = await pedir(`${OVC}OVCServWeb/OVCWcfCallejero/COVCCoordenadas.svc/json/Consulta_RCCOOR?CoorX=${c[0]}&CoorY=${c[1]}&SRS=EPSG:4326`);
    pc1 = buscarClave(js, 'pc1')[0] || ''; pc2 = buscarClave(js, 'pc2')[0] || ''; ldt = buscarClave(js, 'ldt')[0] || '';
  } catch (e) {
    const x = await pedir(`${OVC}ovcservweb/OVCSWLocalizacionRC/OVCCoordenadas.asmx/Consulta_RCCOOR?SRS=EPSG:4326&Coordenada_X=${c[0]}&Coordenada_Y=${c[1]}`, 'xml');
    pc1 = tags(x, 'pc1')[0] || ''; pc2 = tags(x, 'pc2')[0] || ''; ldt = tags(x, 'ldt')[0] || '';
  }
  if (!pc1) return { sin: true };
  const rc = pc1 + pc2, R = { rc, ldt, usos: [], anos: [], sobre: null, bajo: null, viviendas: null };
  const [dnp, bu, bp] = await Promise.allSettled([
    pedir(`${OVC}OVCServWeb/OVCWcfCallejero/COVCCallejero.svc/json/Consulta_DNPRC?RefCat=${rc}`),
    pedir(`${OVC}INSPIRE/wfsBU.aspx?service=wfs&version=2&request=getfeature&STOREDQUERIE_ID=GetBuildingByParcel&refcat=${rc}&srsname=EPSG::25830`, 'xml'),
    pedir(`${OVC}INSPIRE/wfsBU.aspx?service=wfs&version=2&request=getfeature&STOREDQUERIE_ID=GetBuildingPartByParcel&refcat=${rc}&srsname=EPSG::25830`, 'xml')
  ]);
  if (dnp.status === 'fulfilled') {
    buscarClave(dnp.value, 'luso').forEach(u => R.usos.push(u));
    buscarClave(dnp.value, 'ant').forEach(a => R.anos.push(String(a)));
    buscarClave(dnp.value, 'lcd').forEach(u => R.usos.push(USOS_DNP[String(u).charAt(0)] || u));
    const pts = buscarClave(dnp.value, 'pt').map(Number).filter(n => !isNaN(n));
    if (pts.length) { R.sobre = Math.max(0, ...pts) + 1; const neg = pts.filter(n => n < 0); R.bajo = neg.length ? -Math.min(...neg) : 0; }
  }
  if (bu.status === 'fulfilled') {
    tags(bu.value, 'currentUse').forEach(u => R.usos.push(USOS[u] || u));
    tags(bu.value, 'beginning').forEach(a => R.anos.push(a.slice(0, 4)));
    const viv = tags(bu.value, 'numberOfDwellings').map(Number); if (viv.length) R.viviendas = viv.reduce((a, b) => a + b, 0);
  }
  if (bp.status === 'fulfilled') {
    const so = tags(bp.value, 'numberOfFloorsAboveGround').map(Number), ba = tags(bp.value, 'numberOfFloorsBelowGround').map(Number);
    if (so.length) R.sobre = Math.max(...so); if (ba.length) R.bajo = Math.max(...ba);
  }
  R.usos = [...new Set(R.usos.filter(Boolean))]; R.anos = [...new Set(R.anos.filter(a => /^\d{4}$/.test(a)))].sort();
  R.ficha = `https://www1.sedecatastro.gob.es/CYCBienInmueble/OVCListaBienes.aspx?rc1=${pc1}&rc2=${pc2}`;
  R.plano = `https://www1.sedecatastro.gob.es/Cartografia/mapa.aspx?refcat=${rc}`;
  R.parcial = dnp.status !== 'fulfilled' && bu.status !== 'fulfilled' && bp.status !== 'fulfilled';
  return R;
}
function textoCatastro(R) {
  if (!R) return '';
  if (R.sin) return 'Catastro: sin parcela en este punto';
  const l = [`Catastro ${R.rc}`];
  if (R.usos.length) l.push('Uso: ' + R.usos.slice(0, 3).join(', '));
  if (R.anos.length) l.push('Año: ' + (R.anos.length > 1 ? R.anos[0] + '–' + R.anos[R.anos.length - 1] : R.anos[0]));
  if (R.sobre != null || R.bajo != null) l.push(`Plantas: ${R.sobre ?? '?'} sobre rasante · ${R.bajo ?? 0} bajo rasante`);
  if (R.viviendas) l.push(`Viviendas: ${R.viviendas}`);
  if (R.parcial) l.push('(sin datos del edificio)');
  return l.join(' · ');
}

/* ---------- relieve del punto (MDT de Terrain Tiles, ~30 m, aproximado) ---------- */
const DEMZ = 14, demCache = {};
function demTesela(x, y) {
  const k = x + '/' + y;
  if (!demCache[k]) demCache[k] = new Promise((res, rej) => {
    const im = new Image(); im.crossOrigin = 'anonymous';
    im.onload = () => { const c = mk(256, 256), cx = c.getContext('2d', { willReadFrequently: true }); cx.drawImage(im, 0, 0); res(cx.getImageData(0, 0, 256, 256).data); };
    im.onerror = () => { delete demCache[k]; rej(new Error('mdt')); };
    im.src = `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${DEMZ}/${x}/${y}.png`;
  });
  return demCache[k];
}
function aMundo(lng, lat) { const n = 256 * 2 ** DEMZ, s = Math.sin(rad(lat)); return [(lng + 180) / 360 * n, (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * n]; }
async function cota(wx, wy) {
  const tx = Math.floor(wx / 256), ty = Math.floor(wy / 256), d = await demTesela(tx, ty);
  const i = (Math.floor(wy - ty * 256) * 256 + Math.floor(wx - tx * 256)) * 4;
  return d[i] * 256 + d[i + 1] + d[i + 2] / 256 - 32768;
}
async function relieveEn(c) {
  const [wx, wy] = aMundo(c[0], c[1]), d = 3;
  const [z0, zE, zW, zN, zS] = await Promise.all([cota(wx, wy), cota(wx + d, wy), cota(wx - d, wy), cota(wx, wy - d), cota(wx, wy + d)]);
  const mpx = 40075016.686 * Math.cos(rad(c[1])) / (256 * 2 ** DEMZ);
  const gx = (zE - zW) / (2 * d * mpx), gy = (zN - zS) / (2 * d * mpx);
  const pct = Math.hypot(gx, gy) * 100, grados = Math.atan(pct / 100) * 180 / Math.PI;
  const orient = (Math.atan2(-gx, -gy) * 180 / Math.PI + 360) % 360;
  return { z: z0, pct, grados, orient: pct < 3 ? null : orient };
}
const textoRelieve = r => !r ? '' : `Altitud ${Math.round(r.z)} m · pendiente ${Math.round(r.pct)} % (${Math.round(r.grados)}°) · ${r.orient == null ? 'terreno llano' : 'ladera orientada al ' + cardinal(r.orient)}`;

let coordAct = 0;
async function verCoordenadas(c) {
  if (enHoja()) return;
  const el = $('#coordpanel'), yo = ++coordAct;
  const vt = vientoTexto(c);
  let dirAct = null, cat = undefined, rel = undefined;
  const pintar = () => {
    const dir = dirAct;
    const lineas = [dir === null ? 'Buscando dirección…' : (dir || 'Sin dirección cercana'), `ETRS89 UTM 30N: ${fmtUTM(c)}`, `WGS84: ${c[1].toFixed(6)}, ${c[0].toFixed(6)}`];
    lineas.push(rel === undefined ? 'Calculando relieve…' : rel === null ? 'Relieve no disponible' : textoRelieve(rel));
    if (vt) lineas.push(vt);
    lineas.push(cat === undefined ? 'Consultando Catastro…' : cat === null ? 'Catastro no responde desde la web' : textoCatastro(cat));
    el.innerHTML = `<span class="tit" style="white-space:normal;text-align:left">${lineas.map((l, i) => i ? esc(l) : `<b>${esc(l)}</b>`).join('<br>')}</span>
      <button class="btn pri" data-a="compartir">${ico('share')}Compartir</button><a class="btn" data-a="nav" href="${enlaceMaps(c)}" target="_blank" rel="noopener">${ico('map')}Google Maps</a>
      <button class="btn" data-a="copiar">${ico('copy')}Copiar</button>${cat && cat.ficha ? `<a class="btn" href="${cat.ficha}" target="_blank" rel="noopener">${ico('tag')}Ficha Catastro</a><a class="btn" href="${cat.plano}" target="_blank" rel="noopener">${ico('map')}Plano</a>` : ''}<button class="btn" data-a="cerrar">${ico('x')}</button>`;
    const tc = [rel ? textoRelieve(rel) : '', cat && !cat.sin ? textoCatastro(cat) : ''].filter(Boolean).join('\n');
    el.dataset.txt = `📍 ${dir || 'Punto'}\nETRS89 UTM 30N: ${fmtUTM(c)}\nWGS84: ${c[1].toFixed(6)}, ${c[0].toFixed(6)}${vt ? '\n' + vt : ''}${tc ? '\n' + tc : ''}\n${enlaceMaps(c)}`;
  };
  pintar(); el.classList.remove('hidden');
  el.onclick = async e => {
    const b = e.target.closest('[data-a]'); if (!b) return;
    const txt = el.dataset.txt;
    if (b.dataset.a === 'nav' || b.tagName === 'A') return;
    if (b.dataset.a === 'compartir') {
      if (navigator.share) { try { await navigator.share({ text: txt }); } catch (err) { /* cancelado */ } return; }
      b.dataset.a = 'copiar';
    }
    if (b.dataset.a === 'copiar') { try { await navigator.clipboard.writeText(txt); toast('Ubicación copiada'); } catch (err) { toast('No se pudo copiar'); } return; }
    el.classList.add('hidden');
  };
  const vivo = () => yo === coordAct && !el.classList.contains('hidden');
  direccionEn(c).then(d => { dirAct = d; if (vivo()) pintar(); });
  catastroEn(c).then(r => { cat = r; }, () => { cat = null; }).then(() => { if (vivo()) pintar(); });
  relieveEn(c).then(r => { rel = r; }, () => { rel = null; }).then(() => { if (vivo()) pintar(); });
}

/* ---------- ubicación, 3D ---------- */
function circulo(c, r, n) { n = n || 48; const cs = []; for (let i = 0; i <= n; i++) { const an = 2 * Math.PI * i / n; cs.push([c[0] + r * Math.sin(an) / (111320 * Math.cos(rad(c[1]))), c[1] + r * Math.cos(an) / 110540]); } return cs; }
function pintarGPS() { if (!listo) return; poner('gps', S.gps ? [G([circulo(S.gps.c, S.gps.acc)], {}), P(S.gps.c, {})] : []); }
$('#bGps').onclick = () => {
  if (S.watch != null) { navigator.geolocation.clearWatch(S.watch); S.watch = null; S.gps = null; pintarGPS(); return ui(); }
  if (!('geolocation' in navigator)) return toast('Este navegador no da la ubicación');
  let primera = true;
  S.watch = navigator.geolocation.watchPosition(p => {
    S.gps = { c: [p.coords.longitude, p.coords.latitude], acc: p.coords.accuracy };
    pintarGPS();
    if (primera) { primera = false; map.flyTo({ center: S.gps.c, zoom: Math.max(map.getZoom(), 16) }); toast(`Precisión ± ${Math.round(p.coords.accuracy)} m`); }
  }, err => {
    toast(err.code === 1 ? 'Permiso de ubicación denegado' : 'Ubicación no disponible');
    if (S.watch != null) navigator.geolocation.clearWatch(S.watch);
    S.watch = null; ui();
  }, { enableHighAccuracy: true, maximumAge: 5000, timeout: 20000 });
  ui();
};
$('#bViento').onclick = () => ponerViento(!V.on).then(ui);
$('#bInforme').onclick = () => { window.open('https://t.me/sepa_informes_bot', '_blank'); };
$('#b3d').onclick = () => {
  S.tresD = !S.tresD;
  if (S.tresD) { map.setTerrain({ source: 'dem', exaggeration: 1.5 }); map.easeTo({ pitch: 60, duration: 800 }); toast('3D: inclina con dos dedos hacia arriba o abajo'); }
  else { map.setTerrain(null); map.easeTo({ pitch: 0, duration: 600 }); }
  ui();
};

/* ---------- buscar ---------- */
function leerCoordenadas(q) {
  const t = q.trim();
  let m = t.match(/^(-?\d{1,3}\.\d+)\s*[,;\s]\s*(-?\d{1,3}\.\d+)$/) || t.match(/^(-?\d{1,3},\d+)\s*[;\s]\s*(-?\d{1,3},\d+)$/);
  if (m) {
    const a = +m[1].replace(',', '.'), b = +m[2].replace(',', '.');
    if (Math.abs(a) <= 90 && Math.abs(b) <= 180) return Math.abs(a) > 30 ? [b, a] : [a, b];
  }
  m = t.replace(/[xy:=]/gi, ' ').match(/^\s*(\d{6}(?:[.,]\d+)?)\s*[,;\s]\s*(\d{7}(?:[.,]\d+)?)\s*$/);
  if (m) return UTM.inv(+m[1].replace(',', '.'), +m[2].replace(',', '.'));
  return null;
}
const CC = 'https://www.cartociudad.es/geocoder/api/geocoder/';
const TIPOS = { portal: 'Dirección / PK', callejero: 'Calle', carreteras: 'Carretera', poblacion: 'Población', toponimo: 'Topónimo', municipio: 'Concejo', Codpost: 'Código postal', refcatastral: 'Ref. catastral', expendeduria: 'Estanco', ngbe: 'Topónimo' };
const ZOOM = { portal: 18, callejero: 17, refcatastral: 18, poblacion: 15, toponimo: 15, ngbe: 15, carreteras: 13, municipio: 12, Codpost: 13 };
function jsonp(url) {
  return new Promise((res, rej) => {
    const cb = 'cc' + uid().replace(/\W/g, ''), s = document.createElement('script');
    const fin = () => { clearTimeout(t); delete window[cb]; s.remove(); };
    const t = setTimeout(() => { fin(); rej(new Error('timeout')); }, 9000);
    window[cb] = d => { fin(); res(d); };
    s.onerror = () => { fin(); rej(new Error('jsonp')); };
    s.src = url + (url.includes('?') ? '&' : '?') + 'callback=' + cb;
    document.head.appendChild(s);
  });
}
async function ccPedir(metodo, qs) {
  try { const r = await fetch(CC + metodo + '?' + qs); if (!r.ok) throw new Error(r.status); return await r.json(); }
  catch (e) { return jsonp(CC + metodo + 'Jsonp?' + qs); }
}
async function buscarCartoCiudad(q) {
  const js = await ccPedir('candidates', `q=${encodeURIComponent(q)}&limit=15&provincia_filter=Asturias`);
  const arr = Array.isArray(js) ? js : [];
  const ast = c => /asturias/i.test((c.province || '') + (c.comunidadAutonoma || '')) ? 0 : 1;
  const esPK = c => c.type === 'portal' && !c.tip_via && /^[A-Z]{1,4}-?\d/i.test(c.address || '');
  return arr.sort((a, b) => ast(a) - ast(b)).map(c => ({
    fuente: 'cc', c,
    tipo: esPK(c) ? 'Punto kilométrico' : c.type === 'portal' ? 'Dirección' : (TIPOS[c.type] || c.type || ''),
    nombre: [c.tip_via, c.address, c.portalNumber ? (esPK(c) ? 'PK ' : '') + c.portalNumber : ''].filter(Boolean).join(' '),
    sitio: [c.poblacion, c.muni].filter((v, i, a) => v && a.indexOf(v) === i).join(', ') + (ast(c) ? ` (${c.province || ''})` : '')
  }));
}
async function coordCartoCiudad(c) {
  if (c.lat && c.lng) return [+c.lng, +c.lat];
  const qs = `q=${encodeURIComponent(c.address || '')}&type=${encodeURIComponent(c.type || '')}&tip_via=${encodeURIComponent(c.tip_via || '')}&id=${encodeURIComponent(c.id || '')}&portal=${encodeURIComponent(c.portalNumber || '')}`;
  const r = await ccPedir('find', qs);
  if (r && r.lat && r.lng) return [+r.lng, +r.lat];
  const m = r && r.geom && String(r.geom).match(/-?\d+\.\d+\s+-?\d+\.\d+/);
  if (m) { const [x, y] = m[0].split(/\s+/).map(Number); return [x, y]; }
  throw new Error('sin coordenadas');
}
async function buscarNominatim(q) {
  const r = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=8&countrycodes=es&accept-language=es&viewbox=-7.2,43.75,-4.4,42.85&q=${encodeURIComponent(q)}`);
  return (await r.json()).map(x => ({ fuente: 'osm', c: [+x.lon, +x.lat], tipo: 'OSM', nombre: x.display_name.split(',')[0], sitio: x.display_name.split(',').slice(1, 3).join(',') }));
}
$('#bBuscar').onclick = () => {
  modal({
    titulo: 'Buscar',
    cuerpo: `<label>Pueblo, calle y número, topónimo, carretera y PK, referencia catastral o coordenadas<input type="text" name="q" enterkeyhint="search" placeholder="Luarca · Calle Uría 10, Oviedo · AS-17 22 · 43.36, -5.85"></label>
      <div class="lista" id="resBus"></div><p class="nota">Direcciones, PK, topónimos y catastro: CartoCiudad (IGN · CNIG).</p>`,
    botones: [{ t: 'Cerrar', v: 'cancel' }, { t: 'Buscar', v: 'ok', cls: 'pri' }],
    alAbrir: form => {
      setTimeout(() => form.q.focus(), 60);
      let res = [];
      const lista = form.querySelector('#resBus');
      const pintar = () => {
        lista.innerHTML = res.length ? res.map((x, i) => `<div class="fila"><span class="t"><b>${esc(x.nombre)}</b><br><small>${esc(x.tipo)}${x.sitio ? ' · ' + esc(x.sitio) : ''}</small></span><button type="button" class="b2" data-i="${i}">Ir</button></div>`).join('') : '<p class="nota">Sin resultados</p>';
      };
      lista.onclick = async e2 => {
        const b = e2.target.closest('[data-i]'); if (!b) return;
        const x = res[+b.dataset.i];
        try {
          const c = x.fuente === 'cc' ? await coordCartoCiudad(x.c) : x.c;
          form.cerrar({ v: 'ok' });
          irA(c, x.fuente === 'cc' ? (ZOOM[x.c.type] || 16) : 15, x.fuente === 'cc' && /portal|refcatastral/.test(x.c.type || ''));
        } catch (err) { toast('No se pudo situar ese resultado'); }
      };
      form.onsubmit = async ev => {
        ev.preventDefault();
        if (ev.submitter && ev.submitter.value === 'cancel') return form.cerrar({ v: 'cancel' });
        const q = form.q.value.trim(); if (!q) return;
        const c = leerCoordenadas(q);
        if (c) { form.cerrar({ v: 'ok' }); return irA(c, 16, true); }
        lista.innerHTML = '<p class="nota">Buscando…</p>';
        try { res = await buscarCartoCiudad(q); } catch (err) { res = []; }
        if (!res.length) { try { res = await buscarNominatim(q); } catch (err) { res = []; } }
        pintar();
      };
    }
  });
};
function irA(c, z, marcar) { map.flyTo({ center: c, zoom: z }); if (marcar) setTimeout(() => verCoordenadas(c), 900); }

/* ---------- capas y mapa base ---------- */
$('#bBase').onclick = e => popover(e.currentTarget, Object.entries(BASES).map(([k, b]) => `<button class="it ${k === S.base ? 'on' : ''}" data-v="${k}">${esc(b.nombre)}</button>`).join(''), ponerBase);
function wmsUrl(w) { return `${w.url}${w.url.includes('?') ? '&' : '?'}SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=${encodeURIComponent(w.capa)}&STYLES=&FORMAT=image/png&TRANSPARENT=true&CRS=EPSG:3857&WIDTH=256&HEIGHT=256&BBOX={bbox-epsg-3857}`; }
function anadirWMSCapa(w) {
  if (!listo || map.getSource('wms-' + w.id)) return;
  map.addSource('wms-' + w.id, { type: 'raster', tiles: [wmsUrl(w)], tileSize: 256 });
  map.addLayer({ id: 'wms-' + w.id, type: 'raster', source: 'wms-' + w.id, layout: { visibility: w.on ? 'visible' : 'none' }, paint: { 'raster-opacity': 0.85 } }, 'grid');
}
const PRESETS = [
  { nombre: 'Catastro (parcelas)', url: 'https://ovc.catastro.meh.es/Cartografia/WMS/ServidorWMS.aspx', capa: 'Catastro' },
  { nombre: 'Límites administrativos IGN', url: 'https://www.ign.es/wms-inspire/unidades-administrativas', capa: 'AU.AdministrativeUnit' },
  { nombre: 'Hidrografía IGN', url: 'https://servicios.idee.es/wms-inspire/hidrografia', capa: 'HY.PhysicalWaters.Waterbodies' }
];
$('#bCapas').onclick = () => {
  const lista = () => S.wms.map(w => `<div class="fila"><label class="chk" style="flex:1"><input type="checkbox" data-w="${w.id}" ${w.on ? 'checked' : ''}>${esc(w.nombre)}</label><button type="button" class="b2" data-del="${w.id}">${ico('trash')}</button></div>`).join('') || '<p class="nota">Sin capas WMS añadidas.</p>';
  modal({
    titulo: 'Capas',
    cuerpo: `<label class="chk"><input type="checkbox" id="cRej" ${S.rejilla ? 'checked' : ''}>Rejilla UTM (ETRS89 · huso 30)</label>
      <label class="chk"><input type="checkbox" id="cViento" ${V.on ? 'checked' : ''}>Viento animado (modelo Open-Meteo, orientativo)</label>
      <label class="chk"><input type="checkbox" id="cRep" ${S.repetidores ? 'checked' : ''}>Repetidores de radio y canales (CECOP · semidúplex · simplex)</label>
      <div><div class="nota" style="margin-bottom:6px">Capas WMS</div><div class="lista" id="lWms">${lista()}</div></div>
      <div><div class="nota" style="margin-bottom:6px">Añadir</div><div class="lista">${PRESETS.map((p, i) => `<div class="fila"><span class="t">${esc(p.nombre)}</span><button type="button" class="b2" data-p="${i}">Añadir</button></div>`).join('')}</div></div>
      <div class="grid2"><label>URL del WMS<input type="url" name="url" placeholder="https://…/wms"></label><label>Nombre de la capa<input type="text" name="capa"></label></div>
      <button type="button" class="b2" id="addWms">Añadir WMS</button>
      <p class="nota">Si una capa no aparece, su servidor no permite usarla desde una web (CORS) o no da EPSG:3857.</p>`,
    botones: [{ t: 'Cerrar', v: 'ok', cls: 'pri' }],
    alAbrir: form => {
      const refrescar = () => { form.querySelector('#lWms').innerHTML = lista(); LS.set('wms', S.wms); };
      const nueva = w => { w.id = uid(); w.on = true; S.wms.push(w); anadirWMSCapa(w); refrescar(); };
      form.querySelector('#cRej').onchange = ev => { S.rejilla = ev.target.checked; pintarRejilla(); };
      form.querySelector('#cViento').onchange = ev => ponerViento(ev.target.checked);
      form.querySelector('#cRep').onchange = ev => { S.repetidores = ev.target.checked; LS.set('repetidores', S.repetidores); pintarRepetidores(); };
      form.onclick = ev => {
        const p = ev.target.closest('[data-p]'); if (p) return nueva(Object.assign({}, PRESETS[+p.dataset.p]));
        const d = ev.target.closest('[data-del]');
        if (d) { const id = d.dataset.del; if (map.getLayer('wms-' + id)) { map.removeLayer('wms-' + id); map.removeSource('wms-' + id); } S.wms = S.wms.filter(w => w.id !== id); return refrescar(); }
        if (ev.target.id === 'addWms') {
          const url = form.url.value.trim(), capa = form.capa.value.trim();
          if (!url || !capa) return toast('Pon la URL y el nombre de la capa');
          nueva({ nombre: capa, url, capa }); form.url.value = ''; form.capa.value = '';
        }
      };
      form.onchange = ev => {
        const id = ev.target.dataset && ev.target.dataset.w; if (!id) return;
        const w = S.wms.find(x => x.id === id); w.on = ev.target.checked;
        if (map.getLayer('wms-' + id)) map.setLayoutProperty('wms-' + id, 'visibility', w.on ? 'visible' : 'none');
        LS.set('wms', S.wms);
      };
    }
  });
};

/* ---------- planos: guardar, abrir, situación nueva, exportar ---------- */
$('#planChip').onclick = () => {
  const filas = () => Object.values(planes()).sort((a, b) => (b.mod || 0) - (a.mod || 0)).map(p => `<div class="fila"><span class="t">${esc(p.titulo)} · Sit. ${p.sitac}<br><small>${esc(p.lugar || 'sin lugar')} · ${new Date(p.mod || p.creado).toLocaleString('es-ES', { dateStyle: 'short', timeStyle: 'short' })}${p.id === S.plan.id ? ' · abierto' : ''}</small></span>${p.id === S.plan.id ? '' : `<button type="button" class="b2" data-ab="${p.id}">Abrir</button><button type="button" class="b2" data-bo="${p.id}">${ico('trash')}</button>`}</div>`).join('');
  modal({
    titulo: 'Plano',
    cuerpo: `<label>Título<input type="text" name="titulo" value="${esc(S.plan.titulo)}"></label>
      <div class="grid2"><label>Lugar<input type="text" name="lugar" value="${esc(S.plan.lugar)}"></label><label>Mando o autor<input type="text" name="autor" value="${esc(S.plan.autor)}"></label></div>
      <label>Situación nº<input type="number" name="sitac" min="1" value="${S.plan.sitac}"></label>
      <div class="grid2"><button type="button" class="b2" data-x="sit">Nueva situación (copia)</button><button type="button" class="b2" data-x="nuevo">Plano nuevo en blanco</button>
      <button type="button" class="b2" data-x="geojson">Exportar GeoJSON</button><button type="button" class="b2" data-x="kml">Exportar KML (Google Earth)</button>
      <button type="button" class="b2" data-x="imp">Importar GeoJSON</button></div><input type="file" id="fImp" accept=".geojson,.json,application/json" hidden>
      <div><div class="nota" style="margin-bottom:6px">Planos en este dispositivo</div><div class="lista" id="lPlanes">${filas()}</div></div>
      <p class="nota">Visor GOM v${VERSION} · todo se guarda solo en este dispositivo.</p>`,
    botones: [{ t: 'Cancelar', v: 'cancel' }, { t: 'Guardar', v: 'ok', cls: 'pri' }],
    alAbrir: form => {
      const datos = () => { S.plan.titulo = form.titulo.value.trim() || 'Plano táctico'; S.plan.lugar = form.lugar.value.trim(); S.plan.autor = form.autor.value.trim(); S.plan.sitac = Math.max(1, parseInt(form.sitac.value, 10) || 1); };
      form.onsubmit = ev => { ev.preventDefault(); if (ev.submitter && ev.submitter.value === 'ok') { datos(); guardar(); ui(); } form.cerrar({ v: 'x' }); };
      form.onclick = async ev => {
        const x = ev.target.closest('[data-x]'), ab = ev.target.closest('[data-ab]'), bo = ev.target.closest('[data-bo]');
        if (x) {
          const k = x.dataset.x;
          if (k === 'sit') { datos(); guardarYa(); abrirPlan(Object.assign(clone(S.plan), { id: uid(), sitac: S.plan.sitac + 1, creado: Date.now() })); form.cerrar({}); return toast(`Situación ${S.plan.sitac} creada a partir de la anterior`); }
          if (k === 'nuevo') { datos(); guardarYa(); const vm = enHoja() ? S.plan.vistaMapa : null; abrirPlan(planNuevo({ vista: vm })); form.cerrar({}); return toast('Plano nuevo'); }
          if ((k === 'geojson' || k === 'kml') && S.plan.features.some(f => f.hoja)) toast('Se exporta el plano del mapa. La hoja en blanco se comparte como imagen');
          if (k === 'geojson') { datos(); return entregar(new Blob([JSON.stringify(aGeoJSON(), null, 1)], { type: 'application/geo+json' }), nombreFichero('geojson')); }
          if (k === 'kml') { datos(); return entregar(new Blob([aKML()], { type: 'application/vnd.google-earth.kml+xml' }), nombreFichero('kml')); }
          if (k === 'imp') return form.querySelector('#fImp').click();
        }
        if (ab) { datos(); guardarYa(); abrirPlan(planes()[ab.dataset.ab]); form.cerrar({}); return; }
        if (bo) {
          if (bo.dataset.ok !== '1') { bo.dataset.ok = '1'; bo.textContent = '¿Borrar?'; return; }
          const p = planes(); delete p[bo.dataset.bo]; LS.set('planes', p); form.querySelector('#lPlanes').innerHTML = filas();
        }
      };
      form.querySelector('#fImp').onchange = async ev => {
        const fi = ev.target.files[0]; if (!fi) return;
        try { const js = JSON.parse(await fi.text()); importar(js); form.cerrar({}); }
        catch (err) { toast('El fichero no es un GeoJSON válido'); }
      };
    }
  });
};
function guardarYa() { clearTimeout(tGuardar); S.plan.vista = { c: map.getCenter().toArray(), z: map.getZoom(), b: map.getBearing(), p: map.getPitch() }; S.plan.mod = Date.now(); const p = planes(); p[S.plan.id] = S.plan; LS.set('planes', p); }
function abrirPlan(p) {
  S.plan = p; S.hist = []; S.redo = []; seleccionar(null); cancelarDibujo();
  S.base = p.hoja ? 'hoja' : baseMapa(); soltarHoja();
  if (p.vista) irVista(p.vista);
  aplicarBase();
  guardarYa(); LS.set('actual', p.id); render(); ui();
}
const nombreFichero = ext => `${(S.plan.titulo || 'plano').replace(/[^\wáéíóúñü\- ]/gi, '').trim().replace(/\s+/g, '_')}_sit${S.plan.sitac}_${new Date().toISOString().slice(0, 16).replace(/[-:T]/g, '')}.${ext}`;
function aGeoJSON() {
  const meta = { titulo: S.plan.titulo, lugar: S.plan.lugar, autor: S.plan.autor, sitac: S.plan.sitac };
  if (S.plan.mando) meta.mando = limpiarMando(S.plan.mando, Object.fromEntries(S.plan.features.filter(f => f.t === 'pol' && !f.hoja).map(f => [f.id, f.id])));
  return {
    type: 'FeatureCollection', pizarra: { version: 1, plan: meta },
    features: S.plan.features.filter(f => !f.hoja).map(f => {
      const geom = f.t === 'zona' ? { type: 'Polygon', coordinates: [circulo(f.c, f.r, 96)] } : f.t === 'lin' ? { type: 'LineString', coordinates: f.cs } : f.t === 'pol' ? { type: 'Polygon', coordinates: [[...f.cs, f.cs[0]]] } : { type: 'Point', coordinates: f.c };
      const ha = f.t === 'pol' ? +(area(f.cs) / 1e4).toFixed(3) : f.t === 'zona' ? +(Math.PI * f.r * f.r / 1e4).toFixed(3) : null;
      const nombre = f.t === 'zona' ? `${TIPOZ[f.tipo]} ${f.r} m${f.titulo ? ' · ' + f.titulo : ''}` : f.t === 'sym' ? findSym(f.cat, f.sid).nombre : f.t === 'txt' ? f.txt : f.t === 'pol' ? f.nombre : (f.flecha ? 'Flecha' : 'Línea');
      return { type: 'Feature', geometry: geom, properties: { tipo: f.t, nombre, hectareas: ha, etiqueta: f.etq || '', medios: f.medios || '', color: f.color || '', simbologia: f.cat || '', _m: f } };
    })
  };
}
function importar(js) {
  if (!js || !Array.isArray(js.features)) throw new Error('no');
  const fs = js.features.map(x => x.properties && x.properties._m).filter(Boolean);
  if (!fs.length) return toast('Solo se pueden importar planos exportados desde Visor GOM');
  const meta = (js.pizarra && js.pizarra.plan) || {};
  guardarYa();
  const ids = {};   // al importar cambian los id: los datos de mando de cada sector siguen al suyo
  fs.forEach(f => { const id = uid(); if (f.t === 'pol') ids[f.id] = id; f.id = id; });
  abrirPlan(planNuevo(Object.assign({ titulo: meta.titulo || 'Plano importado', lugar: meta.lugar || '', autor: meta.autor || '', sitac: meta.sitac || 1, features: fs, vista: null }, meta.mando ? { mando: limpiarMando(meta.mando, ids) } : {})));
  const b = new maplibregl.LngLatBounds();
  fs.forEach(f => (f.cs || [f.c]).forEach(c => b.extend(c)));
  if (!b.isEmpty()) map.fitBounds(b, { padding: 120, maxZoom: 17 });
  toast(`Importados ${fs.length} elementos`);
}
const kcol = (hex, al) => { const h = (hex || '#ffffff').slice(1); return al + h.slice(4, 6) + h.slice(2, 4) + h.slice(0, 2); };
const xesc = s => String(s ?? '').replace(/[<>&]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]));
function aKML() {
  const cs = a => a.map(c => `${c[0]},${c[1]},0`).join(' ');
  const pm = S.plan.features.filter(f => !f.hoja).map(f => {
    if (f.t === 'sym') { const d = findSym(f.cat, f.sid); return `<Placemark><name>${xesc(d.nombre + (f.etq ? ' · ' + f.etq : ''))}</name><description>${xesc(CAT[f.cat] ? CAT[f.cat].largo : f.cat)}</description><Point><coordinates>${cs([f.c])}</coordinates></Point></Placemark>`; }
    if (f.t === 'txt') return `<Placemark><name>${xesc(f.txt)}</name><Point><coordinates>${cs([f.c])}</coordinates></Point></Placemark>`;
    if (f.t === 'zona') return `<Placemark><name>${xesc(TIPOZ[f.tipo] + ' ' + f.r + ' m' + (f.titulo ? ' · ' + f.titulo : ''))}</name><Style><LineStyle><color>${kcol(f.color, 'ff')}</color><width>3</width></LineStyle><PolyStyle><color>${kcol(f.color, '44')}</color></PolyStyle></Style><Polygon><outerBoundaryIs><LinearRing><coordinates>${cs(circulo(f.c, f.r, 96))}</coordinates></LinearRing></outerBoundaryIs></Polygon></Placemark>`;
    if (f.t === 'lin') return `<Placemark><name>${f.flecha ? 'Flecha' : 'Línea'}</name><Style><LineStyle><color>${kcol(f.color, 'ff')}</color><width>${f.w}</width></LineStyle></Style><LineString><tessellate>1</tessellate><coordinates>${cs(f.cs)}</coordinates></LineString></Placemark>`;
    return `<Placemark><name>${xesc(f.nombre)}</name><description>${xesc(f.medios)}</description><Style><LineStyle><color>${kcol(f.color, 'ff')}</color><width>3</width></LineStyle><PolyStyle><color>${kcol(f.color, '55')}</color></PolyStyle></Style><Polygon><tessellate>1</tessellate><outerBoundaryIs><LinearRing><coordinates>${cs([...f.cs, f.cs[0]])}</coordinates></LinearRing></outerBoundaryIs></Polygon></Placemark>`;
  }).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<kml xmlns="http://www.opengis.net/kml/2.2"><Document><name>${xesc(S.plan.titulo + ' · Situación ' + S.plan.sitac)}</name><description>${xesc((S.plan.lugar || '') + ' · ' + new Date().toLocaleString('es-ES'))}</description>\n${pm}\n</Document></kml>`;
}
async function entregar(blob, nombre, texto) {
  const file = new File([blob], nombre, { type: blob.type });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file], title: nombre, text: texto || '' }); return; }
    catch (e) { if (e.name === 'AbortError') return; }
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = nombre; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 3000);
  toast('Descargado: ' + nombre);
}

/* ---------- mando: víctimas y orden SMES (panel opcional) ---------- */
// Listas del Manual GOM de Bomberos de Oviedo (2021): objetivos, pág. 15; tareas, pág. 14.
const MISIONES = [
  ['Mando', ['activar PMA o tomar el mando', 'sectorizar', 'asegurar la seguridad de los intervinientes']],
  ['Personas', ['salvar', 'evitar que empeoren las víctimas', 'limitar su aumento', 'organizar la cadena sanitaria', 'confinar', 'evacuar']],
  ['Incendio', ['parar la propagación', 'apagar', 'defender puntos sensibles', 'evitar una explosión', 'limitar sus efectos']],
  ['Agua', ['asegurar el suministro de agente extintor']],
  ['Riesgo tecnológico', ['identificar el producto', 'red de medición', 'evitar o limitar la contaminación', 'parar la fuga']],
  ['Otros', ['controlar accesos', 'asegurar la circulación', 'limpiar casas', 'alojar a evacuados', 'asegurar instalaciones']]
];
const TAREAS = [
  ['Mando', ['reconocimiento', 'punto de situación', 'relevo de mando']],
  ['Personas', ['rescate', 'puesta en seguridad', 'evacuación', 'confinamiento', 'rastreo', 'búsqueda', 'perímetro de seguridad', 'crear PSA', 'gestionar PSA', 'atención a víctimas', 'excarcelación']],
  ['Incendio', ['línea preventiva', 'corte de propagación interior', 'corte exterior', 'ataque', 'ataque interior', 'ataque exterior', 'agua, humectante o espuma', 'refrigeración', 'cortinas de agua', 'defensa de punto sensible']],
  ['Agua', ['línea de abastecimiento', 'norias', 'abastecimiento desde…', 'reserva de espumógeno']],
  ['Riesgo tecnológico', ['zonificación', 'identificación', 'medir explosividad', 'medir toxicidad', 'barrera de contención', 'contención en alcantarillado', 'taponamiento', 'EPI nivel 2 o 3', 'descontaminación']],
  ['Otros', ['cortar árboles', 'proteger techos', 'achicar', 'limpiar']]
];
const LISTAS = { mis: MISIONES, eje: TAREAS };
const mayus = s => s.charAt(0).toUpperCase() + s.slice(1);

// Los datos van en S.plan.mando. Los planos anteriores a la v0.21 no lo tienen y no se crea hasta que se escribe algo.
const mandoDe = m => Object.assign({ sit: '', mis: [], eje: [], seg: '', pre: '', ped: '', sectores: {} }, m || {});
const mando = () => mandoDe(S.plan.mando);
function editarMando(fn) { const m = mando(); fn(m); S.plan.mando = m; guardar(); }
// Al exportar e importar: solo los campos conocidos y solo los sectores de `ids` (id antiguo -> id nuevo)
function limpiarMando(m, ids) {
  const tx = (v, n) => typeof v === 'string' ? v.slice(0, n) : '', arr = v => Array.isArray(v) ? v : [], sectores = {};
  const sec = (m && m.sectores) || {};
  for (const [viejo, nuevo] of Object.entries(ids)) {
    if (!Object.prototype.hasOwnProperty.call(sec, viejo) || !sec[viejo]) continue;
    sectores[nuevo] = { jefe: tx(sec[viejo].jefe, 20), canal: tx(sec[viejo].canal, 20) };
  }
  return {
    sit: tx(m.sit, 400), seg: tx(m.seg, 300), pre: tx(m.pre, 300), ped: tx(m.ped, 300), sectores,
    mis: arr(m.mis).map(v => tx(v, 80)).filter(Boolean),
    eje: arr(m.eje).filter(Boolean).map(l => ({ q: tx(l.q, 20), t: tx(l.t, 80) })).filter(l => l.t)
  };
}
const sectoresVista = () => visibles().filter(f => f.t === 'pol');
// ¿ha escrito el mando algo? Las víctimas solas no cuentan: salen de los símbolos aunque nunca se abra el panel
function hayOrden() {
  const m = mando();
  return !!(m.sit.trim() || m.mis.length || m.eje.length || m.seg.trim() || m.pre.trim() || m.ped.trim() || lineasSectores(m).length);
}

/* víctimas: suma de los símbolos «Personas» de la vista abierta (mapa u hoja), para no contar dos veces las mismas */
const V_TRI = [['N', 'Negro', 'negra', 'negras', '#111111'], ['R', 'Rojo', 'roja', 'rojas', '#e60000'], ['A', 'Amarillo', 'amarilla', 'amarillas', '#fdd835'], ['V', 'Verde', 'verde', 'verdes', '#2db82d'], ['', 'Sin triaje', 'sin triaje', 'sin triaje', '#8796a6']];
const V_UBI = [['X', 'Atrapados', 'atrapada', 'atrapadas'], ['C', 'Confinados', 'confinada', 'confinadas'], ['E', 'Evacuados', 'evacuada', 'evacuadas'], ['D', 'Desaparecidos', 'desaparecida', 'desaparecidas'], ['', 'Sin indicar', 'sin ubicación', 'sin ubicación']];
function contarVictimas(fs) {
  const r = { total: 0, tri: { N: 0, R: 0, A: 0, V: 0, '': 0 }, ubi: { X: 0, C: 0, E: 0, D: 0, '': 0 }, duda: 0, impl: 0, implDuda: 0, ilegibles: 0, hay: false };
  for (const f of fs || visibles()) {
    if (f.t !== 'sym' || !esPersonas(findSym(f.cat, f.sid))) continue;
    r.hay = true;
    const m = String(f.ti ?? '').trim().match(RE_PERSONAS);
    if (!m) { r.ilegibles++; continue; }
    const n = m[1] === '' ? 1 : +m[1];
    if (m[3] === 'I') { r.impl += n; if (m[4]) r.implDuda += n; continue; }
    r.total += n; r.tri[m[2]] += n; r.ubi[m[3]] += n; if (m[4]) r.duda += n;
  }
  return r;
}
const otraVista = () => contarVictimas(S.plan.features.filter(f => !!f.hoja !== enHoja()));
const nombreVista = h => h ? 'la hoja en blanco' : 'el mapa';
function textoVictimas(v) {
  const lista = (defs, c) => defs.filter(d => c[d[0]]).map(d => `${c[d[0]]} ${c[d[0]] === 1 ? d[2] : d[3]}`).join(', ');
  const p = [];
  if (v.total) p.push(`${v.total} ${v.total === 1 ? 'víctima' : 'víctimas'}: ${lista(V_TRI, v.tri)}; ${lista(V_UBI, v.ubi)}${v.duda ? ` (incluye ${v.duda} sin confirmar)` : ''}`);
  if (v.impl) p.push(`${v.impl} ${v.impl === 1 ? 'implicado' : 'implicados'}${v.implDuda ? ` (${v.implDuda} sin confirmar)` : ''}`);
  return p.join('. ');
}
// «Rellenar» deja un recuento escrito en Situación; aquí se mira si el plano ha cambiado desde entonces
function situacionVieja() {
  const m = mando();
  return !!(m.propV && m.propH === enHoja() && m.sit.includes(m.propV) && m.propV !== textoVictimas(contarVictimas()));
}
function rellenarSituacion() {
  const v = textoVictimas(contarVictimas()), tit = S.plan.titulo && S.plan.titulo !== 'Plano táctico' ? S.plan.titulo : '';
  const prop = [tit, S.plan.lugar, v].filter(Boolean).join('. ');
  if (!prop) return toast('Aún no hay título, lugar ni víctimas en el plano');
  editarMando(m => {
    // lo que haya escrito el mando no se borra: solo se cambia lo que puso antes «Rellenar»
    if (m.prop && m.sit.includes(m.prop)) m.sit = m.sit.replace(m.prop, () => prop);
    else if (m.propV && m.sit.includes(m.propV)) m.sit = m.sit.replace(m.propV, () => v);
    else if (!m.sit.includes(prop)) m.sit = m.sit.trim() ? m.sit.trim() + '\n' + prop : prop;
    m.prop = prop; m.propV = v; m.propH = enHoja();
  });
  $('#mando [data-k=sit]').value = mando().sit; mandoVivo();
}

/* textos comunes a la imagen y al informe */
function lineasSectores(m) {
  return sectoresVista().map(f => { const s = m.sectores[f.id] || {}, j = (s.jefe || '').trim(), c = (s.canal || '').trim(); return j || c ? `${f.nombre || 'Sector'}: ${[j && 'jefe ' + j, c && 'canal ' + c].filter(Boolean).join(' · ')}` : ''; }).filter(Boolean);
}
const lineasMision = m => m.mis.map((t, i) => `${i + 1}. ${mayus(t)}`);
const lineasEjecucion = m => m.eje.map(l => (l.q || '').trim() ? `${l.q.trim()}: ${l.t}` : mayus(l.t));
function textoInforme() {
  const m = mando(), v = contarVictimas(), tv = textoVictimas(v), b = [], una = s => s.trim().replace(/\s*\n\s*/g, '. ');
  const bloque = (t, ls) => { ls = ls.filter(Boolean); if (ls.length) b.push(`${t}: ${ls.join('\n')}`); };
  bloque('ESTOY', [[S.plan.autor, S.plan.lugar].filter(Boolean).join(' · ')]);
  bloque('VEO', [una(m.sit), tv && !m.sit.includes(tv) ? tv : '', v.ilegibles ? `${v.ilegibles} símbolo(s) de personas sin contar` : '', v.hay && otraVista().hay ? `(Víctimas marcadas en ${nombreVista(enHoja())})` : '']);
  bloque('PREVEO', [una(m.pre)]);
  bloque('HAGO', [m.mis.length ? 'Misión: ' + lineasMision(m).join(' ') : '', ...lineasEjecucion(m), ...lineasSectores(m), m.seg.trim() ? 'Seguridad: ' + una(m.seg) : '']);
  bloque('PIDO', [una(m.ped)]);
  return b.join('\n\n');
}

/* panel */
let mandoAbierto = false, mandoPlan = null, mandoSec = '';
const verTodas = { mis: false, eje: false };
let frec = { mis: [], eje: [] };
// primero las más usadas en este dispositivo; hasta que haya uso, la primera de cada grupo del manual
function calcularFrecuentes() {
  const uso = LS.get('mandoUso', {});
  for (const k of ['mis', 'eje']) {
    const u = uso[k] || {}, base = [...LISTAS[k].map(g => g[1][0]), ...LISTAS[k].flatMap(g => g[1].slice(1))];
    frec[k] = base.map((t, i) => [t, i]).sort((a, b) => (u[b[0]] || 0) - (u[a[0]] || 0) || a[1] - b[1]).slice(0, 6).map(e => e[0]);
  }
}
function anotarUso(k, t) { if (!LISTAS[k].some(g => g[1].includes(t))) return; const u = LS.get('mandoUso', {}); u[k] = u[k] || {}; u[k][t] = (u[k][t] || 0) + 1; LS.set('mandoUso', u); }
function abrirMando(si) {
  mandoAbierto = si;
  $('#mando').classList.toggle('hidden', !si); $('#bMando').classList.toggle('on', si); document.body.classList.toggle('mando', si);
  if (si) { verTodas.mis = verTodas.eje = false; calcularFrecuentes(); pintarMando(); }
}
function pintarMando() {
  const m = mando(), area = (k, ph, max, filas) => `<textarea data-k="${k}" rows="${filas}" maxlength="${max}" placeholder="${ph}">${esc(m[k])}</textarea>`;
  const lista = (k, t, ph) => `<section><h3>${t}</h3><div class="ops" id="mOps-${k}"></div><div class="otra"><input type="text" id="mOtra-${k}" maxlength="80" placeholder="${ph}" enterkeyhint="done"><button type="button" class="b3" data-otra="${k}">Añadir</button></div><div class="lista" id="mLin-${k}"></div></section>`;
  mandoPlan = S.plan.id; mandoSec = null;
  $('#mando').innerHTML = `<div class="cab"><b>Mando</b><button type="button" class="btn" data-m="cerrar" aria-label="Cerrar">${ico('x')}</button></div><div class="cuerpo">
    <section id="mVic"></section>
    <section><h3>Situación<button type="button" class="b3" data-m="rellenar">Rellenar</button></h3><p class="nota aviso hidden" id="mVieja">El recuento de víctimas escrito aquí ya no coincide con el plano. Pulsa «Rellenar» para actualizarlo.</p>${area('sit', 'Qué pasa', 400, 5)}</section>
    ${lista('mis', 'Misión', 'Otra misión')}
    ${lista('eje', 'Ejecución', 'Otra tarea')}
    <section><h3>Seguridad</h3>${area('seg', 'Riesgos y medidas', 300, 2)}</section>
    <section id="mSec"></section>
    <section><h3>Para el informe (opcional)</h3><label>Preveo${area('pre', '', 300, 2)}</label><label>Pido${area('ped', '', 300, 2)}</label><button type="button" class="b3" data-m="informe">Leer o copiar el informe</button></section></div>`;
  pintarLista('mis'); pintarLista('eje'); mandoVivo();
}
function pintarLista(k) {
  const m = mando(), op = t => `<button type="button" class="op ${k === 'mis' && m.mis.includes(t) ? 'on' : ''}" data-op="${k}" data-t="${esc(t)}">${esc(mayus(t))}</button>`;
  $(`#mOps-${k}`).innerHTML = (verTodas[k] ? LISTAS[k].map(([g, ts]) => `<span class="gr">${g}</span>${ts.map(op).join('')}`).join('') : frec[k].map(op).join('')) + `<button type="button" class="op mas" data-todas="${k}">${verTodas[k] ? 'Ver menos' : 'Ver todas'}</button>`;
  $(`#mLin-${k}`).innerHTML = m[k].map((l, i) => `<div class="ln">${k === 'mis' ? `<b>${i + 1}</b><span class="t">${esc(mayus(l))}</span>${i ? `<button type="button" class="btn" data-sube="${i}" aria-label="Subir prioridad">${ico('up')}</button>` : ''}` : `<input type="text" data-q="${i}" maxlength="20" placeholder="Quién" aria-label="Quién" value="${esc(l.q)}"><span class="t">${esc(mayus(l.t))}</span>`}<button type="button" class="btn" data-quita="${k}" data-i2="${i}" aria-label="Quitar">${ico('x')}</button></div>`).join('');
}
// lo que depende del dibujo: se rehace en cada render() sin tocar los campos en los que se está escribiendo
function mandoVivo() {
  if (!mandoAbierto) return;
  if (mandoPlan !== S.plan.id) return pintarMando();
  const v = contarVictimas(), otra = otraVista(), fila = (n, c, col) => `<div>${col ? `<i style="background:${col}"></i>` : ''}${n}<b>${c}</b></div>`;
  $('#mVic').innerHTML = `<h3>Víctimas<span class="total">${v.total}</span></h3>` + (v.total ? `<div class="cuentas"><section>${V_TRI.map(d => fila(d[1], v.tri[d[0]], d[4])).join('')}</section><section>${V_UBI.map(d => fila(d[1], v.ubi[d[0]])).join('')}</section></div>` : '')
    + (v.duda ? `<p class="nota aviso">Incluye ${v.duda} sin confirmar</p>` : '')
    + (v.impl ? `<div class="cuentas">${fila('Implicados (aparte)', v.impl)}</div>${v.implDuda ? `<p class="nota aviso">Implicados sin confirmar: ${v.implDuda}</p>` : ''}` : '')
    + (v.ilegibles ? `<p class="nota aviso">${v.ilegibles} símbolo(s) «Personas» sin contar: su texto no lleva número, triaje y ubicación. Tócalos y pulsa «Texto».</p>` : '')
    + `<p class="nota">Suma los símbolos «Personas» ${enHoja() ? 'de la hoja en blanco' : 'del mapa'}.${otra.hay ? ` En ${nombreVista(!enHoja())} hay otras ${otra.total} que no se suman aquí.` : ''}</p>`;
  $('#mVieja').classList.toggle('hidden', !situacionVieja());
  const ss = sectoresVista(), clave = JSON.stringify(ss.map(f => [f.id, f.nombre, f.medios, f.color]));
  if (clave === mandoSec) return;
  mandoSec = clave;
  const m = mando();
  $('#mSec').innerHTML = '<h3>Sectores</h3>' + (ss.map(f => { const s = m.sectores[f.id] || {}; return `<div class="sec" style="border-color:${esc(f.color)}"><b>${esc(f.nombre || 'Sector')}</b>${f.medios ? `<p>${esc(f.medios)}</p>` : ''}<div class="grid2"><label>Jefe (indicativo)<input type="text" data-sec="${esc(f.id)}" data-c="jefe" maxlength="20" value="${esc(s.jefe || '')}"></label><label>Canal<input type="text" data-sec="${esc(f.id)}" data-c="canal" maxlength="20" value="${esc(s.canal || '')}"></label></div></div>`; }).join('') || `<p class="nota">No hay sectores dibujados en ${nombreVista(enHoja())}.</p>`);
}
function anadirLinea(k, t) {
  t = t.trim(); if (!t) return;
  editarMando(m => { if (k === 'eje') m.eje.push({ q: '', t }); else if (!m.mis.includes(t)) m.mis.push(t); });
  anotarUso(k, t); pintarLista(k);
}
function anadirOtra(k) { const i = $(`#mOtra-${k}`); anadirLinea(k, i.value); i.value = ''; }
$('#bMando').onclick = () => abrirMando(!mandoAbierto);
$('#mando').oninput = e => {
  const d = e.target.dataset, val = e.target.value;
  if (d.k) { editarMando(m => { m[d.k] = val; }); if (d.k === 'sit') $('#mVieja').classList.toggle('hidden', !situacionVieja()); }
  else if (d.q != null) editarMando(m => { m.eje[+d.q].q = val; });
  else if (d.sec) editarMando(m => { m.sectores[d.sec] = Object.assign({ jefe: '', canal: '' }, m.sectores[d.sec], { [d.c]: val }); });
};
$('#mando').onkeydown = e => { if (e.key === 'Enter' && e.target.id.startsWith('mOtra-')) { e.preventDefault(); anadirOtra(e.target.id.slice(6)); } };
$('#mando').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset;
  if (d.m === 'cerrar') return abrirMando(false);
  if (d.m === 'rellenar') return rellenarSituacion();
  if (d.m === 'informe') return verInforme();
  if (d.todas) { verTodas[d.todas] = !verTodas[d.todas]; return pintarLista(d.todas); }
  if (d.otra) return anadirOtra(d.otra);
  if (d.sube) { editarMando(m => { const i = +d.sube; [m.mis[i - 1], m.mis[i]] = [m.mis[i], m.mis[i - 1]]; }); return pintarLista('mis'); }
  if (d.quita) { editarMando(m => { m[d.quita].splice(+d.i2, 1); }); return pintarLista(d.quita); }
  if (d.op) {
    // las que acaban en «…» hay que completarlas: pasan al campo de texto
    if (d.t.endsWith('…')) { const i = $(`#mOtra-${d.op}`); i.value = d.t.slice(0, -1) + ' '; return i.focus(); }
    if (d.op === 'mis' && mando().mis.includes(d.t)) { editarMando(m => { m.mis = m.mis.filter(t => t !== d.t); }); return pintarLista('mis'); }
    anadirLinea(d.op, d.t);
  }
};
function verInforme() {
  const t = textoInforme();
  if (!t) return toast('Aún no hay datos para el informe');
  modal({
    titulo: 'Informe', cuerpo: `<textarea class="informe" readonly>${esc(t)}</textarea><button type="button" class="b2" id="cpInf">Copiar</button>`,
    botones: [{ t: 'Cerrar', v: 'ok', cls: 'pri' }],
    alAbrir: form => { form.querySelector('#cpInf').onclick = async () => { try { await navigator.clipboard.writeText(t); toast('Informe copiado'); } catch (e) { form.querySelector('textarea').select(); toast('Mantén pulsado el texto para copiarlo'); } }; }
  });
}

/* franja de la imagen: orden SMES y recuadro de víctimas, por debajo del plano. Devuelve null si no hay nada */
function franjaMando(W, k) {
  const m = mando(), v = contarVictimas(), x = mk(1, 1).getContext('2d');
  const F = (p, t) => `${p} ${t * k}px system-ui,sans-serif`, pad = 14 * k, hueco = 24 * k, LN = 21 * k;
  const partir = (t, ancho) => {
    x.font = F(500, 15); const out = [];
    for (const par of t.split('\n')) {
      let l = '';
      for (let p of par.split(/\s+/).filter(Boolean)) {
        if (l && x.measureText(l + ' ' + p).width > ancho) { out.push(l); l = ''; }
        while (x.measureText(p).width > ancho && p.length > 1) { let n = p.length; while (n > 1 && x.measureText(p.slice(0, n)).width > ancho) n--; out.push(p.slice(0, n)); p = p.slice(n); }
        l = l ? l + ' ' + p : p;
      }
      if (l) out.push(l);
    }
    return out;
  };
  const col1 = [['SITUACIÓN', [m.sit.trim()]], ['MISIÓN', lineasMision(m)]], col2 = [['EJECUCIÓN', [...lineasEjecucion(m), ...lineasSectores(m)]], ['SEGURIDAD', [m.seg.trim()]]];
  const lleno = c => c.map(([t, ls]) => [t, ls.filter(Boolean)]).filter(b => b[1].length);
  let cols = [lleno(col1), lleno(col2)].filter(c => c.length);
  if (!cols.length && !v.hay) return null;
  const ancha = W / k >= 900, vw = v.hay ? (ancha && cols.length ? 330 * k : W - pad * 2) : 0;
  if (!ancha && cols.length > 1) cols = [cols.flat()];
  const alLado = ancha && cols.length && vw, util = W - pad * 2 - (alLado ? vw + hueco : 0), cw = cols.length ? (util - hueco * (cols.length - 1)) / cols.length : 0;
  const bl = cols.map(c => c.map(([t, ls]) => [t, ls.flatMap(l => partir(l, cw))]));
  const altoCol = c => c.reduce((s, b) => s + 20 * k + b[1].length * LN + 10 * k, 0);
  const otra = v.hay && otraVista().hay;
  const pies = [v.duda ? `Incluye ${v.duda} sin confirmar` : '', v.impl ? `Implicados (aparte): ${v.impl}${v.implDuda ? ` · ${v.implDuda} sin confirmar` : ''}` : '', v.ilegibles ? `${v.ilegibles} símbolo(s) sin contar` : '', otra ? `Solo las marcadas en ${nombreVista(enHoja())}` : ''].filter(Boolean);
  const vh = v.hay ? 40 * k + (v.total ? 5 * LN : 0) + pies.length * 19 * k + 14 * k : 0, tx = cols.length ? Math.max(...bl.map(altoCol)) : 0;
  const alto = Math.ceil(pad * 2 + (alLado ? Math.max(vh, tx) : vh + (vh && tx ? 12 * k : 0) + tx));
  const pintar = (g, y0) => {
    g.save(); g.textAlign = 'left'; g.textBaseline = 'top';
    g.fillStyle = '#0c1117'; g.fillRect(0, y0, W, alto); g.fillStyle = '#d7262b'; g.fillRect(0, y0, W, 3 * k);
    if (v.hay) {
      const bx = alLado ? W - pad - vw : pad, by = y0 + pad, ip = 12 * k, sub = (vw - ip * 2 - hueco) / 2;
      g.fillStyle = '#16202c'; g.strokeStyle = '#3a4c60'; g.lineWidth = k; g.beginPath(); g.roundRect ? g.roundRect(bx, by, vw, vh, 8 * k) : g.rect(bx, by, vw, vh); g.fill(); g.stroke();
      g.font = F(800, 13); g.fillStyle = '#9cc7ff'; g.fillText('VÍCTIMAS', bx + ip, by + 14 * k);
      g.font = F(800, 24); g.fillStyle = '#fff'; g.textAlign = 'right'; g.fillText(String(v.total), bx + vw - ip, by + 8 * k); g.textAlign = 'left';
      let y = by + 40 * k;
      if (v.total) {
        [[V_TRI, v.tri], [V_UBI, v.ubi]].forEach(([defs, c], j) => defs.forEach((d, i) => {
          const px = bx + ip + j * (sub + hueco), py = y + i * LN, n = c[d[0]]; let tx0 = px;
          if (d[4]) { g.beginPath(); g.arc(px + 6 * k, py + 8 * k, 5.5 * k, 0, 7); g.fillStyle = d[4]; g.fill(); g.strokeStyle = '#fff'; g.lineWidth = k; g.stroke(); tx0 += 18 * k; }
          g.font = F(n ? 700 : 500, 14); g.fillStyle = n ? '#fff' : '#93a4b6'; g.fillText(d[1], tx0, py); g.textAlign = 'right'; g.fillText(String(n), px + sub, py); g.textAlign = 'left';
        }));
        y += 5 * LN;
      }
      y += 4 * k; g.font = F(600, 13); g.fillStyle = '#ffb74d'; pies.forEach(t => { g.fillText(t, bx + ip, y, vw - ip * 2); y += 19 * k; });
    }
    bl.forEach((c, i) => {
      let y = y0 + pad + (alLado || !vh ? 0 : vh + 12 * k); const px = pad + i * (cw + hueco);
      c.forEach(([t, ls]) => { g.font = F(800, 13); g.fillStyle = '#9cc7ff'; g.fillText(t, px, y); y += 20 * k; g.font = F(500, 15); g.fillStyle = '#fff'; ls.forEach(l => { g.fillText(l, px, y); y += LN; }); y += 10 * k; });
    });
    g.restore();
  };
  return { alto, pintar };
}

/* ---------- compartir PNG ---------- */
async function lugarAuto() {
  const c = map.getCenter();
  try {
    const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&zoom=14&accept-language=es&lat=${c.lat}&lon=${c.lng}`);
    const a = (await r.json()).address || {};
    return [a.hamlet || a.village || a.suburb || a.town || a.city || '', a.municipality || a.city || a.town || a.county || ''].filter((v, i, arr) => v && arr.indexOf(v) === i).join(', ');
  } catch (e) { return ''; }
}
const ahoraLocal = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 16); };
$('#bShare').onclick = () => {
  const conOrden = hayOrden(), conMando = conOrden || contarVictimas().hay;
  modal({
    titulo: 'Compartir imagen del plano',
    cuerpo: `<label>Título<input type="text" name="titulo" value="${esc(S.plan.titulo)}"></label>
      <div class="grid2"><label>Lugar<input type="text" name="lugar" id="iLugar" value="${esc(S.plan.lugar)}" placeholder="Buscando…"></label><label>Mando o autor<input type="text" name="autor" value="${esc(S.plan.autor)}"></label></div>
      <div class="grid2"><label>Fecha y hora<input type="datetime-local" name="fh" value="${ahoraLocal()}"></label><label>Situación nº<input type="number" name="sitac" min="1" value="${S.plan.sitac}"></label></div>
      <label class="chk"><input type="checkbox" name="leyenda" checked>Incluir leyenda</label>
      ${conMando ? `<label class="chk"><input type="checkbox" name="mando" ${conOrden ? 'checked' : ''}>Incluir datos de mando (víctimas y orden)</label>` : ''}${conOrden && situacionVieja() ? '<p class="nota aviso">El texto de «Situación» lleva un recuento de víctimas que ya no coincide con el plano. Actualízalo en «Mando».</p>' : ''}
      <p class="nota">Sale la imagen de lo que ves ahora en pantalla, ${enHoja() ? 'con la cartela y la leyenda. Croquis sin escala.' : 'con la cartela, la escala, el norte y la leyenda.'}</p>`,
    botones: [{ t: 'Cancelar', v: 'cancel' }, { t: 'Descargar', v: 'desc' }, { t: 'Compartir', v: 'ok', cls: 'pri' }],
    alAbrir: async form => { if (!S.plan.lugar) { const l = await lugarAuto(); if (form.isConnected && !form.lugar.value) form.lugar.value = l; } }
  }).then(async r => {
    if (r.v === 'cancel') return;
    const d = r.data;
    S.plan.titulo = d.titulo.trim() || 'Plano táctico'; S.plan.lugar = d.lugar.trim(); S.plan.autor = d.autor.trim(); S.plan.sitac = Math.max(1, parseInt(d.sitac, 10) || 1);
    guardar(); ui();
    toast('Generando imagen…');
    try {
      const blob = await hacerPNG({ fh: d.fh ? new Date(d.fh) : new Date(), leyenda: !!d.leyenda, mando: !!d.mando });
      const nombre = nombreFichero('png');
      if (r.v === 'desc') { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nombre; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 3000); toast('Imagen descargada'); }
      else await entregar(blob, nombre, `${S.plan.titulo} · Situación ${S.plan.sitac}${S.plan.lugar ? ' · ' + S.plan.lugar : ''}\n${enlaceMaps(enHoja() && S.plan.vistaMapa ? S.plan.vistaMapa.c : map.getCenter().toArray())}${d.mando ? '\n\n' + textoInforme() : ''}`);
    } catch (e) { console.error(e); toast('No se pudo generar la imagen'); }
  });
};

function escalaNice(m) { const e = 10 ** Math.floor(Math.log10(m)), f = m / e; return (f >= 5 ? 5 : f >= 2 ? 2 : 1) * e; }
async function hacerPNG(o) {
  const selAntes = S.sel; seleccionar(null);
  await new Promise(r => setTimeout(r, 150));
  if (!map.loaded()) await new Promise(r => map.once('idle', r));
  await new Promise(r => { map.once('render', r); map.triggerRepaint(); });
  const mc = map.getCanvas(), W = mc.width, H = mc.height, k = W / mc.clientWidth;
  // los datos de mando van en una franja añadida por debajo: no tapan el plano ni la leyenda
  const franja = o.mando ? franjaMando(W, k) : null;
  const c = mk(W, H + (franja ? franja.alto : 0)), x = c.getContext('2d');
  x.drawImage(mc, 0, 0);
  const conViento = V.on && V.datos && V.cv && map.getPitch() <= 10;
  if (conViento) x.drawImage(V.cv, 0, 0, W, H);
  if (selAntes) seleccionar(selAntes);
  const F = (peso, t) => `${peso} ${t * k}px system-ui,sans-serif`;
  const caja = (bx, by, bw, bh) => { x.fillStyle = 'rgba(10,14,20,.86)'; x.beginPath(); x.roundRect ? x.roundRect(bx, by, bw, bh, 8 * k) : x.rect(bx, by, bw, bh); x.fill(); };
  const pad = 12 * k;
  // cartela
  const fh = o.fh.toLocaleString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  const lin = [[F(800, 20), S.plan.titulo || 'Plano táctico'], [F(500, 14), `Lugar: ${S.plan.lugar || '—'}`], [F(500, 14), `Fecha y hora: ${fh}`], [F(500, 14), `Situación nº ${S.plan.sitac}${S.plan.autor ? ' · ' + S.plan.autor : ''}`]];
  let cw = 0; lin.forEach(([f, t]) => { x.font = f; cw = Math.max(cw, x.measureText(t).width); });
  const ch = pad * 1.6 + 26 * k + 3 * 20 * k;
  const logos = [$('#logoSepa'), $('#logoBomb')].filter(im => im && im.complete && im.naturalWidth);
  const lh = 46 * k, lw = logos.reduce((t, im) => t + im.naturalWidth / im.naturalHeight * lh + 6 * k, 0);
  caja(pad, pad, cw + pad * 2 + (lw ? lw + pad : 0), ch);
  let lx = pad * 2.2 + cw + pad * 0.6;
  logos.forEach(im => { const w = im.naturalWidth / im.naturalHeight * lh; x.drawImage(im, lx, pad + (ch - lh) / 2, w, lh); lx += w + 6 * k; });
  x.fillStyle = '#d7262b'; x.fillRect(pad, pad, 5 * k, ch);
  x.textBaseline = 'top';
  let yy = pad * 1.8;
  lin.forEach(([f, t], i) => { x.font = f; x.fillStyle = i ? '#dfe6ee' : '#fff'; x.fillText(t, pad * 2.2, yy); yy += i ? 20 * k : 28 * k; });
  // norte
  if (!enHoja()) {
  const nx = W - 44 * k, ny = 46 * k, nr = 24 * k;
  x.fillStyle = 'rgba(10,14,20,.86)'; x.beginPath(); x.arc(nx, ny, nr, 0, Math.PI * 2); x.fill();
  x.save(); x.translate(nx, ny); x.rotate(-rad(map.getBearing()));
  x.beginPath(); x.moveTo(0, -nr * 0.8); x.lineTo(nr * 0.38, nr * 0.35); x.lineTo(0, nr * 0.15); x.lineTo(-nr * 0.38, nr * 0.35); x.closePath(); x.fillStyle = '#d7262b'; x.fill();
  x.font = F(800, 11); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('N', 0, nr * 0.62);
  x.restore(); x.textAlign = 'left';
  }
  // pie
  const ctr = map.getCenter().toArray();
  const usados = [...new Set(visibles().filter(f => f.cat).map(f => f.cat))].map(k2 => CAT[k2] ? CAT[k2].largo + (CAT[k2].provisional ? ' (provisional)' : '') : k2);
  const pie = enHoja() ? `Simbología: ${usados.join(', ') || '—'}  ·  Croquis sin escala  ·  Visor GOM · SEPA` : [`Simbología: ${usados.join(', ') || '—'}`, `ETRS89 / UTM 30N · centro ${fmtUTM(ctr)}`, S.rejilla && S.paso ? `rejilla ${S.paso >= 1000 ? S.paso / 1000 + ' km' : S.paso + ' m'}` : '', `Ortofoto PNOA © IGN`, conViento ? `viento ${V.datos.dia} ${V.datos.hora} (${V.datos.modelo.split(' (')[0]}, Open-Meteo)` : '', `Visor GOM · SEPA`].filter(Boolean).join('  ·  ');
  const ph = 24 * k;
  x.fillStyle = 'rgba(10,14,20,.9)'; x.fillRect(0, H - ph, W, ph);
  x.font = F(500, 11.5); x.fillStyle = '#cfd8e3'; x.textBaseline = 'middle'; x.fillText(pie, pad, H - ph / 2, W - pad * 2);
  // escala
  const by = H - ph - 34 * k;
  if (enHoja()) { /* croquis: sin escala */ } else if (map.getPitch() < 5) {
    const mpp = metrosPx(), m = escalaNice(mpp * 150), px = m / mpp * k;
    caja(pad, by - 6 * k, px + 24 * k + 70 * k, 30 * k);
    const sx = pad + 10 * k, sy = by + 10 * k;
    for (let i = 0; i < 4; i++) { x.fillStyle = i % 2 ? '#fff' : '#111'; x.fillRect(sx + px * i / 4, sy, px / 4, 6 * k); }
    x.strokeStyle = '#fff'; x.lineWidth = 1 * k; x.strokeRect(sx, sy, px, 6 * k);
    x.font = F(700, 12); x.fillStyle = '#fff'; x.textBaseline = 'middle'; x.fillText(fmtD(m), sx + px + 10 * k, sy + 3 * k);
  } else {
    x.font = F(600, 12); const t = 'Vista inclinada: sin escala'; caja(pad, by - 6 * k, x.measureText(t).width + 20 * k, 30 * k); x.fillStyle = '#fff'; x.textBaseline = 'middle'; x.fillText(t, pad + 10 * k, by + 9 * k);
  }
  // leyenda
  if (o.leyenda) {
    const items = [], vistos = new Set();
    visibles().forEach(f => {
      if (f.t === 'sym') { const key = f.cat + ':' + f.sid + ':' + (f.og ? 1 : 0) + (f.ext ? 1 : 0); if (vistos.has(key)) return; vistos.add(key); const d = findSym(f.cat, f.sid); items.push({ img: IMGC[imgSimbolo(f.cat, d, { og: f.og, ext: f.ext })], t: d.nombre + (f.ext ? ' (externo)' : '') + (f.og ? ' (previsto)' : '') }); }
      if (f.t === 'lin' && f.estilo && f.estilo !== 'normal') { const key = 'e:' + f.estilo + (f.og ? 1 : 0); if (!vistos.has(key)) { vistos.add(key); items.push({ col: f.color, t: (EST[f.estilo] ? EST[f.estilo].n : f.estilo) + (f.og ? ' (previsto)' : '') }); } }
      if (f.t === 'zona') items.push({ col: f.color, t: `${TIPOZ[f.tipo]} ${fmtD(f.r)}${f.titulo ? ' — ' + f.titulo : ''}` });
      if (f.t === 'pol') items.push({ col: f.color, t: f.nombre + supTxt(f.cs) + (f.medios ? ' — ' + f.medios.split('\n')[0] : '') });
    });
    if (items.length) {
      const fil = Math.min(items.length, Math.floor((H - ph - 60 * k - (ch + pad * 2)) / (28 * k)));
      const vis = items.slice(0, fil);
      x.font = F(500, 13);
      let lw = x.measureText('Leyenda').width;
      vis.forEach(it => { lw = Math.max(lw, Math.min(x.measureText(it.t).width, 320 * k)); });
      const bw = lw + 56 * k, bh = 34 * k + vis.length * 28 * k + (items.length > vis.length ? 18 * k : 0);
      const bx = W - bw - pad, bty = H - ph - bh - pad;
      caja(bx, bty, bw, bh);
      x.font = F(800, 13); x.fillStyle = '#fff'; x.textBaseline = 'top'; x.fillText('Leyenda', bx + 12 * k, bty + 10 * k);
      vis.forEach((it, i) => {
        const iy = bty + 32 * k + i * 28 * k;
        if (it.img) x.drawImage(it.img, bx + 10 * k, iy - 2 * k, 26 * k, 26 * k);
        else { x.fillStyle = it.col; x.globalAlpha = 0.6; x.fillRect(bx + 12 * k, iy + 2 * k, 22 * k, 18 * k); x.globalAlpha = 1; x.strokeStyle = it.col; x.lineWidth = 2 * k; x.strokeRect(bx + 12 * k, iy + 2 * k, 22 * k, 18 * k); }
        x.font = F(500, 13); x.fillStyle = '#e8eef4'; x.textBaseline = 'middle'; x.fillText(it.t, bx + 44 * k, iy + 11 * k, 320 * k);
      });
      if (items.length > vis.length) { x.font = F(500, 11); x.fillStyle = '#93a4b6'; x.fillText(`… y ${items.length - vis.length} más`, bx + 12 * k, bty + bh - 12 * k); }
    }
  }
  if (franja) franja.pintar(x, H);
  return new Promise((res, rej) => c.toBlob(b => b ? res(b) : rej(new Error('toBlob')), 'image/png'));
}


/* ---------- viento animado (modelo Open-Meteo, orientativo) ---------- */
const V = { on: false, datos: null, cv: null, ctx: null, parts: [], raf: 0, limpiar: false, ult: 0, reloj: 0, dpr: 1 };
const PUNTOS16 = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSO', 'SO', 'OSO', 'O', 'ONO', 'NO', 'NNO'];
const cardinal = d => PUNTOS16[Math.round((((d % 360) + 360) % 360) / 22.5) % 16];
const COLV = [[10, '#e0f7fa'], [20, '#80deea'], [30, '#ffee58'], [45, '#ffa726'], [60, '#ef5350'], [1e9, '#e040fb']];
function vientoTam() { if (!V.cv) return; V.dpr = devicePixelRatio || 1; V.cv.width = Math.round(V.cv.clientWidth * V.dpr); V.cv.height = Math.round(V.cv.clientHeight * V.dpr); V.limpiar = true; }
function vientoLienzo() {
  if (V.cv) return;
  const c = document.createElement('canvas');
  c.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1;opacity:.8';
  $('#map').appendChild(c); V.cv = c; V.ctx = c.getContext('2d'); vientoTam();
  window.addEventListener('resize', vientoTam);
}
const MODELOS = [
  ['best_match', 'Automático (máxima resolución)'],
  ['meteofrance_seamless', 'Météo-France AROME / ARPEGE'],
  ['icon_seamless', 'DWD ICON'],
  ['ecmwf_ifs025', 'ECMWF IFS']
];
V.modelo = LS.get('modeloViento', 'best_match'); V.idx = 0; V.serie = null; V.play = 0;
async function vientoCargar() {
  const b = map.getBounds(), w = b.getWest(), e = b.getEast(), so = b.getSouth(), n = b.getNorth();
  const mx = (e - w) * 0.2, my = (n - so) * 0.2, bb = [w - mx, so - my, e + mx, n + my];
  const nx = 14, ny = 10, lats = [], lons = [];
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { lons.push((bb[0] + (bb[2] - bb[0]) * i / (nx - 1)).toFixed(4)); lats.push((bb[1] + (bb[3] - bb[1]) * j / (ny - 1)).toFixed(4)); }
  V.ult = Date.now();
  const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lats.join(',')}&longitude=${lons.join(',')}&hourly=wind_speed_10m,wind_direction_10m,wind_gusts_10m&forecast_hours=48&wind_speed_unit=kmh&timezone=Europe%2FMadrid&models=${V.modelo}`);
  if (!r.ok) throw new Error(r.status);
  let js = await r.json(); if (!Array.isArray(js)) js = [js];
  if (js.length !== nx * ny || !js[0].hourly) throw new Error('rejilla incompleta');
  const tiempos = js[0].hourly.time, horas = [];
  for (let h = 0; h < tiempos.length; h++) {
    const u = [], v = [], g = []; let validos = 0;
    js.forEach(o => {
      const H = o.hourly, sp = H.wind_speed_10m[h], d = H.wind_direction_10m[h];
      if (sp != null && d != null) validos++;
      u.push(-(sp || 0) * Math.sin(rad(d || 0))); v.push(-(sp || 0) * Math.cos(rad(d || 0))); g.push(H.wind_gusts_10m ? H.wind_gusts_10m[h] || 0 : 0);
    });
    if (validos > nx * ny / 2) horas.push({ t: tiempos[h], u, v, g });
  }
  if (!horas.length) throw new Error('sin datos para esta zona');
  const tAnt = V.serie && V.serie.horas[V.idx] && V.serie.horas[V.idx].t;
  V.serie = { bb, nx, ny, horas };
  const k = tAnt ? horas.findIndex(h => h.t === tAnt) : 0;
  ponerHora(k >= 0 ? k : 0);
}
function ponerHora(i) {
  const S2 = V.serie; if (!S2) return;
  V.idx = Math.max(0, Math.min(S2.horas.length - 1, i));
  const h = S2.horas[V.idx], t = String(h.t);
  V.datos = { bb: S2.bb, nx: S2.nx, ny: S2.ny, u: h.u, v: h.v, g: h.g, hora: t.slice(11, 16), dia: t.slice(8, 10) + '/' + t.slice(5, 7), modelo: (MODELOS.find(m => m[0] === V.modelo) || MODELOS[0])[1] };
  V.limpiar = true; vientoInfo();
}
function vientoEn(lng, lat) {
  const d = V.datos; if (!d) return null;
  const fx = Math.min(d.nx - 1.0001, Math.max(0, (lng - d.bb[0]) / (d.bb[2] - d.bb[0]) * (d.nx - 1)));
  const fy = Math.min(d.ny - 1.0001, Math.max(0, (lat - d.bb[1]) / (d.bb[3] - d.bb[1]) * (d.ny - 1)));
  const i = Math.floor(fx), j = Math.floor(fy), a = fx - i, b = fy - j, k = j * d.nx + i;
  const at = arr => arr[k] * (1 - a) * (1 - b) + arr[k + 1] * a * (1 - b) + arr[k + d.nx] * (1 - a) * b + arr[k + d.nx + 1] * a * b;
  const u = at(d.u), v = at(d.v);
  return { u, v, g: at(d.g), sp: Math.hypot(u, v), de: (Math.atan2(-u, -v) * 180 / Math.PI + 360) % 360 };
}
const vientoTexto = c => { const w = V.on && vientoEn(c[0], c[1]); return w ? `Viento ${Math.round(w.sp)} km/h del ${cardinal(w.de)} (rachas ${Math.round(w.g)}) · ${V.datos.dia} ${V.datos.hora}` : ''; };
function nuevaParticula(p) { p = p || {}; p.x = Math.random() * V.cv.width; p.y = Math.random() * V.cv.height; p.edad = Math.floor(Math.random() * 90); return p; }
function vientoFrame() {
  if (!V.on) return;
  V.raf = requestAnimationFrame(vientoFrame);
  const c = V.ctx, W = V.cv.width, H = V.cv.height, r = V.dpr;
  if (!V.datos || map.getPitch() > 10) { c.clearRect(0, 0, W, H); return; }
  if (V.limpiar) { c.clearRect(0, 0, W, H); V.limpiar = false; }
  c.globalCompositeOperation = 'destination-in'; c.fillStyle = 'rgba(0,0,0,0.9)'; c.fillRect(0, 0, W, H);
  c.globalCompositeOperation = 'source-over';
  const objetivo = Math.min(1400, Math.round(W * H / (r * r) / 1700));
  while (V.parts.length < objetivo) V.parts.push(nuevaParticula());
  V.parts.length = objetivo;
  const cubos = COLV.map(() => []);
  for (const p of V.parts) {
    if (p.edad++ > 100 || p.x < 0 || p.y < 0 || p.x > W || p.y > H) { nuevaParticula(p); p.edad = 0; continue; }
    const ll = map.unproject([p.x / r, p.y / r]), w = vientoEn(ll.lng, ll.lat);
    if (!w || w.sp < 0.5) { p.edad += 5; continue; }
    const q = map.project([ll.lng + w.u / w.sp * 1e-4 / Math.cos(rad(ll.lat)), ll.lat + w.v / w.sp * 1e-4]);
    let dx = q.x - p.x / r, dy = q.y - p.y / r; const m = Math.hypot(dx, dy) || 1;
    const paso = (0.6 + w.sp * 0.07) * r; dx = dx / m * paso; dy = dy / m * paso;
    cubos[COLV.findIndex(cv => w.sp < cv[0])].push(p.x, p.y, p.x + dx, p.y + dy);
    p.x += dx; p.y += dy;
  }
  c.lineWidth = 1.7 * r; c.lineCap = 'round';
  cubos.forEach((seg, i) => {
    if (!seg.length) return;
    c.strokeStyle = COLV[i][1]; c.beginPath();
    for (let k = 0; k < seg.length; k += 4) { c.moveTo(seg[k], seg[k + 1]); c.lineTo(seg[k + 2], seg[k + 3]); }
    c.stroke();
  });
}
function vientoInfo() {
  let el = $('#vientoInfo');
  if (!el) {
    el = document.createElement('div'); el.id = 'vientoInfo'; document.body.appendChild(el);
    el.innerHTML = `<b id="vTit">Viento a 10 m</b>
      <select id="vMod" aria-label="Modelo">${MODELOS.map(m => `<option value="${m[0]}">${esc(m[1])}</option>`).join('')}</select>
      <div class="vrow"><button id="vPlay" type="button" aria-label="Reproducir">▶</button><input id="vHora" type="range" min="0" max="0" value="0" aria-label="Hora"><span id="vLab"></span></div>
      <div class="esc">${COLV.map(cv => `<span style="background:${cv[1]}"></span>`).join('')}</div>
      <small>0 · 10 · 20 · 30 · 45 · 60+ km/h · Open-Meteo (CC BY 4.0) · orientativo</small>`;
    el.querySelector('#vMod').onchange = async ev => {
      const prev = V.modelo; V.modelo = ev.target.value; LS.set('modeloViento', V.modelo);
      $('#vTit').textContent = 'Cargando…';
      try { await vientoCargar(); }
      catch (e) { toast('Ese modelo no da datos aquí; vuelvo al automático'); V.modelo = prev === ev.target.value ? 'best_match' : prev; ev.target.value = V.modelo; vientoCargar().catch(() => {}); }
    };
    el.querySelector('#vHora').oninput = ev => { pararPlay(); ponerHora(+ev.target.value); };
    el.querySelector('#vPlay').onclick = () => {
      if (V.play) return pararPlay();
      $('#vPlay').textContent = '⏸';
      V.play = setInterval(() => { if (!V.serie) return; ponerHora(V.idx + 1 >= V.serie.horas.length ? 0 : V.idx + 1); }, 1300);
    };
  }
  el.classList.toggle('hidden', !V.on);
  if (!V.on) return pararPlay();
  el.querySelector('#vMod').value = V.modelo;
  const d = V.datos, sl = el.querySelector('#vHora');
  if (!d || !V.serie) { $('#vTit').textContent = 'Cargando viento…'; return; }
  const dif = Math.round((new Date(V.serie.horas[V.idx].t) - new Date(V.serie.horas[0].t)) / 3600000);
  $('#vTit').textContent = `Viento a 10 m · ${d.dia} ${d.hora}`;
  sl.max = V.serie.horas.length - 1; sl.value = V.idx;
  $('#vLab').textContent = dif ? `+${dif} h` : 'ahora';
}
function pararPlay() { clearInterval(V.play); V.play = 0; const b = $('#vPlay'); if (b) b.textContent = '▶'; }
async function ponerViento(on) {
  V.on = on;
  clearInterval(V.reloj); cancelAnimationFrame(V.raf);
  if (on) {
    vientoLienzo(); vientoTam(); vientoInfo();
    try { await vientoCargar(); }
    catch (e) { V.on = false; vientoInfo(); return toast('No se pudo cargar el viento (sin conexión o servicio caído)'); }
    vientoFrame();
    V.reloj = setInterval(() => { if (V.on) vientoCargar().catch(() => {}); }, 30 * 60 * 1000);
    if (map.getPitch() > 10) toast('El viento animado solo se ve con el mapa en plano');
  } else if (V.cv) { V.ctx.clearRect(0, 0, V.cv.width, V.cv.height); V.parts = []; }
  vientoInfo();
}
map.on('move', () => { if (V.on) V.limpiar = true; });
let tViento = 0;
map.on('moveend', () => {
  if (!V.on || !V.datos) return;
  const b = map.getBounds(), bb = V.datos.bb;
  const fuera = b.getWest() < bb[0] || b.getEast() > bb[2] || b.getSouth() < bb[1] || b.getNorth() > bb[3];
  const muyGrande = (b.getEast() - b.getWest()) < (bb[2] - bb[0]) / 6;
  if (!fuera && !muyGrande) return;
  clearTimeout(tViento);
  tViento = setTimeout(() => vientoCargar().catch(() => {}), Math.max(800, 4000 - (Date.now() - V.ult)));
});


/* ---------- rastrear: track propio, solo en este dispositivo ---------- */
const T = { watch: null, cs: LS.get('trkVivo', null), ts: LS.get('trkTs', []), t0: LS.get('trkT0', 0) };
function pintarTrk() { if (listo) poner('trk', T.cs && T.cs.length > 1 ? [L(T.cs, {})] : []); }
function etiquetaTrk() {
  const b = $('#bTrack'); if (!b) return;
  const on = T.watch != null;
  b.classList.toggle('grabando', on);
  b.lastChild.textContent = on ? (T.cs && T.cs.length > 1 ? fmtD(largo(T.cs)) : 'Grabando') : 'Rastrear';
}
function empezarTrack(continuar) {
  if (!('geolocation' in navigator)) return toast('Este navegador no da la ubicación');
  if (!continuar) { T.cs = []; T.ts = []; T.t0 = Date.now(); }
  pedirWake();
  T.watch = navigator.geolocation.watchPosition(p => {
    const c = [+p.coords.longitude.toFixed(6), +p.coords.latitude.toFixed(6)];
    S.gps = { c, acc: p.coords.accuracy }; pintarGPS();
    if (p.coords.accuracy > 40) return;
    const ult = T.cs[T.cs.length - 1];
    if (ult && dist(ult, c) < 5) return;
    T.cs.push(c); T.ts.push(Math.round(p.timestamp / 1000));
    if (T.cs.length === 1) map.easeTo({ center: c, zoom: Math.max(map.getZoom(), 16) });
    LS.set('trkVivo', T.cs); LS.set('trkTs', T.ts); LS.set('trkT0', T.t0);
    pintarTrk(); etiquetaTrk();
  }, err => { toast(err.code === 1 ? 'Permiso de ubicación denegado' : 'Sin señal GPS'); }, { enableHighAccuracy: true, maximumAge: 2000, timeout: 30000 });
  etiquetaTrk();
  toast('Grabando track. Deja Visor GOM abierto y la pantalla encendida');
}
function pararTrack() {
  navigator.geolocation.clearWatch(T.watch); T.watch = null;
  if (T.cs && T.cs.length > 1) {
    const hh = t => new Date(t).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
    commit();
    anadir({ t: 'lin', modo: 'trk', cs: T.cs, ts: T.ts, color: '#00e5ff', w: 4, flecha: false, nombre: `Track ${hh(T.t0)}–${hh(Date.now())}` });
    toast(`Track guardado en el plano: ${fmtD(largo(T.cs))}`);
  } else toast('Track demasiado corto: no se guarda');
  T.cs = null; T.ts = [];
  ['trkVivo', 'trkTs', 'trkT0'].forEach(k => { try { localStorage.removeItem(k); } catch (e) { /* nada */ } });
  pintarTrk(); etiquetaTrk();
}
function aGPX(f) {
  const pts = f.cs.map((c, i) => `<trkpt lat="${c[1]}" lon="${c[0]}">${f.ts && f.ts[i] ? `<time>${new Date(f.ts[i] * 1000).toISOString()}</time>` : ''}</trkpt>`).join('');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="Visor GOM SEPA" xmlns="http://www.topografix.com/GPX/1/1"><trk><name>${xesc(f.nombre || 'Track')}</name><trkseg>${pts}</trkseg></trk></gpx>`;
}
$('#bTrack').onclick = () => {
  if (T.watch != null) return pararTrack();
  empezarTrack(false);
};
map.on('load', () => {
  pintarTrk();
  if (T.cs && T.cs.length) { toast('Había un track a medias: sigo grabándolo'); empezarTrack(true); }
});


/* ---------- repetidores de radio (capa por defecto) ---------- */
S.repetidores = LS.get('repetidores', true);
function lienzoRep(r) {
  const [n, nombre, , , , cecop, sd, sx, col] = r, D = DPR;
  const t = mk(10, 10).getContext('2d');
  t.font = `900 ${26 * D}px system-ui,sans-serif`; const wN = t.measureText(String(cecop)).width;
  t.font = `700 ${11 * D}px system-ui,sans-serif`; const l2 = `${sd} SD · ${sx} S`, l3 = nombre, w2 = Math.max(t.measureText(l2).width, t.measureText(l3).width);
  const pad = 6 * D, w = Math.ceil(Math.max(wN, w2) + pad * 2), h = Math.ceil(26 * D + 2 * 13 * D + pad * 1.6), c = mk(w, h + 7 * D), x = c.getContext('2d');
  x.fillStyle = col; x.beginPath(); x.roundRect ? x.roundRect(0, 0, w, h, 6 * D) : x.rect(0, 0, w, h); x.fill();
  x.beginPath(); x.moveTo(w / 2 - 6 * D, h - 1); x.lineTo(w / 2, h + 7 * D); x.lineTo(w / 2 + 6 * D, h - 1); x.fill();
  x.strokeStyle = '#fff'; x.lineWidth = 1.5 * D; x.beginPath(); x.roundRect ? x.roundRect(0.75 * D, 0.75 * D, w - 1.5 * D, h - 1.5 * D, 6 * D) : x.rect(0, 0, w, h); x.stroke();
  x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'top';
  x.font = `900 ${26 * D}px system-ui,sans-serif`; x.fillText(String(cecop), w / 2, pad * 0.6);
  x.font = `700 ${11 * D}px system-ui,sans-serif`; x.fillText(l2, w / 2, pad * 0.6 + 27 * D);
  x.font = `500 ${11 * D}px system-ui,sans-serif`; x.globalAlpha = 0.9; x.fillText(l3, w / 2, pad * 0.6 + 40 * D);
  return c;
}
function pintarRepetidores() {
  if (!listo || !map.getSource('rep')) return;
  const fs = (window.REPETIDORES || []).map(r => {
    const id = `rep:${r[1]}`; if (!IMGC[id]) IMGC[id] = lienzoRep(r); registrar(id, IMGC[id]);
    return P([r[4], r[3]], { img: id, color: r[8], nombre: r[1] });
  });
  poner('rep', fs);
  ['rep-pt', 'rep-lab'].forEach(l => map.setLayoutProperty(l, 'visibility', S.repetidores ? 'visible' : 'none'));
}
map.on('load', () => {
  map.addSource('rep', { type: 'geojson', data: vacio() });
  map.addLayer({ id: 'rep-pt', type: 'circle', source: 'rep', paint: { 'circle-radius': 5, 'circle-color': ['get', 'color'], 'circle-stroke-color': '#fff', 'circle-stroke-width': 2 } }, 'hoja-fondo');
  map.addLayer({ id: 'rep-lab', type: 'symbol', source: 'rep', minzoom: 7.5, layout: { 'icon-image': ['get', 'img'], 'icon-anchor': 'bottom', 'icon-offset': [0, -4], 'icon-allow-overlap': true, 'icon-ignore-placement': true } }, 'hoja-fondo');
  pintarRepetidores();
});

/* ---------- arranque ---------- */
construirCategorias(); ui();
let wake = null;
async function pedirWake() { try { if ('wakeLock' in navigator && document.visibilityState === 'visible') wake = await navigator.wakeLock.request('screen'); } catch (e) { wake = null; } }
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') pedirWake(); else guardarYa(); });
document.addEventListener('pointerdown', function primero() { pedirWake(); document.removeEventListener('pointerdown', primero); });
window.addEventListener('pagehide', () => { try { guardarYa(); } catch (e) { /* nada */ } });
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
window.PIZARRA = { S, map, UTM, area, largo, render };
})();
