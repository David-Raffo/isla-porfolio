import esbuild from 'esbuild';
import { rmSync, mkdirSync, cpSync, writeFileSync, readFileSync, readdirSync, existsSync } from 'node:fs';
import { pagina } from './plantilla.mjs';

const uno = process.argv.includes('--uno'), url = (process.env.SITE_URL || 'http://localhost:8080').replace(/\/*$/, '/');
const css = esbuild.transformSync(readFileSync('src/estilo.css', 'utf8'), { loader: 'css', minify: true }).code.trim();
if (uno) {
  const r = await esbuild.build({ entryPoints: ['src/entrada.js'], bundle: true, format: 'iife', minify: true, target: 'es2022', write: false, legalComments: 'none' }), T = { webp: 'image/webp', webm: 'video/webm', mp4: 'video/mp4', mp3: 'audio/mpeg', woff2: 'font/woff2' }, b64 = f => `data:${T[f.split('.').pop()]};base64,${readFileSync('public/' + f).toString('base64')}`;
  const G = Object.fromEntries(readdirSync('public/capturas').filter(f => !f.endsWith('-p.webp')).map(f => ['capturas/' + f, b64('capturas/' + f)]));
  for (const f of readdirSync('public/final')) G['final/' + f] = b64('final/' + f);
  let h = pagina({ url, css: css.replace(/fuentes\/[\w-]+\.woff2/g, b64), js: '', uno: true }); h = h.replace(/src="((?:capturas\/)?[\w-]+\.webp)"/g, (_, f) => `src="${b64(f)}"`);
  h = h.replace('</body>', () => `<script>window.__datos=${JSON.stringify(G)}</script>\n<script>${r.outputFiles[0].text.replace(/<\/script/g, '<\\/script')}</script>\n</body>`); mkdirSync('entrega', { recursive: true }); writeFileSync('entrega/isla-david-raffo.html', h); console.log('entrega/isla-david-raffo.html', (h.length / 1e6).toFixed(2), 'MB');
} else {
  rmSync('dist', { recursive: true, force: true }); mkdirSync('dist'); if (existsSync('public')) cpSync('public', 'dist', { recursive: true });
  const r = await esbuild.build({ entryPoints: { isla: 'src/entrada.js' }, bundle: true, splitting: true, format: 'esm', minify: true, target: 'es2022', outdir: 'dist/js', entryNames: '[name]-[hash]', chunkNames: '[name]-[hash]', metafile: true, legalComments: 'linked' });
  const S = Object.entries(r.metafile.outputs), e = S.find(([, o]) => o.entryPoint === 'src/entrada.js')[0].replace('dist/', ''), pre = new Set(), sigue = f => r.metafile.outputs[f].imports.filter(i => i.kind === 'import-statement').forEach(i => { if (!pre.has(i.path)) { pre.add(i.path); sigue(i.path); } }); sigue('dist/' + e);
  writeFileSync('dist/index.html', pagina({ url, css, js: `<script type="module" src="${e}"></script>`, cabeza: [...pre].map(f => `<link rel="modulepreload" href="${f.replace('dist/', '')}">`).join('') }));
  writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${url}sitemap.xml\n`); writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${url}</loc></url></urlset>\n`);
  for (const [f, o] of S) if (f.endsWith('.js')) console.log(f, (o.bytes / 1024).toFixed(0), 'KB');
}
