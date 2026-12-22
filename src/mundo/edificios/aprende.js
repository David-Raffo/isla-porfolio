import * as THREE from 'three';
import { C, Obra, redondo, pantalla, TEXTO, suave } from '../util.js';
import { pieza } from './chessados.js';

const JUG = [['e2', 'e4', '¡Bien! Abres paso a la dama y al alfil.'], ['h2', 'h4', 'Mejor por el centro: ese peón no ayuda.'], ['d2', 'd4', 'Muy bien. Ocupas el centro.'], ['f2', 'f3', 'Cuidado: dejas a tu rey al descubierto.']];
export default function (k) {
  const o = new Obra(), G = new THREE.Group(), L = 0.5, Y = 1.62, pos = c => [(c.charCodeAt(0) - 97 - 3.5) * L, (4.5 - +c[1]) * L];
  o.disco(4.4, 0.25, C.petrol, 0, 0, 0, { n: 40 }).pila(t => 1.1 - Math.sin(t * 3.1) * 0.6, 7, 1.05, i => i % 2 ? C.madera : C.nogal, 0, 0.25, 0).disco(2.95, 0.2, C.madera, 0, 1.28, 0, { n: 40, bajo: true }).lamina(redondo(4.4, 4.4, 0.15), 0.14, C.nogal, 0, 1.47, 0).chocaR(0, 0, 3.05, 2);
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) o.mete('pint', new THREE.PlaneGeometry(L, L).rotateX(-Math.PI / 2), (i + j) % 2 ? '#4a6b52' : '#ece0bf', (i - 3.5) * L, Y, (j - 3.5) * L);
  const F8 = 'trdrdtrt'; for (let i = 0; i < 8; i++) { const c = String.fromCharCode(97 + i); let [x, z] = pos(c + '7'); pieza(o, 'p', false, x, z, Y, 0.22); [x, z] = pos(c + '8'); pieza(o, i === 4 ? 'r' : i === 3 ? 'd' : i === 0 || i === 7 ? 't' : 'p', false, x, z, Y, 0.24); [x, z] = pos(c + '1'); pieza(o, i === 4 ? 'r' : i === 3 ? 'd' : i === 0 || i === 7 ? 't' : 'p', true, x, z, Y, 0.24); if (!'ehdf'.includes(c)) { [x, z] = pos(c + '2'); pieza(o, 'p', true, x, z, Y, 0.22); } }
  o.tubo([[-3.4, 0.2, -2.6], [-3.8, 5.5, -2.8], [-3, 9.2, -2], [-0.6, 9.5, -0.4]], 0.11, C.oro).pila(t => 0.25 + (1 - t) * 1.35, 7, 1.15, i => i % 2 ? '#b58a3e' : '#c9a35c', -0.4, 8.2, -0.2, { n: 28 }).bola(0.42, '#ffe2a6', -0.4, 8.25, -0.2, { t: 'luz', n: 14 }).chocaR(-3.4, -2.6, 0.4, 6);
  for (const s of [1]) o.pila(t => 0.72 - Math.sin(t * 3.1) * 0.25, 5, 0.9, C.coral, 0.2, 0.25, 3.9 * s).chocaR(0.2, 3.9, 0.7, 1);
  G.add(o.hacer(k.luz));
  const ent = new THREE.Group(), e = new Obra(); e.pila(t => 0.9 - t * 0.3, 8, 1.6, i => i % 2 ? '#8db795' : '#a7ccad', 0, 0, 0, { n: 26 }).cil(0.2, 0.2, 0.3, C.oro, 0, 1.6, 0, { t: 'laton' }); ent.add(e.hacer()); const cab = new THREE.Group(), q = new Obra(); q.caja(1.7, 1.25, 1.1, C.crema, 0, 0, 0, { r: 0.2 }).caja(1.36, 0.88, 0.1, C.tinta, 0, 0.2, 0.54).cil(0.04, 0.04, 0.5, C.oro, 0, 1.25, 0, { t: 'laton', n: 6 }).bola(0.13, '#ffd070', 0, 1.82, 0, { t: 'luz', n: 10 }).cil(0.2, 0.2, 0.16, C.coral, 0.92, 0.6, 0, { rz: Math.PI / 2, c: true }).cil(0.2, 0.2, 0.16, C.coral, -0.92, 0.6, 0, { rz: Math.PI / 2, c: true }); cab.add(q.hacer(k.luz)); const ojos = [-0.3, 0.3].map(x => { const m = new THREE.Mesh(new THREE.CircleGeometry(0.13, 16), new THREE.MeshBasicMaterial({ color: '#8dffc8' })); m.position.set(x, 0.66, 0.6); cab.add(m); return m; }); cab.position.y = 1.85; ent.add(cab); ent.position.set(0, 0.25, -3.75); G.add(ent);
  const pe = {}; for (const c of 'ehdf') { const g = new THREE.Group(); g.add(pieza(new Obra(), 'p', true, 0, 0, 0, 0.22).hacer()); const [x, z] = pos(c + '2'); g.position.set(x, Y, z); G.add(g); pe[c + '2'] = g; }
  const p = pantalla(640, 170, (g, w, h, a) => { g.clearRect(0, 0, w, h); if (!a) return; g.fillStyle = '#fbf4e6'; g.beginPath(); g.roundRect(6, 6, w - 12, h - 44, 36); g.fill(); g.beginPath(); g.moveTo(290, h - 44); g.lineTo(320, h - 6); g.lineTo(350, h - 44); g.fill(); g.fillStyle = '#12303a'; g.textAlign = 'center'; g.textBaseline = 'middle'; let f = 42; do g.font = `700 ${f--}px ${TEXTO}, sans-serif`; while (g.measureText(a).width > w - 60); g.fillText(a, w / 2, (h - 36) / 2); }); p.m.transparent = true; const b = new THREE.Mesh(new THREE.PlaneGeometry(5.8, 1.54), p.m); b.position.set(0, 5.1, -3.4); b.visible = false; G.add(b);
  let n = -1, s = 9;
  return {
    g: G, choques: o.choques.concat(new Obra().chocaR(0, -3.75, 1, 4).choques), punto: [0, 5.1, 2.4], vista: [-0.05, 0.28, 9.5], letrero: [6.2, 0.6, -0.5], luces: [[-0.4, 4.6, 0.5, 0xffd9a0, 24]],
    accion: () => s < 1.4 ? null : `Jugar ${JUG[(n + 1) % 4][1]}`,
    usar() { if (n >= 0) { const [x, z] = pos(JUG[n][0]); pe[JUG[n][0]].position.set(x, Y, z); } n = (n + 1) % 4; s = 0; b.visible = false; k.sfx('arrastra'); },
    tick(dt, t) { const a = s; s += dt; if (n >= 0 && s < 1) { const [f, d] = JUG[n], A = pos(f), B = pos(d), q = suave(s / 0.7); pe[f].position.set(A[0] + (B[0] - A[0]) * q, Y + Math.sin(q * 3.14) * 0.4, A[1] + (B[1] - A[1]) * q); } if (a < 0.9 && s >= 0.9 && n >= 0) { p.pinta(JUG[n][2]); b.visible = true; k.sfx('bot'); } if (s > 8 && b.visible) b.visible = false; cab.rotation.x = s > 0.9 && s < 2.4 ? Math.sin(s * 9) * 0.12 : Math.sin(t * 0.8) * 0.03; cab.rotation.y = Math.sin(t * 0.5) * 0.12; const c = (t % 3.7) < 0.12 ? 0.1 : 1; ojos.forEach(o2 => { o2.scale.y = c; }); }
  };
}
