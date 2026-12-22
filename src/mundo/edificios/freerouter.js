import * as THREE from 'three';
import { C, Obra, redondo, halo, forma } from '../util.js';

const N = 19, R = 10.6, Z = 3.2, ang = i => (-104 + i * 208 / (N - 1)) * Math.PI / 180;
export default function (k) {
  const o = new Obra(), G = new THREE.Group();
  o.disco(2.1, 0.3, C.petrol, 0, 0, Z).disco(1.8, 0.14, C.madera, 0, 0.3, Z).aro(1.95, 0.06, C.oro, 0, 0.32, Z, { rx: Math.PI / 2 });
  for (let i = 0; i < N; i++) {
    const a = ang(i), s = Math.sin(a), c = -Math.cos(a); o.en(s * R / 2, 0, Z + c * R / 2, -a);
    for (const x of [-0.26, 0.26]) o.caja(0.07, 0.1, R - 2.6, C.oro, x, 0.12, -0.3, { t: 'laton', r: 0.01 }); for (let j = 0; j < 8; j++) o.caja(0.86, 0.09, 0.2, C.nogal, 0, 0.03, -3.9 + j * 1.0, { r: 0.02 });
    const T = [C.coral, C.ambar, C.azul, C.turquesa, C.rosa, C.salvia]; o.en(s * R, 0, Z + c * R, -a).pila(t => 0.62 - t * 0.2, 6, 1.7 + (i % 3) * 0.5, j => j % 2 ? C.crema : T[i % 6], 0, 0, 0, { n: 14 }).chocaR(0, 0, 0.75, 3);
  }
  o.en(-9.2, 0, 8, 0.5).lamina(redondo(4.8, 4.8, 0.4), 0.3, C.petrol, 0, 0, 0).choca(0, 0, 4.2, 4.2, 9); for (let i = 0; i < 5; i++) o.caja(3.5 - i * 0.04, 0.72, 3.5 - i * 0.04, i % 2 ? '#dfe3ef' : '#9fb2ea', 0, 0.3 + i * 0.78, 0);
  o.lamina(redondo(4.8, 4.8, 0.3), 0.22, C.madera, 0, 4.2, 0).caja(3.9, 2, 3.9, '#ffe2a6', 0, 4.4, 0, { t: 'luz' }); for (const x of [-1.95, -0.65, 0.65, 1.95]) for (const z of [-1.98, 1.98]) o.caja(0.18, 2.05, 0.18, C.petrol, x, 4.4, z).caja(0.18, 2.05, 0.18, C.petrol, z, 4.4, x); for (let i = 0; i < 5; i++) o.lamina(redondo(5.4 - i * 1.0, 5.4 - i * 1.0, 0.2), 0.24, i % 2 ? '#5f7fe0' : '#7b9cff', 0, 6.45 + i * 0.26, 0);
  o.cil(0.06, 0.06, 1.6, C.oro, 0, 7.6, 0, { t: 'laton' }).bola(0.18, C.coral, 0, 9.3, 0, { n: 12 });
  o.en(11.9, 0, 6.4, 0).disco(0.9, 0.3, C.petrol, 0, 0, 0).cil(0.16, 0.22, 12.6, C.crema, 0, 0.3, 0, { n: 12 }).bola(0.34, C.oro, 0, 13.1, 0, { t: 'laton', n: 14 }).chocaR(0, 0, 0.8, 12).caja(0.08, 11, 0.5, C.nogal, 0.35, 0.6, 0, { r: 0.01 });
  o.en(3.6, 0, 8.6, -0.2).disco(0.7, 0.25, C.petrol, 0, 0, 0).caja(0.8, 1, 0.8, '#7b9cff', 0, 0.25, 0).chocaR(0, 0, 0.8, 2); o.en(); G.add(o.hacer(k.luz));
  const brazos = [0, 1, 2].map(i => { const g = new THREE.Group(), b = new Obra(); b.lamina(redondo(3.6, 0.75, 0.2), 0.14, i % 2 ? C.ambar : C.coral, -2, 0, 0, { pie: true }).caja(0.32, 0.78, 0.18, C.crema, -2.9, -0.39, 0.01, { r: 0.01 }).bola(0.24, i ? '#8dffb0' : '#ffd070', 0.05, 0.05, 0.3, { t: 'luz', n: 10 }); g.add(b.hacer(k.luz)); g.position.set(11.8, 6.4 + i * 2.4, 6.62); G.add(g); return g; });
  const palanca = new THREE.Group(), pl = new Obra(); pl.cil(0.07, 0.07, 1.5, C.oro, 0, 0, 0, { t: 'laton', n: 10 }).bola(0.19, C.coral, 0, 1.55, 0, { n: 14 }); palanca.add(pl.hacer()); palanca.position.set(3.6, 1.2, 8.6); palanca.rotation.x = 0.5; G.add(palanca);
  const mb = new THREE.MeshBasicMaterial(), bom = new THREE.InstancedMesh(new THREE.SphereGeometry(0.34, 12, 10), mb, N), mm = new THREE.Matrix4(), col = new THREE.Color(), h = []; for (let i = 0; i < N; i++) { const a = ang(i), y = 2.05 + (i % 3) * 0.5; bom.setMatrixAt(i, mm.makeTranslation(Math.sin(a) * R, y, Z - Math.cos(a) * R)); h.push(y); } bom.frustumCulled = false; G.add(bom);
  const vag = new THREE.Group(), v = new Obra(); v.caja(0.95, 0.24, 1.5, C.coral, 0, 0.36, 0).caja(0.95, 0.4, 0.14, C.coral, 0, 0.55, -0.68).caja(0.95, 0.4, 0.14, C.coral, 0, 0.55, 0.68); for (const x of [-0.36, 0.36]) for (const z of [-0.45, 0.45]) v.cil(0.17, 0.17, 0.12, C.tinta, x, 0.33, z, { rz: Math.PI / 2, c: true, n: 14 }); v.bola(0.4, '#ffe9b0', 0, 0.98, 0, { t: 'luz', n: 16 }); const lv = new THREE.MeshBasicMaterial({ vertexColors: true }); lv.color.setScalar(2); vag.add(v.hacer(lv)); const hl = halo(0xffc060, 2.6, 0.7); hl.position.y = 1; vag.add(hl); G.add(vag);
  const caida = new Float32Array(N); let i = 9, d = 0, s = 1, luz = 0, tir = 0; const elige = () => { let n; do n = Math.random() * N | 0; while (caida[n] > 0 || n === i); return n; };
  const pintaB = t => { for (let j = 0; j < N; j++) { if (caida[j] > 0) col.setRGB(1.9, 0.18, 0.12); else if (j === i) col.setRGB(0.5, 2.1, 0.9).multiplyScalar(0.6 + luz); else col.setRGB(0.5, 0.62, 1).multiplyScalar(0.7 + 0.2 * Math.sin(t * 2 + j)); bom.setColorAt(j, col); } bom.instanceColor.needsUpdate = true; }; pintaB(0);
  return {
    g: G, choques: o.choques, punto: [3.6, 10.2, 3], vista: [0.05, 0.36, 13], letrero: [-3.6, 10.6, 0.2], luces: [[0, 4, Z, 0xffc070, 26]],
    accion: () => tir > 0 ? null : `Cortar la vía ${i + 1}`,
    usar() { const viejo = i; tir = 0.7; caida[i] = 9; i = elige(); k.sfx('palanca'); k.decir(`Vía ${viejo + 1} cortada. La petición llega por la ${i + 1}.`); if (d > 0.02) { i = viejo; s = -2.4; } },
    tick(dt, t) {
      tir = Math.max(0, tir - dt); palanca.rotation.x += ((tir > 0 ? -0.6 : 0.5) - palanca.rotation.x) * Math.min(1, dt * 10); luz = Math.max(0, luz - dt * 1.5); for (let j = 0; j < N; j++) caida[j] = Math.max(0, caida[j] - dt);
      d += dt * 0.42 * s; if (d >= 1) { d = 1; s = -1.2; luz = 1.6; if (k.cerca) k.sfx('campana'); } if (d <= 0) { d = 0; s = 1; i = elige(); }
      const a = ang(i), e = d * d * (3 - 2 * d) * (R - 1.4); vag.position.set(Math.sin(a) * e, 0.05, Z - Math.cos(a) * e); vag.rotation.y = -a; brazos.forEach((b, j) => { b.rotation.z += ((((i + j) % 3 ? 0 : -0.75)) - b.rotation.z) * Math.min(1, dt * 5); }); pintaB(t);
    }
  };
}
