import { servidor, navegador, vigila } from './navegador.mjs';

const s = await servidor(), b = await navegador(), p = await b.newPage({ viewport: { width: 480, height: 300 } }), E = []; vigila(p, E);
await p.addInitScript(() => { const r = window.requestAnimationFrame.bind(window); window.__n = {}; window.requestAnimationFrame = f => r(t => { if (f.name === window.__bucle || !window.__bucle) window.__n[t] = (window.__n[t] || 0) + 1; f(t); }); let o = false; Object.defineProperty(document, 'hidden', { get: () => o }); window.__oculta = v => { o = v; document.dispatchEvent(new Event('visibilitychange')); }; });
await p.goto(s.url + '?3d'); await p.waitForFunction('!document.querySelector("#entra").disabled', null, { timeout: 180000 }); await p.click('#entra'); await p.waitForTimeout(3000);
const mide = () => p.evaluate(async () => { window.__n = {}; const t0 = Date.now(); while (Object.keys(window.__n).length < 8 && Date.now() - t0 < 60000) await new Promise(r => setTimeout(r, 100)); const v = Object.values(window.__n).slice(1, -1); return Math.max(...v); });
const antes = await mide(); for (let i = 0; i < 3; i++) await p.evaluate(() => { window.__oculta(true); window.__oculta(false); }); const pest = await mide();
await p.evaluate(() => { document.querySelector('#bsim').click(); document.querySelector('#aisla').click(); }); const vista = await mide(); console.log('bucles por fotograma: antes', antes, '· tras cambiar de pestaña', pest, '· tras ir y volver de la versión sin 3D', vista);
const bien = antes === 1 && pest === 1 && vista === 1 && !E.length; console.log(E.join('\n') + (bien ? 'Todo bien' : '✗ Hay bucles repetidos')); await b.close(); s.cierra(); process.exit(bien ? 0 : 1);
