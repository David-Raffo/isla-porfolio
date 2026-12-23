import { chromium } from 'playwright';
import http from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';

const T = { html: 'text/html; charset=utf-8', js: 'text/javascript', css: 'text/css', woff2: 'font/woff2', webp: 'image/webp', webm: 'video/webm', mp4: 'video/mp4', mp3: 'audio/mpeg', jpg: 'image/jpeg', png: 'image/png', svg: 'image/svg+xml', xml: 'application/xml', txt: 'text/plain', webmanifest: 'application/manifest+json' };
export function servidor() { return new Promise(r => { const s = http.createServer((q, a) => { let f = 'dist' + decodeURIComponent(q.url.split('?')[0]); if (f.endsWith('/')) f += 'index.html'; if (!existsSync(f) || statSync(f).isDirectory()) { a.writeHead(404); return a.end(); } a.writeHead(200, { 'content-type': T[f.split('.').pop()] || 'application/octet-stream' }); a.end(readFileSync(f)); }).listen(0, () => r({ url: `http://localhost:${s.address().port}/`, cierra: () => s.close() })); }); }
export const navegador = (args = []) => chromium.launch({ executablePath: process.env.CHROME || (existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : undefined), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', ...args] });
export function vigila(p, fallos) { p.on('pageerror', e => fallos.push('Error: ' + e.message + ' ' + (e.stack || '').split('\n')[1])); p.on('console', m => { if (m.type() === 'error') fallos.push('Consola: ' + m.text()); }); p.on('response', r => { if (r.status() >= 400) fallos.push(`${r.status()} ${r.url()}`); }); }
export const anda = (p, s = 1, dt = 1 / 30) => p.evaluate(([s, dt]) => { const { J } = window.__isla; for (let i = 0; i < s / dt; i++) J.paso(dt); }, [s, dt]);
export const foto = async (p, f, q) => { await p.evaluate(q => { const { J } = window.__isla; if (q !== undefined && J.m.q !== q) J.m.calidad(q); J.m.sombra(); J.pinta(); }, q); await p.screenshot({ path: f, type: 'jpeg', quality: 86, timeout: 120000 }); };
export const lista = p => p.waitForFunction('window.__isla', null, { timeout: 120000 });
