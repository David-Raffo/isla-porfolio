import * as THREE from 'three';
import { C, Obra, redondo, pantalla, forma, TEXTO } from '../util.js';
import { paisaje } from '../../dibujos.js';
import { TINTES } from '../motor.js';

export default function (k) {
  const o = new Obra(), G = new THREE.Group();
  o.lamina(redondo(18, 7.4, 1), 0.35, C.petrol, 0, 0, 0); for (const x of [-7, 7]) for (const z of [-1.8, 1.8]) o.caja(0.8, 2.2, 0.8, C.nogal, x, 0.35, z); for (let i = 0; i < 4; i++) o.lamina(redondo(16.6 - (i % 2) * 0.3, 5.4 - (i % 2) * 0.3, 0.5), 0.3, i === 3 ? '#4fb9cc' : C.crema, 0, 2.5 + i * 0.3, 0); o.choca(0, 0, 17, 5.8, 13);
  o.caja(16, 0.12, 0.3, C.oro, 0, 3.2, 2.75, { t: 'laton', r: 0.03 }); for (const s of [-1, 1]) o.caja(0.9, 5.4, 0.9, C.petrol, s * 5.8, 3.7, -0.7).cil(0.28, 0.28, 2, C.oro, s * 5.8, 8.4, -0.2, { t: 'laton', rx: Math.PI / 2, c: true });
  o.caja(4.4, 3.3, 1.8, C.tinta, 0, 3.7, 0, { r: 0.2 }).caja(0.3, 0.3, 0.2, C.coral, 1.7, 3.85, 0.95).caja(1.3, 0.14, 0.12, C.crema, -1.2, 3.92, 0.93); for (const s of [-1, 1]) o.cil(0.5, 0.5, 0.9, C.oro, s * 2.5, 4.4, 0.7, { t: 'laton', rx: Math.PI / 2, c: true }).cil(0.42, 0.42, 0.9, C.oro, s * 2.6, 7.7, 0.7, { t: 'laton', rx: Math.PI / 2, c: true });
  const cinta = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), g = Math.atan2(dy, dx), n = Math.floor(l / 0.62); o.caja(l, 0.07, 0.95, '#1a2c33', (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 0.035, 0.7, { rz: g, r: 0.01 }); for (let i = 0; i < n; i++) { const q = (i + 0.5) / n; o.caja(0.42, 0.09, 0.56, i % 3 ? '#e7a65a' : '#7fc4d6', a[0] + dx * q, a[1] + dy * q - 0.045, 0.7, { rz: g, r: 0.01 }); } };
  cinta([-3.6, 11.1], [-2.6, 8.15]); cinta([-2.6, 7.3], [-2.95, 4.5]); cinta([2.95, 4.5], [2.6, 7.3]); cinta([2.6, 8.15], [3.6, 11.1]); cinta([-2.4, 3.9], [2.4, 3.9]);
  o.en(-10.4, 0, 4.6, 0.55).caja(0.4, 3.4, 4.4, C.nogal, 0, 0, -1.2, { rx: 0 }).choca(0, -1.2, 0.8, 4.6, 5).en();
  G.add(o.hacer(k.luz));
  const bob = [-1, 1].map(s => { const g = new THREE.Group(), b = new Obra(), R = 3.9; for (const y of [-0.45, 0.35]) { const sh = new THREE.Shape(); sh.absarc(0, 0, R, 0, Math.PI * 2); for (let i = 0; i < 5; i++) { const p = new THREE.Path(); p.absarc(Math.cos(i * 1.2566) * 2.25, Math.sin(i * 1.2566) * 2.25, 1.02, 0, Math.PI * 2, true); sh.holes.push(p); } b.lamina(sh, 0.16, s < 0 ? C.coral : C.ambar, 0, 0, y, { pie: true, n: 30 }); } b.cil(s < 0 ? 3.1 : 2.3, s < 0 ? 3.1 : 2.3, 0.5, '#22383f', 0, 0, 0, { rx: Math.PI / 2, c: true, n: 44 }).cil(0.55, 0.55, 1.1, C.crema, 0, 0, 0.1, { rx: Math.PI / 2, c: true }).cil(0.24, 0.24, 1.3, C.oro, 0, 0, 0.1, { t: 'laton', rx: Math.PI / 2, c: true }); g.add(b.hacer()); g.position.set(s * 5.8, 8.4, 0.7); G.add(g); return g; });
  const cla = new THREE.Group(), c = new Obra(); c.caja(4.6, 0.75, 0.24, C.tinta, 2.2, 0, 0); for (let i = 0; i < 5; i++) c.caja(0.5, 0.79, 0.27, C.crema, 0.5 + i * 0.95, -0.02, 0, { rz: 0, r: 0.01 }); cla.add(c.hacer()); const cb = new THREE.Group(), d = new Obra(); d.caja(4.6, 3.1, 0.24, C.tinta, 2.2, -3.2, 0).caja(3.9, 0.07, 0.27, C.crema, 2.2, -1.1, 0).caja(3.9, 0.07, 0.27, C.crema, 2.2, -2.1, 0).caja(0.07, 0.95, 0.27, C.crema, 1.5, -3.05, 0).caja(0.07, 0.95, 0.27, C.crema, 2.9, -3.05, 0); for (let i = 0; i < 5; i++) d.caja(0.5, 0.42, 0.27, C.crema, 0.5 + i * 0.95, -0.55, 0, { r: 0.01 }); cb.add(d.hacer(), cla); cb.position.set(-11, 3.6, 5.9); cb.rotation.set(-0.16, 0.42, 0); G.add(cb);
  const man = new THREE.Group(), m = new Obra(); m.cil(0.5, 0.5, 0.2, C.oro, 0, 0, 0, { t: 'laton', rx: Math.PI / 2, c: true }).caja(0.2, 1.3, 0.14, C.oro, 0, 0, 0.14, { t: 'laton', r: 0.04 }).cil(0.13, 0.15, 0.6, C.coral, 0, 1.2, 0.5, { rx: Math.PI / 2, c: true, n: 12 }); man.add(m.hacer()); man.position.set(4.4, 3.1, 2.95); G.add(man);
  const p = pantalla(384, 256, (g, w, h, t, n) => { paisaje(g, w, h, t); g.fillStyle = 'rgba(8,20,26,.75)'; g.fillRect(0, h - 56, w, 56); g.fillStyle = '#fff'; g.font = `700 30px ${TEXTO}, sans-serif`; g.textBaseline = 'middle'; g.fillText(n, 18, h - 27); }, 1.15); const pm = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 2.53), p.m); pm.position.set(0, 5.55, 0.915); G.add(pm); p.pinta(0, TINTES[0]);
  let gi = 0, v = 0.4, ac = 0, golpe = 0;
  return {
    g: G, choques: o.choques, punto: [4.4, 5.4, 3.3], vista: [0.12, 0.1, 13], letrero: [9.6, 5.6, -0.35], luces: [[0, 7, 5, 0x9fe3f0, 30]],
    accion: () => k.motor.tinte ? `Color: ${TINTES[k.motor.tinte]}. Probar otro` : 'Cambiar el color de la isla',
    usar() { const n = (k.motor.tinte + 1) % TINTES.length; k.motor.tinta(n); v = 5; golpe = 0.5; k.sfx('claqueta'); k.decir(n ? `Color «${TINTES[n]}» en toda la isla.` : 'Color original.'); ac = 9; },
    tick(dt, t) { v += (0.4 - v) * dt * 1.2; gi -= dt * v; bob[0].rotation.z = gi; bob[1].rotation.z = gi * 1.3; man.rotation.z = gi * 2.4; golpe = Math.max(0, golpe - dt); cla.rotation.z = golpe > 0 ? Math.min(0.5, (0.5 - golpe) * 0) : cla.rotation.z + (0.42 - cla.rotation.z) * Math.min(1, dt * 4); ac += dt; if (ac > 0.12) { ac = 0; p.pinta(t, TINTES[k.motor.tinte]); } }
  };
}
