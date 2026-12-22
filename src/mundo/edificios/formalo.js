import * as THREE from 'three';
import { C, M, Obra, redondo, circulo, pantalla, encaja, TEXTO } from '../util.js';

const hueco = (s, r) => { const p = new THREE.Path(); p.absarc(0, 0, r, 0, Math.PI * 2, true); s.holes.push(p); return s; };
const PEDIDOS = [['una tuerca M8', () => hueco(circulo(3, 6), 1.5), 2.6], ['hazla cuadrada', () => hueco(redondo(5.2, 5.2, 0.05), 1.5), 2.6], ['el doble de alta', () => hueco(redondo(5.2, 5.2, 0.05), 1.5), 5.2], ['redondea las esquinas', () => hueco(redondo(5.2, 5.2, 1.5), 1.5), 5.2]];

export default function (k) {
  const o = new Obra(), G = new THREE.Group();
  o.lamina(redondo(14, 15, 1.4), 0.5, C.petrol, 0, 0, 0).lamina(redondo(13, 14, 1.1), 0.35, C.tinta, 0, 0.5, 0);
  for (const s of [-1, 1]) { for (let i = 0; i < 12; i++) o.caja(1.3 - (i % 2) * 0.12, 1.3, 1.9 - (i % 2) * 0.12, i % 2 ? '#e7d3ac' : C.crema, s * 5.9, 0.85 + i * 1.32, 0); o.cil(0.16, 0.16, 15.6, C.oro, s * 4.95, 0.9, 0, { t: 'laton', n: 12 }).choca(s * 5.9, 0, 1.6, 2.2, 17); }
  o.lamina(redondo(13.8, 2.6, 0.5), 0.45, C.coral, 0, 16.7, 0).lamina(redondo(13.2, 2.2, 0.4), 0.45, '#d5553f', 0, 17.15, 0).caja(0.5, 3.2, 0.5, C.petrol, 0, 17.5, 0).caja(0.36, 0.36, 9.4, C.oro, 0, 0.9, 0, { t: 'laton', r: 0.05 });
  o.caja(5.4, 1.5, 1.1, C.crema, 0, 0.7, 6.9, { rx: -0.32 }).cil(0.36, 0.36, 0.4, C.coral, 3.4, 1.25, 6.7, { rx: 1.2, n: 18 }).choca(0, 7, 6.4, 1.4, 2);
  o.tubo([[0, 20.4, 0.4], [1.2, 18.6, 1.2], [2.6, 17.6, 1.1]], 0.09, C.lima, { t: 'pint' });
  G.add(o.hacer(k.luz));
  const bob = new THREE.Group(), b = new Obra(); b.disco(2.3, 0.18, C.petrol, 0, -0.75, 0, { bajo: true }).disco(2.3, 0.18, C.petrol, 0, 0.57, 0, { bajo: true }).cil(1.95, 1.95, 1.2, C.lima, 0, -0.6, 0, { n: 32 }); for (let i = 0; i < 5; i++) b.bola(0.3, C.crema, Math.cos(i * 1.2566) * 1.3, 0.76, Math.sin(i * 1.2566) * 1.3, { n: 10, m: 8 }); b.bola(0.4, C.coral, 0, 0.8, 0, { n: 12 }); bob.add(b.hacer()); bob.rotation.x = Math.PI / 2; const eje = new THREE.Group(); eje.position.set(0, 20.6, 0); eje.add(bob); G.add(eje);
  const cama = new THREE.Group(), c = new Obra(); c.lamina(redondo(7.8, 7.8, 0.5), 0.35, C.carbon, 0, 1.25, 0); for (let i = -3; i <= 3; i++) c.caja(0.04, 0.02, 7.2, '#56636b', i, 1.6, 0, { r: 0 }).caja(7.2, 0.02, 0.04, '#56636b', 0, 1.6, i, { r: 0 }); cama.add(c.hacer()); G.add(cama);
  const puente = new THREE.Group(), p = new Obra(); p.caja(11, 0.9, 0.7, C.petrol, 0, 0, -0.9).caja(11, 0.14, 0.14, C.oro, 0, 0.6, -0.45, { t: 'laton' }).caja(1.5, 1.6, 1.7, C.tinta, -5.9, -0.35, -0.1).caja(1.5, 1.6, 1.7, C.tinta, 5.9, -0.35, -0.1); puente.add(p.hacer());
  const cab = new THREE.Group(), q = new Obra(); q.caja(1.9, 2.1, 1.5, C.coral, 0, 0.5, 0.15).caja(1.3, 0.5, 1.1, '#d5553f', 0, 0.05, 0.1).cil(0.42, 0.1, 0.6, C.oro, 0, -0.5, 0, { t: 'laton', n: 14 }).cil(0.5, 0.5, 0.1, C.crema, 0, 1.6, 0.94, { rx: Math.PI / 2, c: true, n: 20 }).bola(0.16, '#ffdf9a', 0, -0.46, 0, { t: 'luz', n: 10, m: 8 }); cab.add(q.hacer(k.luz)); puente.add(cab); G.add(puente);
  const pant = pantalla(512, 150, (g, w, h, a, b2) => { g.fillStyle = '#0c1a16'; g.fillRect(0, 0, w, h); g.fillStyle = '#a6e35a'; encaja(g, '«' + a + '»', w - 52, 46, TEXTO); g.fillText('«' + a + '»', 26, 62); g.fillStyle = '#6f9d7d'; g.font = `400 32px ${TEXTO}, sans-serif`; g.fillText(b2, 26, 116); }, 1.25);
  const mp = new THREE.Mesh(new THREE.PlaneGeometry(4.7, 1.38), pant.m); mp.position.set(0, 1.54, 7.53); mp.rotation.x = -0.32; G.add(mp);
  const plano = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0), mat = new THREE.MeshStandardMaterial({ map: M.cantoT.map, color: C.lima, roughness: 0.55, side: THREE.DoubleSide, clippingPlanes: [plano] }), tapa = new THREE.MeshStandardMaterial({ color: '#b9ef72', roughness: 0.6 });
  const piezas = PEDIDOS.map(([, f, h]) => { const s = f(), g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 28 }); g.rotateX(-Math.PI / 2); const u = g.attributes.uv, P = g.attributes.position; for (let i = 0; i < u.count; i++) u.setXY(i, 0.5, P.getY(i) * 1.6); const m = new THREE.Mesh(g, mat), t = new THREE.Mesh(new THREE.ShapeGeometry(s, 28), tapa); t.rotation.x = -Math.PI / 2; const q = new THREE.Group(); q.add(m, t); q.position.y = 1.62; q.visible = false; q.userData = { t, h }; cama.add(q); return q; });
  let n = 0, a = 1, vivo = false; const base = new THREE.Vector3(); const pon = () => { piezas.forEach((x, i) => { x.visible = i === n; }); }; pon(); pant.pinta(PEDIDOS[0][0], 'Lista para imprimir');
  let ult = -1;
  return {
    g: G, choques: o.choques.concat(new Obra().choca(0, 0, 8, 8, 1.7).choques), punto: [3.3, 9.4, 3.4], vista: [0.1, 0.1, 13], letrero: [-8.4, 7.4, 0.35], luces: [[0, 6, 6, 0xa6e35a, 30]],
    accion: () => vivo ? null : `Pedir «${PEDIDOS[(n + 1) % 4][0]}»`,
    usar() { n = (n + 1) % 4; a = 0; vivo = true; pon(); k.sfx('imprime'); },
    tick(dt, t) {
      if (vivo) { a = Math.min(1, a + dt / 5.2); if (a === 1) { vivo = false; k.sfx('listo'); pant.pinta(PEDIDOS[n][0], 'Pieza lista'); k.sombra(); } else { const cp = Math.floor(a * 40); if (cp !== ult) { ult = cp; pant.pinta(PEDIDOS[n][0], `Capa ${cp + 1} de 40`); if (cp % 5 === 0) k.sfx('tic'); } } }
      const h = piezas[n].userData.h * a, y = 1.62 + h; piezas[n].userData.t.position.y = h; G.getWorldPosition(base); plano.constant = base.y + y + 0.01; const s = vivo ? 1 : 0; cama.position.z += ((s * Math.sin(t * 2.3) * 2.2) - cama.position.z) * Math.min(1, dt * 7); cab.position.x += ((vivo ? Math.sin(t * 5.1) * 2.4 : 3.6) - cab.position.x) * Math.min(1, dt * 7); puente.position.y += (y + 0.55 + (vivo ? 0 : 2.4) - puente.position.y) * Math.min(1, dt * 4); if (vivo) bob.rotation.y += dt * 1.1; bob.rotation.order = 'YXZ'; eje.rotation.z = vivo ? eje.rotation.z - dt * 1.2 : eje.rotation.z; bob.rotation.y = 0;
    }
  };
}
