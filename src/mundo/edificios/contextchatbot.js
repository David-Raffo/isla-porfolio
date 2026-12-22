import * as THREE from 'three';
import { C, Obra, redondo, cartel, TEXTO, rebote, tope } from '../util.js';

const CHARLAS = [
  [['¿Abrís los sábados?', 0], ['Sí, de diez a dos. ¿Te apunto?', 1], ['Vale, a las once', 0], ['Hecho. Te escribimos hoy.', 1]],
  [['Busco unas botas de agua', 0], ['Tengo dos que te encajan', 1], ['Las amarillas', 0], ['Ya están en tu carrito', 1]],
  [['¿Quién ganó anoche?', 0], ['De eso no sé: soy de esta tienda', 1], ['Vale, ¿hacéis envíos?', 0], ['Sí. Dime tu código postal', 1]]
];
export default function (k) {
  const o = new Obra(), G = new THREE.Group();
  o.lamina(redondo(7, 7, 1), 0.35, C.petrol, 0, 0, 0).lamina(redondo(6.1, 6.1, 0.7), 0.3, C.crema, 0, 0.35, 0);
  for (const x of [-2.2, 2.2]) for (const z of [-2.2, 2.2]) o.caja(0.6, 9, 0.6, C.turquesa, x, 0.6, z); for (const y of [0.65, 2.7, 4.75, 6.8, 8.85]) for (const s of [-1, 1]) { o.caja(3.9, 0.22, 0.24, C.turquesa, 0, y, s * 2.25, { r: 0.04 }).caja(0.24, 0.22, 3.9, C.turquesa, s * 2.25, y, 0, { r: 0.04 }); } for (const s of [-1, 1]) o.caja(0.14, 8.2, 0.16, C.turquesa, 0, 0.7, s * 2.25, { r: 0.03 }).caja(0.16, 8.2, 0.14, C.turquesa, s * 2.25, 0.7, 0, { r: 0.03 });
  o.caja(4.2, 8.2, 4.2, '#ffd58a', 0, 0.8, 0, { t: 'vidrio' }).caja(2.3, 3.4, 0.5, C.tinta, 0, 2.6, -1.4).cil(0.7, 0.7, 0.2, C.crema, 0, 4.5, -1.08, { rx: Math.PI / 2, c: true }).caja(3.4, 0.12, 3.4, '#ffe2a6', 0, 8.55, 0, { t: 'luz' });
  o.lamina(redondo(6, 6, 0.5), 0.3, C.ambar, 0, 9.3, 0).lamina(redondo(5.3, 5.3, 0.9), 0.34, '#e89c2f', 0, 9.62, 0).lamina(redondo(4.4, 4.4, 1.2), 0.34, C.ambar, 0, 9.98, 0).lamina(redondo(3.2, 3.2, 1.2), 0.34, '#e89c2f', 0, 10.34, 0).cil(0.5, 0.8, 0.9, C.petrol, -1.1, 10.6, 0, { n: 16 }).cil(0.5, 0.8, 0.9, C.petrol, 1.1, 10.6, 0, { n: 16 }).choca(0, 0, 5.2, 5.2, 11);
  G.add(o.hacer(k.luz));
  const aur = new THREE.Group(), a = new Obra(), n = 13; for (let i = 0; i < n; i++) { const t = i / (n - 1) * 2 - 1, y = 1.5 - t * t * 1.15; a.caja(0.62, 0.92, 1.3 - Math.abs(t) * 0.1, i % 2 ? '#d5553f' : C.coral, t * 3.1, y, 0, { rz: -t * 0.55, r: 0.12 }); } for (const s of [-1, 1]) a.pila(t => 0.95 + t * 0.35, 5, 1.1, i => i % 2 ? '#d5553f' : C.coral, s * 3.2, -0.45, 0, { n: 24 }).cil(1.05, 1.05, 0.08, C.tinta, s * 3.2, -0.5, 0, { n: 24 });
  aur.add(a.hacer()); aur.position.y = 12; aur.rotation.y = 0.12; G.add(aur);
  const bocas = [0, 1, 2, 3].map(i => { const c = document.createElement('canvas'); c.width = 640; c.height = 170; const g = c.getContext('2d'), t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.PlaneGeometry(6.6, 1.75), new THREE.MeshBasicMaterial({ map: t, transparent: true })); m.position.set(i % 2 ? 1.1 : -1.1, 7.7 - i * 1.7, 3.6 + i * 0.12); m.scale.setScalar(0); m.visible = false; G.add(m); return { m, pon(txt, bot) { g.clearRect(0, 0, 640, 170); g.fillStyle = bot ? '#ffb03b' : '#fbf4e6'; g.beginPath(); g.roundRect(8, 8, 624, 130, 40); g.fill(); g.beginPath(); g.moveTo(bot ? 520 : 90, 130); g.lineTo(bot ? 580 : 60, 166); g.lineTo(bot ? 570 : 150, 130); g.fill(); g.fillStyle = '#12303a'; let f = 44; do g.font = `700 ${f--}px ${TEXTO}, sans-serif`; while (g.measureText(txt).width > 570); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 320, 75); t.needsUpdate = true; } }; });
  let e = -1, n0 = -1, dicho = -1;
  return {
    g: G, choques: o.choques, punto: [0, 5.6, 3.2], vista: [0.3, 0.04, 13], letrero: [-5.4, 4.6, 0.3], luces: [[0, 6, 3, 0xffc060, 30]],
    accion: () => e >= 0 && e < 7 ? null : e < 0 ? 'Descolgar el teléfono' : 'Atender otra llamada',
    usar() { n0 = (n0 + 1) % 3; e = 0; dicho = -1; bocas.forEach((b, i) => { b.m.visible = false; b.pon(...CHARLAS[n0][i]); }); k.sfx('telefono'); },
    tick(dt, t) {
      if (e >= 0) { e += dt; bocas.forEach((b, i) => { const q = tope((e - 0.7 - i * 1.5) / 0.35); b.m.visible = q > 0; b.m.scale.setScalar(Math.max(0.001, e > 13 ? tope(1 - (e - 13) * 3) : rebote(q))); if (q > 0 && dicho < i) { dicho = i; k.sfx(i % 2 ? 'bot' : 'burbuja'); } }); if (e > 13.6) e = -1; }
      const v = e >= 0 && e < 13; aur.position.y += ((v ? 13.6 + Math.sin(t * 3) * 0.12 : 12) - aur.position.y) * Math.min(1, dt * 5); aur.rotation.z += ((v ? Math.sin(t * 2.2) * 0.1 - 0.18 : 0) - aur.rotation.z) * Math.min(1, dt * 5);
    }
  };
}
