import * as THREE from 'three';
import { C, Obra, redondo, halo, mezcla, suave } from '../util.js';
import { POSICION } from '../../datos/tablero.js';

const L = 2.6, pos = c => [(c.charCodeAt(0) - 97 - 3.5) * L, (4.5 - +c[1]) * L];
const perfil = P => t => { for (let i = 1; i < P.length; i++) if (t <= P[i][0]) { const [a, b] = P[i - 1], [c, d] = P[i]; return mezcla(b, d, (t - a) / (c - a)); } return P[P.length - 1][1]; };
const F = {
  p: [2.3, 11, perfil([[0, 0.78], [0.14, 0.74], [0.2, 0.5], [0.5, 0.3], [0.6, 0.3], [0.62, 0.5], [0.68, 0.5], [0.7, 0.34], [0.84, 0.46], [0.94, 0.38], [1, 0.2]])],
  t: [3, 12, perfil([[0, 0.92], [0.14, 0.9], [0.2, 0.62], [0.7, 0.5], [0.75, 0.72], [0.98, 0.76], [1, 0.76]])],
  r: [4.7, 18, perfil([[0, 0.98], [0.1, 0.95], [0.15, 0.62], [0.6, 0.34], [0.64, 0.66], [0.68, 0.64], [0.7, 0.42], [0.85, 0.62], [0.9, 0.5], [0.94, 0.2], [1, 0.16]])],
  d: [4.2, 16, perfil([[0, 0.96], [0.1, 0.94], [0.15, 0.6], [0.6, 0.32], [0.66, 0.62], [0.7, 0.6], [0.72, 0.4], [0.88, 0.7], [0.93, 0.3], [1, 0.24]])]
};
export const pieza = (o, tipo, blanca, x, z, y = 0, e = 1) => { const [h, n, p] = F[tipo], c = blanca ? i => i % 2 ? '#efe2c8' : C.blanco : i => i % 2 ? '#2c4650' : '#1b343d'; o.pila(t => p(t) * e, n, h * e, c, x, y, z, { n: 24, cc: blanca ? '#ffffff' : '#8f9ea6' }); if (tipo === 't') for (let i = 0; i < 4; i++) o.caja(0.4 * e, 0.42 * e, 0.4 * e, blanca ? C.blanco : '#1b343d', x + Math.cos(i * 1.571 + 0.78) * 0.54 * e, y + h * e, z + Math.sin(i * 1.571 + 0.78) * 0.54 * e, { ry: -i * 1.571 - 0.78 }); if (tipo === 'r') o.caja(0.14 * e, 0.62 * e, 0.12 * e, C.oro, x, y + h * e, z, { t: 'laton' }).caja(0.44 * e, 0.13 * e, 0.12 * e, C.oro, x, y + (h + 0.28) * e, z, { t: 'laton' }); if (tipo === 'd') for (let i = 0; i < 7; i++) o.bola(0.1 * e, C.oro, x + Math.cos(i * 0.8976) * 0.58 * e, y + h * 0.92 * e, z + Math.sin(i * 0.8976) * 0.58 * e, { t: 'laton', n: 8, m: 6 }); return o; };

