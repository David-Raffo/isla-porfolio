import * as THREE from 'three';
import { C, Obra, redondo } from '../util.js';

const marco = (w, h, g) => { const s = redondo(w, h, 0.25), p = new THREE.Path(); const a = w / 2 - g, b = h / 2 - g; p.moveTo(-a, -b); p.lineTo(-a, b); p.lineTo(a, b); p.lineTo(a, -b); p.closePath(); s.holes.push(p); return s; };
export default function (k) {
  const o = new Obra(), G = new THREE.Group(), Y = 7.3;
  o.lamina(redondo(13.4, 4.4, 0.6), 0.22, C.petrol, 0, 0, 0);
  o.lamina(marco(12, 14, 2), 0.5, '#7f63d9', 0, Y, -0.8, { pie: true }).lamina(marco(11.3, 13.3, 1.65), 0.45, C.crema, 0, Y, -0.35, { pie: true }).lamina(marco(11.3, 13.3, 1.65), 0.45, C.crema, 0, Y, -1.2, { pie: true }).lamina(marco(10.5, 12.5, 1.0), 0.4, C.oro, 0, Y, 0.1, { pie: true }).lamina(marco(10.5, 12.5, 1.0), 0.4, C.oro, 0, Y, -1.55, { pie: true });
  for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [0.45, -1.5]) o.lamina(redondo(1.9, 1.9, 0.5), 0.3, C.coral, x * 4.7, Y + y * 5.7, z, { pie: true }).bola(0.32, C.oro, x * 4.7, Y + y * 5.7, z + 0.3, { t: 'laton', n: 12, m: 8 }); for (const x of [-1, 1]) o.choca(x * 5, -0.5, 2.2, 2.4, 14); o.caja(8, 0.12, 2.2, '#5d47a8', 0, 0.2, -0.6);
  o.en(-7.4, 0, 6.2, 2.5); for (let i = 0; i < 3; i++) { const a = i * 2.0944; o.cil(0.09, 0.13, 5.2, C.nogal, Math.sin(a) * 0.95, 0, Math.cos(a) * 0.95, { rx: -Math.cos(a) * 0.34, rz: Math.sin(a) * 0.34, n: 10 }); } o.caja(1.9, 1.9, 1.1, C.nogal, 0, 4.9, -0.6); for (let i = 0; i < 6; i++) o.caja(1.7 - i * 0.1, 1.7 - i * 0.1, 0.16, i % 2 ? C.tinta : C.coral, 0, 5 + i * 0.05, 0.08 + i * 0.19, { r: 0.03 }); o.caja(1.5, 1.6, 0.22, C.nogal, 0, 5.05, 1.25).cil(0.42, 0.5, 0.6, C.oro, 0, 5.85, 1.6, { t: 'laton', rx: Math.PI / 2, c: true }).cil(0.08, 0.08, 1.4, C.oro, 0.75, 6.8, -0.4, { t: 'laton', n: 8 }).caja(1.5, 0.35, 0.6, '#fff0cc', 0.75, 8.2, -0.4, { t: 'luz' }).chocaR(0, 0, 1.1, 8).en();
  G.add(o.hacer(k.luz));
  const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { t: { value: 0 } }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 v;uniform float t;void main(){vec2 g=floor(v*vec2(16.,20.));float c=mod(g.x+g.y,2.);float o=sin(v.y*9.+t*1.6)*.5+.5;gl_FragColor=vec4(vec3(c<.5?.62:.95)*vec3(.9,.86,1.),.34+.18*o);}' }), hoja = new THREE.Mesh(new THREE.PlaneGeometry(8.3, 10.4), mat); hoja.position.set(0, Y - 0.05, -0.55); hoja.renderOrder = 5; G.add(hoja);
  let lado = 0;
  return {
    g: G, choques: o.choques, punto: [0, 3.2, 3.2], vista: [0.04, 0.08, 14], letrero: [8.6, 2.4, -0.35], luces: [[0, 6, 4, 0xc4b0ff, 30]],
    accion: () => k.fondo() ? 'Devolver el fondo' : 'Quitar el fondo', pista: () => null,
    usar() { k.fondo(!k.fondo()); }, solo: true,
    tick(dt, t, j) { mat.uniforms.t.value = t; if (!j) return; const d = Math.hypot(j[0], j[1]); if (d > 15 && k.fondo()) k.fondo(false); const s = Math.sign(j[1] + 0.55); if (lado && s !== lado && Math.abs(j[0]) < 4.2 && d < 8) k.fondo(!k.fondo()); lado = s; }
  };
}
