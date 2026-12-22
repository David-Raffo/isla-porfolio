import * as THREE from 'three';
import { C, Obra, redondo, halo, mezcla } from '../util.js';

export default function (k) {
  const o = new Obra(), G = new THREE.Group(), n = 40, H = 19;
  o.disco(6.6, 0.4, C.petrol, 0, 0, 0, { n: 48 }).disco(5.9, 0.35, C.crema, 0, 0.4, 0, { n: 48 }).pila(t => 3.5 - 1.5 * t ** 0.8, n, H, i => Math.floor(i / 5) % 2 ? C.blanco : (i % 2 ? '#d9553e' : C.coral), 0, 0.75, 0, { n: 40, cc: i => Math.floor(i / 5) % 2 ? '#ffffff' : '#ff9a80' }).chocaR(0, 0, 3.8, 24);
  for (let i = 0; i < 4; i++) { const a = i * 1.1 - 0.5, y = 4.6 + i * 3.6, r = 3.5 - 1.5 * ((y - 0.75) / H) ** 0.8; o.caja(0.8, 1.2, 0.3, '#ffd58a', Math.sin(a) * r, y, Math.cos(a) * r, { t: 'luz', ry: a }).caja(1.05, 0.16, 0.4, C.petrol, Math.sin(a) * r, y + 1.22, Math.cos(a) * r, { ry: a }); }
  o.caja(1.9, 2.7, 0.6, C.petrol, 0, 0.7, 3.35).caja(1.4, 2.3, 0.3, C.nogal, 0, 0.75, 3.6).bola(0.09, C.oro, 0.45, 1.8, 3.8, { t: 'laton', n: 8 });
  const y = H + 0.75; o.disco(3.2, 0.3, C.petrol, 0, y, 0, { bajo: true, n: 40 }).disco(2.9, 0.2, C.crema, 0, y + 0.3, 0, { n: 40 }); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; o.cil(0.045, 0.045, 1.1, C.oro, Math.sin(a) * 2.95, y + 0.3, Math.cos(a) * 2.95, { t: 'laton', n: 6 }); } for (const h of [0.85, 1.4]) o.aro(2.95, 0.05, C.oro, 0, y + h, 0, { rx: Math.PI / 2, n: 44 });
  o.cil(1.75, 1.75, 2.7, '#ffe9bd', 0, y + 0.5, 0, { t: 'vidrio', n: 12 }); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; o.caja(0.14, 2.7, 0.14, C.petrol, Math.sin(a) * 1.75, y + 0.5, Math.cos(a) * 1.75, { ry: a }); } o.pila(t => 2.25 * Math.sqrt(1 - t * t) + 0.12, 8, 1.8, i => i % 2 ? '#d9553e' : C.coral, 0, y + 3.2, 0, { n: 32, cc: '#ff9a80' }).cil(0.06, 0.1, 1.5, C.oro, 0, y + 5, 0, { t: 'laton', n: 8 }).bola(0.24, C.oro, 0, y + 5.6, 0, { t: 'laton', n: 12 });
  o.en(5.9, 0, 1.4, -0.35).lamina(redondo(4.6, 4.2, 0.2), 0.3, C.petrol, 0, 0, 0); for (let i = 0; i < 4; i++) o.caja(3.8, 0.62, 3.4, i % 2 ? '#eedcb8' : C.crema, 0, 0.3 + i * 0.64, 0); for (let i = 0; i < 6; i++) o.caja(4.4, 0.24, 4 - i * 0.62, i % 2 ? '#d9553e' : C.coral, 0, 2.86 + i * 0.26, 0, { r: 0.03 }); o.caja(0.95, 1.05, 0.2, '#ffd58a', 0.8, 1.05, 1.66, { t: 'luz' }).caja(0.9, 1.7, 0.2, C.nogal, -0.9, 0.3, 1.66).choca(0, 0, 4, 3.6, 5).en();
  G.add(o.hacer(k.luz));
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.62, 20, 14), new THREE.MeshBasicMaterial({ color: '#6b4a34' })); lamp.position.y = y + 1.8; G.add(lamp); const h = halo(0xffc47a, 15, 0); h.position.y = y + 1.8; G.add(h);
  const hm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { f: { value: 0 } }, vertexShader: 'varying float a;varying vec3 n,w;void main(){a=uv.y;n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);w=normalize(-p.xyz);gl_Position=projectionMatrix*p;}', fragmentShader: 'uniform float f;varying float a;varying vec3 n,w;void main(){float b=pow(abs(dot(normalize(n),normalize(w))),1.6);gl_FragColor=vec4(vec3(1.,.82,.5)*f*a*a*a*b*.75,1.);}' }), cg = new THREE.CylinderGeometry(0.5, 8.5, 86, 28, 1, true); cg.translate(0, -43, 0); cg.rotateX(-Math.PI / 2 + 0.05);
  const haces = new THREE.Group(); haces.position.y = y + 1.8; for (const s of [0, Math.PI]) { const m = new THREE.Mesh(cg, hm); m.rotation.y = s; m.renderOrder = 6; m.frustumCulled = false; haces.add(m); } G.add(haces); haces.visible = false;
  let on = false, f = 0; const cA = new THREE.Color('#6b4a34'), cB = new THREE.Color('#fff0c4').multiplyScalar(3);
  return {
    g: G, choques: o.choques, punto: [0, 7.4, 3.6], vista: [0.12, -0.04, 13], letrero: [-5.6, 6.2, 0.35], luces: [[0, 8, 7, 0xffb070, 40]],
    accion: () => on ? 'Apagar el faro' : 'Encender el faro',
    usar() { on = !on; k.sfx(on ? 'faro' : 'palanca'); k.faro?.(on); }, prende(v) { on = v; },
    tick(dt) { f += ((on ? 1 : 0) - f) * Math.min(1, dt * 1.6); haces.visible = f > 0.01; hm.uniforms.f.value = f * (1 - (k.alba?.() || 0) * 0.75); haces.rotation.y += dt * 0.42; lamp.material.color.copy(cA).lerp(cB, f); h.material.opacity = f * 0.75; }
  };
}