const DESTINOS = ['d2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8', 'a1', 'b1', 'c1', 'e1', 'f1'];
export default function (k) {
  const o = new Obra(), G = new THREE.Group(), Y = 0.42;
  o.lamina(redondo(23.4, 23.4, 0.7), 0.2, C.nogal, 0, 0, 0).lamina(redondo(22.2, 22.2, 0.4), 0.2, C.petrol, 0, 0.2, 0);
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) o.mete('pint', new THREE.PlaneGeometry(L - 0.05, L - 0.05).rotateX(-Math.PI / 2), (i + j) % 2 ? '#4f8f78' : '#f6e6c6', (i - 3.5) * L, Y, (j - 3.5) * L);
  for (const [b, S] of [[true, POSICION.blancas], [false, POSICION.negras]]) for (const t in S) for (const c of S[t]) { if (c === 'd1' || c === 'g8') continue; const [x, z] = pos(c); pieza(o, t, b, x, z, Y); o.chocaR(x, z, 0.85, 4); }
  o.en(-14.6, 0, -11.5, 0.3).disco(4.4, 0.5, C.petrol, 0, 0, 0).disco(4, 0.4, C.nogal, 0, 0.5, 0); const [, , pt] = F.t; o.pila(t => pt(t) * 4.1, 26, 12, i => i % 2 ? '#efe2c8' : C.blanco, 0, 0.9, 0, { n: 40 }).chocaR(0, 0, 4.3, 15).disco(2.5, 0.2, '#ffe2a6', 0, 12.9, 0); for (let i = 0; i < 6; i++) o.caja(1.5, 1.9, 1, C.blanco, Math.sin(i * 1.0472) * 2.6, 12.9, Math.cos(i * 1.0472) * 2.6, { ry: i * 1.0472 }); for (let i = 0; i < 3; i++) o.caja(0.7, 1.5, 0.3, '#ffd58a', 0, 3.6 + i * 2.6, 2.28 - i * 0.06, { t: 'luz' }); o.en();
  G.add(o.hacer(k.luz));
  const torre = new THREE.Group(); torre.add(pieza(new Obra(), 't', true, 0, 0).hacer()); const [x0, z0] = pos('d1'); torre.position.set(x0, Y, z0); G.add(torre); const rey = new THREE.Group(); rey.add(pieza(new Obra(), 'r', false, 0, 0).hacer()); const [xr, zr] = pos('g8'); rey.position.set(xr, Y, zr); G.add(rey);
  const mg = new THREE.MeshBasicMaterial({ color: '#ffd070', transparent: true, opacity: 0.4, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), marcas = new THREE.InstancedMesh(new THREE.RingGeometry(0.62, 0.86, 28).rotateX(-Math.PI / 2), mg, DESTINOS.length), mm = new THREE.Matrix4(); DESTINOS.forEach((c, i) => { const [x, z] = pos(c); marcas.setMatrixAt(i, mm.makeTranslation(x, Y + 0.03, z)); }); marcas.frustumCulled = false; G.add(marcas);
  let est = 'juega', t0 = 0, sobre = null, q = 0, de = [x0, z0], a = null, mal = false;
  const mueve = c => { a = pos(c); de = [torre.position.x, torre.position.z]; q = 0; est = 'mueve'; mal = c !== 'd8'; k.sfx('arrastra'); };
  return {
    g: G, choques: o.choques, suelos: [{ x: 0, z: 0, w: 11.6, d: 11.6, y: Y }], punto: [0, 0, 13], llega: [1.3, 12.4], vista: [0.1, 0.46, 13], letrero: [6.6, 13.4, -0.1], luces: [[0, 7, 0, 0xffd090, 40]],
    accion: () => est === 'mate' ? 'Volver a colocar las piezas' : null, pista: () => est === 'juega' ? 'Mate en una: pisa la casilla a la que llevarías la torre blanca' : null,
    usar() { if (est !== 'mate') return; est = 'juega'; torre.position.set(x0, Y, z0); rey.rotation.z = 0; rey.position.y = Y; k.sfx('madera'); k.sombra(); },
    tick(dt, t, j) {
      mg.opacity = est === 'juega' ? 0.32 + 0.2 * Math.sin(t * 3) : Math.max(0, mg.opacity - dt * 2);
      if (est === 'juega' && j) { let c = null; for (const d of DESTINOS) { const [x, z] = pos(d); if (Math.abs(j[0] - x) < L * 0.42 && Math.abs(j[1] - z) < L * 0.42) c = d; } if (c !== sobre) { sobre = c; t0 = 0; if (c) k.sfx('tic'); } else if (c) { t0 += dt; if (t0 > 0.55) { mueve(c); k.aparta?.(pos(c), 1.7); } } }
      if (est === 'mueve' || est === 'vuelve') { q = Math.min(1, q + dt * 1.25); const s = suave(q); torre.position.set(mezcla(de[0], a[0], s), Y + Math.sin(q * Math.PI) * 0.5, mezcla(de[1], a[1], s)); if (q === 1) { k.sfx('madera'); k.sombra(); if (est === 'vuelve') { est = 'juega'; sobre = null; } else if (mal) { est = 'piensa'; t0 = 0; k.decir('Ahí no es mate. Fíjate en el rey negro: ¿por dónde podría escapar?'); } else { est = 'cae'; t0 = 0; k.sfx('mate'); k.decir('¡Jaque mate! Sus propios peones le cierran la salida.'); k.brillo?.(rey); } } }
      if (est === 'piensa') { t0 += dt; if (t0 > 1.3) { a = [x0, z0]; de = [torre.position.x, torre.position.z]; q = 0; est = 'vuelve'; } }
      if (est === 'cae') { t0 += dt; const s = Math.min(1, t0 / 0.8); rey.rotation.z = -s * s * 1.5; rey.position.y = Y + s * 0.75; if (s === 1) { est = 'mate'; k.sfx('madera'); k.sombra(); } }
    }
  };
}
