// Prueba de humo de Visor GOM: node tests/humo.js (desde la raíz o desde tests/)
// Comprueba, sin red externa, que la app carga, coloca un símbolo, lo guarda, abre sin conexión
// y abre con la copia guardada cuando la red tarda. Las teselas y servicios externos se bloquean.
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('playwright');
const RAIZ = path.resolve(__dirname, '..');
const leer = f => fs.readFileSync(path.join(RAIZ, f), 'utf8');
let fallos = 0;
const ok = (cond, txt) => { console.log(`${cond ? 'OK   ' : 'FALLO'} ${txt}`); if (!cond) fallos++; };

// 1. Comprobaciones estáticas
const ver = leer('app.js').match(/const VERSION = '([\d.]+)'/)[1];
const sw = leer('sw.js'), html = leer('index.html');
ok(sw.includes(`'pizarra-v${ver}'`), `versión ${ver}: caché del service worker`);
const vs = [...html.matchAll(/\.js\?v=([\d.]+)"/g)].map(m => m[1]);
ok(vs.length >= 3 && vs.every(v => v === ver), `versión ${ver}: ?v= de los scripts en index.html (${vs.join(', ')})`);
const precarga = new Function(sw.split('\nself.addEventListener')[0] + '\nreturn APP;')().map(p => p.replace(/^\.\//, ''));
const faltan = precarga.filter(p => p && !fs.existsSync(path.join(RAIZ, p)));
ok(!faltan.length, `todos los ficheros de la precarga existen${faltan.length ? ': faltan ' + faltan.join(', ') : ''}`);
const iconos = [...leer('catalogos.js').matchAll(/src: '(simbolos\/[^'<>]+)'/g)].map(m => m[1]);
const sinPrecarga = iconos.filter(s => !precarga.includes(s));
ok(!sinPrecarga.length, `los ${iconos.length} iconos de catalogos.js están en la precarga${sinPrecarga.length ? ': faltan ' + sinPrecarga.join(', ') : ''}`);

// 2. Servidor local (localhost cuenta como origen seguro: el service worker funciona)
const TIPOS = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.json': 'application/json' };
let lento = 0;
const srv = http.createServer((req, res) => {
  let f = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (f.endsWith('/')) f += 'index.html';
  const p = path.join(RAIZ, f);
  const responder = () => {
    if (!p.startsWith(RAIZ) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': TIPOS[path.extname(p)] || 'application/octet-stream' });
    fs.createReadStream(p).pipe(res);
  };
  lento ? setTimeout(responder, lento) : responder();
});

(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const URL0 = `http://localhost:${srv.address().port}/`;
  const nav = await chromium.launch();
  const ctx = await nav.newContext({ viewport: { width: 1280, height: 800 }, serviceWorkers: 'allow' });
  // fuera de la app no se sale a la red: teselas, IGN, Catastro, Open-Meteo, etc.
  await ctx.route(u => !u.href.startsWith(URL0), r => r.abort());
  const p = await ctx.newPage();
  const errores = [];
  p.on('pageerror', e => errores.push(e.message));
  const lista = async () => { await p.waitForFunction(() => window.PIZARRA && window.PIZARRA.map && window.PIZARRA.map.isStyleLoaded(), null, { timeout: 20000 }); };
  try {
    await p.goto(URL0); await lista();
    ok(true, 'la app carga y el mapa arranca');
    // 3. Colocar un símbolo y que se guarde
    await p.click('#syms .sym');
    const caja = await p.locator('#map').boundingBox();
    await p.mouse.click(caja.x + caja.width / 2, caja.y + caja.height / 2);
    const n = await p.evaluate(() => window.PIZARRA.S.plan.features.length);
    ok(n === 1, `se coloca un símbolo en el mapa (${n})`);
    await p.waitForTimeout(800);
    await p.reload(); await lista();
    const n2 = await p.evaluate(() => window.PIZARRA.S.plan.features.filter(f => f.t === 'sym').length);
    ok(n2 === 1, `el símbolo sigue tras recargar (${n2})`);
    // 3b. Hoja en blanco: dibujo aparte del mapa, que se conserva al volver
    const cambiar = async txt => { await p.click('#bBase'); await p.click(`#pop .it:has-text("${txt}")`); await p.waitForTimeout(300); };
    const enMapa = () => p.evaluate(() => { const c = window.PIZARRA.map.getCenter(); return [c.lng.toFixed(5), c.lat.toFixed(5), window.PIZARRA.map.getZoom().toFixed(2)].join(); });
    const antes = await enMapa();
    await cambiar('Hoja en blanco');
    await p.click('#syms .sym'); await p.mouse.click(caja.x + 500, caja.y + 400);
    await p.waitForTimeout(800); await p.reload(); await lista();
    const h = await p.evaluate(() => { const S = window.PIZARRA.S; return [S.base, S.plan.features.filter(f => f.hoja).length, S.plan.features.filter(f => !f.hoja).length].join(); });
    ok(h === 'hoja,1,1', `la hoja en blanco guarda su dibujo aparte y sigue tras recargar (${h})`);
    await cambiar('Ortofoto con etiquetas');
    ok(await enMapa() === antes, 'al volver al mapa se recupera la vista anterior');
    // 4. Service worker: precarga completa
    // copias de otra app y de una versión vieja de esta: al activarse solo debe borrar la suya
    await p.evaluate(async () => { for (const r of await navigator.serviceWorker.getRegistrations()) await r.unregister(); await caches.open('otra-app-v1'); await caches.open('pizarra-v0.0'); });
    await p.reload(); await lista();
    await p.evaluate(() => navigator.serviceWorker.register('sw.js'));
    await p.evaluate(() => navigator.serviceWorker.ready);
    await p.waitForTimeout(500);
    const cajas = await p.evaluate(() => caches.keys());
    ok(cajas.includes('otra-app-v1') && !cajas.includes('pizarra-v0.0'), `al actualizarse borra solo sus copias viejas (${cajas.join(', ')})`);
    const guardados = await p.evaluate(async () => { const ks = await caches.keys(); const c = await caches.open(ks.find(k => k.startsWith('pizarra-v') && k !== 'pizarra-v0.0')); return (await c.keys()).map(r => new URL(r.url).pathname); });
    const noGuardados = precarga.filter(f => f && !guardados.includes('/' + f));
    ok(!noGuardados.length, `el service worker guarda los ${precarga.length} ficheros de la precarga${noGuardados.length ? ': faltan ' + noGuardados.join(', ') : ''}`);
    await p.reload(); await lista(); // ya controlada por el service worker
    // 5. Sin conexión
    await ctx.setOffline(true);
    await p.reload(); await lista();
    const icono = await p.evaluate(async () => (await fetch('simbolos/sepa/pma.png')).ok);
    ok(icono, 'sin conexión: la app abre y los iconos SEPA están disponibles');
    await ctx.setOffline(false);
    // 6. Red muy lenta: la app no debe esperar más de unos segundos
    lento = 15000;
    const t0 = Date.now();
    await p.reload({ timeout: 30000 }); await lista();
    const s = (Date.now() - t0) / 1000;
    ok(s < 10, `con la red tardando 15 s, la app abre en ${s.toFixed(1)} s`);
    lento = 0;
    ok(!errores.length, `sin errores de JavaScript${errores.length ? ': ' + errores.join(' | ') : ''}`);
  } catch (e) {
    ok(false, 'error en la prueba: ' + e.message);
  } finally {
    await nav.close(); srv.close();
    console.log(fallos ? `\n${fallos} comprobaciones fallidas` : '\nTodo correcto');
    process.exit(fallos ? 1 : 0);
  }
})();
