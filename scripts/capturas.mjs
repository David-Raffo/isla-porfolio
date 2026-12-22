import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
const origen = process.argv[2];
const L = {
  'formalo-1': 'Formalo/docs/capturas/seleccion.png', 'formalo-2': 'Formalo/docs/capturas/proyectos.png', 'formalo-3': 'Formalo/docs/capturas/ajustes-impresion.png',
  'freerouter-1': 'FreeRouter/docs/capturas/estado.png', 'freerouter-2': 'FreeRouter/docs/capturas/peticiones.png', 'freerouter-3': 'FreeRouter/docs/capturas/api-keys.png',
  'chessados-1': 'Chessados/docs/capturas/inicio.png', 'chessados-2': 'Chessados/docs/capturas/leccion.png', 'chessados-3': 'Chessados/docs/capturas/puzzles.png',
  'videotools-1': 'Videotools/docs/img/editor-dark.jpg', 'videotools-2': 'Videotools/docs/img/color.jpg', 'videotools-3': 'Videotools/docs/img/timeline.jpg',
  'quitafondos-1': 'Img-background-remover/docs/img/app-light.png',
  'albor-1': '../albor/docs/capturas/rotonda.jpg', 'albor-2': '../albor/docs/capturas/sombras.jpg', 'albor-3': '../albor/docs/capturas/llama-verde.jpg',
  'quevemos-1': 'Que-vemos-hoy/docs/img/home.webp', 'aprende-1': 'aprende-ajedrez/docs/img/game.png', 'pokemon-1': 'pokemon-stat-master/docs/img/game.png', 'pokemon-2': 'pokemon-stat-master/docs/img/menu.png'
};
const recorte = { 'freerouter-1': 0.52, 'freerouter-2': 0.52 };
mkdirSync('public/capturas', { recursive: true });
for (const [k, f] of Object.entries(L)) {
  let im = sharp(`${origen}/${f}`); const m = await im.metadata();
  if (recorte[k]) { const w = Math.round(m.width * recorte[k]); im = im.extract({ left: Math.round((m.width - w) / 2), top: 0, width: w, height: Math.min(m.height, Math.round(w * 0.66)) }); }
  const r = await im.resize({ width: 1400, withoutEnlargement: true }).webp({ quality: 80 }).toFile(`public/capturas/${k}.webp`);
  const p = await sharp(`public/capturas/${k}.webp`).resize({ width: 560 }).webp({ quality: 74 }).toFile(`public/capturas/${k}-p.webp`);
  console.log(k, r.width, r.height, r.size, p.size);
}
