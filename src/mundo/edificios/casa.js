import * as THREE from 'three';
import { C, Obra, redondo } from '../util.js';

export default function (k) {
  const o = new Obra(), G = new THREE.Group();
  o.lamina(redondo(12.4, 10.4, 1), 0.28, C.petrol, 0, 0, 0).lamina(redondo(11.4, 9.4, 0.8), 0.22, C.madera, 0, 0.28, 0); for (let i = 0; i < 7; i++) o.caja(8.4 - (i % 2) * 0.12, 0.68, 5.6 - (i % 2) * 0.12, i % 2 ? '#eedcb8' : C.crema, 0, 0.5 + i * 0.7, -0.9);
  for (let i = 0; i < 11; i++) o.caja(9.6, 0.3, 6.9 - i * 0.62, i % 2 ? '#d9553e' : C.coral, 0, 5.4 + i * 0.34, -0.9, { r: 0.03 }); o.caja(1.3, 3.6, 1.3, C.nogal, 2.7, 6.4, -1.6).caja(1.6, 0.3, 1.6, C.petrol, 2.7, 9.9, -1.6);
  o.caja(3.7, 2.5, 0.3, C.petrol, -1.7, 1.75, 1.85).caja(3.3, 2.1, 0.3, '#ffd890', -1.7, 1.95, 1.95, { t: 'luz' }).caja(0.12, 2.1, 0.36, C.petrol, -1.7, 1.95, 1.97).caja(3.3, 0.12, 0.36, C.petrol, -1.7, 2.95, 1.97).caja(4, 0.3, 0.8, C.madera, -1.7, 1.5, 2.15).caja(1.3, 0.85, 0.08, C.tinta, -2.3, 1.98, 2.12, { r: 0.03 }).caja(0.16, 0.3, 0.08, C.tinta, -2.3, 1.75, 2.12).cil(0.18, 0.14, 0.3, C.coral, -0.8, 1.8, 2.25, { n: 14 }); for (let i = 0; i < 4; i++) o.disco(0.3 - i * 0.05, 0.1, C.hoja, -0.8, 2.12 + i * 0.13, 2.25, { n: 10 });
  o.caja(1.9, 3.2, 0.4, C.petrol, 2.2, 0.5, 1.8).caja(1.5, 2.9, 0.3, '#2f8f88', 2.2, 0.5, 1.95).bola(0.1, C.oro, 2.7, 1.9, 2.16, { t: 'laton', n: 8 }).cil(0.38, 0.38, 0.1, '#ffd890', 2.2, 2.75, 2.1, { t: 'luz', rx: Math.PI / 2, c: true }).caja(2.4, 0.22, 1.3, C.ambar, 2.2, 3.95, 2.4, { rx: 0.2 }).choca(0, -0.9, 8.8, 6, 10);
  o.en(5, 0.5, 4.4, -0.3).cil(0.1, 0.1, 1.5, C.nogal, 0, 0, 0, { n: 8 }).caja(0.9, 0.8, 1.2, C.ambar, 0, 1.45, 0, { r: 0.2 }).caja(0.6, 0.08, 0.06, C.tinta, 0, 1.95, 0.6).caja(0.06, 0.5, 0.3, C.coral, 0.5, 1.9, -0.1).chocaR(0, 0, 0.6, 3).en(); o.en(-4.6, 0.5, 4.2, 0.35).caja(2.6, 0.14, 0.8, C.madera, 0, 0.6, 0).caja(2.6, 0.7, 0.12, C.madera, 0, 0.85, -0.42).caja(0.14, 0.6, 0.7, C.petrol, -1.1, 0, 0).caja(0.14, 0.6, 0.7, C.petrol, 1.1, 0, 0).choca(0, 0, 2.7, 1, 1.6).en();
  G.add(o.hacer(k.luz));
  const gato = new THREE.Group(), g = new Obra(); g.bola(0.34, '#f0a04a', 0, 0.24, 0, { e: [1.35, 0.78, 1], n: 16 }).bola(0.23, '#f0a04a', 0.42, 0.4, 0.12, { n: 14 }).mete('pint', new THREE.ConeGeometry(0.08, 0.16, 6), '#f0a04a', 0.34, 0.63, 0.12).mete('pint', new THREE.ConeGeometry(0.08, 0.16, 6), '#f0a04a', 0.52, 0.62, 0.12).bola(0.12, C.crema, 0.55, 0.34, 0.2, { n: 10, m: 8 }); gato.add(g.hacer()); const cola = new THREE.Group(), c = new Obra(); c.tubo([[0, 0, 0], [-0.25, 0.02, 0.18], [-0.3, 0.05, 0.42], [-0.1, 0.06, 0.5]], 0.065, '#d8842f', { t: 'pint' }); cola.add(c.hacer()); cola.position.set(-0.4, 0.14, 0); gato.add(cola); gato.position.set(-4.9, 1.24, 4.3); gato.rotation.y = 0.35; G.add(gato);
  const hu = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 0.22, 16), new THREE.MeshStandardMaterial({ color: '#e9e3dc', roughness: 1, transparent: true, opacity: 0.75 }), 9), mm = new THREE.Matrix4(); hu.frustumCulled = false; G.add(hu);
  let mimo = 0;
  return {
    g: G, choques: o.choques, suelos: [{ x: 0, z: 0, w: 5.7, d: 4.7, y: 0.5 }], punto: [1.4, 5.4, 4], vista: [0.2, 0.12, 11], letrero: [-2.2, 7.4, 0.15], luces: [[0, 4, 5, 0xffc070, 30]],
    accion: () => 'Conocer a David', abre: true, usar() { }, secreto: { id: 'gato', p: [-4.6, 5.4, 1.9], usar() { mimo = 3; k.sfx('ronroneo'); } },
    tick(dt, t) { mimo = Math.max(0, mimo - dt); gato.scale.y = 1 + Math.sin(t * (mimo ? 7 : 1.7)) * 0.035; cola.rotation.y = Math.sin(t * (mimo ? 6 : 1.2)) * (mimo ? 0.5 : 0.18); for (let i = 0; i < 9; i++) { const q = (t * 0.13 + i / 9) % 1, s = 0.35 + q * 0.95; hu.setMatrixAt(i, mm.makeScale(s * (1 - q ** 5), 1, s * (1 - q ** 5)).setPosition(2.7 + q * q * 2.6 + Math.sin(q * 9 + i) * 0.2, 10.4 + q * 6.2, -1.6 - q * 0.6)); } hu.instanceMatrix.needsUpdate = true; }
  };
}
