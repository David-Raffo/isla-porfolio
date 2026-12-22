import * as THREE from 'three';
import { C, Obra, forma, redondo, pantalla, rebote, cartel, encaja, TEXTO, LETRA } from '../util.js';
import { POKES, recurso } from '../../dibujos.js';

export default function (k) {
  const o = new Obra(), G = new THREE.Group(), lado = forma([[-1.9, 0], [1.7, 0], [1.7, 2.6], [2.1, 3.1], [1.5, 3.4], [0.9, 5.6], [1.4, 6.1], [1.3, 7.3], [-1.9, 7.3]]);
  o.lamina(redondo(5.4, 5.6, 0.7), 0.25, C.petrol, 0, 0, 0); for (const x of [-1.95, 1.65]) o.lamina(lado, 0.3, '#ff5fa2', x, 0.25, 0, { pie: true, ry: -Math.PI / 2 }); o.caja(3.4, 2.7, 3.2, C.tinta, 0, 0.25, -0.2).caja(3.4, 0.3, 1.3, '#ffd1e4', 0, 2.9, 1.35, { rx: 0.32 }).caja(3.4, 4.2, 1.6, C.tinta, 0, 3.2, -0.95).caja(3.4, 1.1, 2.9, '#c23a77', 0, 6.3, -0.4).cil(0.07, 0.07, 0.5, C.oro, -1.1, 3.05, 1.5, { t: 'laton', n: 8 }).bola(0.17, C.coral, -1.1, 3.6, 1.5, { n: 12 }); for (let i = 0; i < 3; i++) o.cil(0.16, 0.16, 0.14, [C.ambar, C.turquesa, C.crema][i], 0.1 + i * 0.5, 3.12, 1.45, { n: 14, rx: 0.32 }); o.choca(0, 0, 4, 4, 8);
  G.add(o.hacer(k.luz));
  const mar = pantalla(512, 150, (g, w, h) => { g.fillStyle = '#ffd1e4'; g.fillRect(0, 0, w, h); g.fillStyle = '#8c1f52'; g.font = `800 84px ${LETRA}, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('STAT MASTER', w / 2, h / 2 + 6); }, 1.2); mar.pinta(); const mm = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 0.97), mar.m); mm.position.set(0, 6.85, 1.08); G.add(mm);
  let L = POKES.slice(), s = 99, on = false;
  const foto = new Image(), p = pantalla(480, 396, (g, w, h, L, v) => { p.m.color.setScalar(!v && foto.naturalWidth ? 0.6 : 1.2); if (!v && foto.naturalWidth) { g.drawImage(foto, 236, 60, 808, 666, 0, 0, w, h); return; } g.fillStyle = '#1a1030'; g.fillRect(0, 0, w, h); g.fillStyle = '#ff8fc0'; g.font = `700 36px ${TEXTO}, sans-serif`; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('Velocidad base', 26, 40); L.forEach((b, i) => { const y = 100 + i * 51; g.fillStyle = '#fff'; encaja(g, b[0], 160, 31, TEXTO); g.fillText(b[0], 26, y); if (v) { g.fillStyle = b[1]; g.fillRect(196, y - 13, b[3].vel * 1.75, 26); g.fillStyle = '#fff'; g.font = `700 28px ${TEXTO}, sans-serif`; g.fillText(b[3].vel, 206 + b[3].vel * 1.75, y); } }); }, 1.2); const pm = new THREE.Mesh(new THREE.PlaneGeometry(3.1, 2.55), p.m); pm.position.set(0, 4.65, 0.42); pm.rotation.x = -0.2; G.add(pm); foto.onload = () => { if (!on) p.pinta(L, false); }; foto.src = recurso('capturas/pokemon-1.webp');
  const cols = POKES.map((b, i) => { const g = new THREE.Group(), q = new Obra(); q.pila(() => 0.52, 12, 9, j => j % 2 ? C.crema : b[1], 0, -9, 0, { n: 20 }).caja(0.1, 0.5, 0.1, C.nogal, 0, 0, 0); g.add(q.hacer()); const s = cartel(b[0].toUpperCase(), '#14323b', '#ffe6b8', 0.4), f = new Obra(); f.caja(s.userData.ancho + 0.1, 0.5, 0.08, b[1], 0, -0.25, -0.05, { r: 0.03 }); const m = new THREE.Group(); m.add(f.hacer(), s); m.position.set(0, 0.68, 0.06); m.rotation.y = -0.25; m.scale.setScalar(Math.min(1, 1.08 / s.userData.ancho)); g.add(m); g.position.set(3.1 + i * 1.12, 0.2, 0.6); G.add(g); return g; });
  p.pinta(L, false);
  return {
    g: G, choques: o.choques.concat(new Obra().choca(5.7, 0.6, 6.4, 1.1, 3).choques), punto: [0, 4.4, 2.6], vista: [-0.3, 0.12, 10], letrero: [-5.9, 2.2, 0.4], luces: [[0, 4.5, 3, 0xff8fc0, 22]],
    accion: () => s < 1.6 ? null : on ? 'Mezclar otra vez' : 'Ordenarlos por velocidad',
    usar() { on = !on; s = 0; if (on) L = POKES.slice().sort((a, b) => b[3].vel - a[3].vel); else L = POKES.slice().sort(() => Math.random() - 0.5); p.pinta(L, on); k.sfx(on ? 'arcade' : 'papel'); },
    tick(dt, t) { s += dt; cols.forEach((c, i) => { const j = L.indexOf(POKES[i]), y = on ? POKES[i][3].vel * 0.052 : 0.2, q = on ? rebote((s - j * 0.13) / 0.6) : 1; c.position.x += (3.1 + j * 1.12 - c.position.x) * Math.min(1, dt * 7); c.position.y += ((on ? 0.2 + y * Math.max(0, q) : 0.2) - c.position.y) * Math.min(1, dt * 10); c.position.y += Math.sin(t * 3 + i) * 0.002; }); }
  };
}
