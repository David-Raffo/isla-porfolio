import { servidor, navegador, anda, lista } from '../tests/navegador.mjs';
import sharp from 'sharp';
const s = await servidor(), b = await navegador();
for (const [f, w, h, txt] of [['portada', 1200, 630, true], ['isla', 1200, 800, false]]) {
  const p = await b.newPage({ viewport: { width: w, height: h } }); await p.goto(s.url + '?prueba&3d'); await lista(p); await anda(p, 0.5);
  await p.addStyleTag({ content: txt ? '#portada .fila,#portada .ayuda{display:none!important}#portada .titulo{font-size:8.6rem!important}#portada{padding-bottom:4.5rem!important}#portada .oficio{font-size:1.9rem!important}#portada .lema{font-size:1.4rem!important}#portada .que{font-size:1.2rem!important;margin-bottom:0!important}.pp{max-width:37rem!important}' : '#portada{display:none!important}' });
  await p.evaluate(txt => { const { J } = window.__isla; J.E.forEach(e => { e.l = 1; e.luz.color.setScalar(1.2); if (e.charco) e.charco.material.opacity = 0.42; }); J.E.find(e => e.id === 'albor').ed.prende(true); for (let i = 0; i < 90; i++) J.paso(1 / 30); if (!txt) { const c = J.m.cam; c.clearViewOffset(); c.position.set(22, 30, 108); c.lookAt(2, 4, 2); } J.m.calidad(2); J.m.r.setPixelRatio(1); J.m.sombra(); J.pinta(); }, txt);
  const im = await p.screenshot({ timeout: 120000 }); if (txt) await sharp(im).jpeg({ quality: 84, mozjpeg: true }).toFile(`public/${f}.jpg`); else await sharp(im).webp({ quality: 80 }).toFile(`public/${f}.webp`); await p.close();
}
await b.close(); s.cierra();
