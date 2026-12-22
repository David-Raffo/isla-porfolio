import { build } from 'esbuild';
import { pathToFileURL } from 'node:url';
import { mkdirSync } from 'node:fs';
mkdirSync('.tmp', { recursive: true }); await build({ stdin: { contents: "export * from './src/mundo/caminos.js'; export * from './src/mundo/relieve.js';", resolveDir: '.' }, bundle: true, format: 'esm', platform: 'node', outfile: '.tmp/caminos.mjs', logLevel: 'error' });
const { tablas, trazar, altura, costa, CAMINOS, ANCHO, R_CRUCE } = await import(pathToFileURL('.tmp/caminos.mjs')), P = tablas(), { cruces, tramos } = trazar(), fallos = [], ok = (c, t) => { console.log(c ? '✓' : '✗', t); if (!c) fallos.push(t); };
const dentro = (q, x, z) => { const dx = x - q.x, dz = z - q.z; return Math.abs(dx * q.tz - dz * q.tx) < q.w / 2 - 0.03 && Math.abs(dx * q.tx + dz * q.tz) < 0.23; }; let encima = 0, hundidas = 0, salto = 0;
for (const a of P) for (const u of [-1, -0.5, 0, 0.5, 1]) for (const v of [-0.2, 0, 0.2]) { const x = a.x + a.tz * u * a.w * 0.48 + a.tx * v, z = a.z - a.tx * u * a.w * 0.48 + a.tz * v; if (cruces.some(c => Math.hypot(x - c.x, z - c.z) < R_CRUCE)) continue; if (P.some(b => b !== a && b.k !== a.k && dentro(b, x, z))) encima++; if (!a.muelle && altura(x, z) > a.y + Math.tan(a.incl) * v + 0.005) hundidas++; }
for (const { L } of tramos) for (let i = 1; i < L.length; i++) if (!L[i].plaza) salto = Math.max(salto, Math.abs(L[i].y - L[i - 1].y));
ok(encima === 0, `ninguna tabla encima de otra (${encima})`); ok(hundidas === 0, `ninguna tabla atravesada por el terreno (${hundidas})`); ok(salto < 0.16, `rampas sin escalones (${salto.toFixed(2)})`); console.log(`  ${P.length} tablas, ${cruces.length} cruces, ${CAMINOS.length} caminos`); process.exit(fallos.length ? 1 : 0);
