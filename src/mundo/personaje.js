import * as THREE from 'three';
import { C, Obra, halo, charco, forma } from './util.js';

export function crearPersonaje() {
  const G = new THREE.Group(), cuerpo = new THREE.Group(), P = new Obra(), A = '#ffc23d', B = '#f2ab22';
  const torno = (o, pts, col, y = 0) => o.mete('pint', new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), 28), col, 0, y, 0);
  torno(P, [[0.42, 0.42], [0.44, 0.46], [0.38, 0.72], [0.3, 1.0], [0.24, 1.18], [0.12, 1.24], [0, 1.25]], A); P.aro(0.425, 0.022, B, 0, 0.45, 0, { t: 'pint', rx: Math.PI / 2, n: 28, m: 6 });
  P.bola(0.25, '#f3c9a5', 0, 1.42, 0.03, { e: [1, 1, 0.95] }); torno(P, [[0.31, 1.3], [0.33, 1.42], [0.3, 1.6], [0.2, 1.76], [0.07, 1.86], [0, 1.9]], A);
  P.mete('pint', new THREE.SphereGeometry(0.262, 20, 12, 0.5, 2.14, 0.9, 1.15), '#f3c9a5', 0, 1.43, 0.085); P.bola(0.028, '#2b2320', -0.085, 1.46, 0.335, { n: 8, m: 6 }).bola(0.028, '#2b2320', 0.085, 1.46, 0.335, { n: 8, m: 6 });
  P.aro(0.21, 0.065, C.coral, 0, 1.22, 0.01, { t: 'pint', rx: Math.PI / 2, n: 22, m: 8 }).caja(0.13, 0.38, 0.05, C.coral, 0.16, 0.86, -0.27, { rx: 0.18, r: 0.02 });
  for (let i = 0; i < 3; i++) P.bola(0.022, C.nogal, 0, 1.08 - i * 0.16, 0.285 + i * 0.045, { n: 8, m: 6 }); P.caja(0.34, 0.36, 0.17, C.nogal, 0, 0.78, -0.35, { r: 0.05 }).caja(0.3, 0.12, 0.05, C.madera, 0, 1.02, -0.44, { r: 0.02 });
  cuerpo.add(P.hacer());
  const pierna = x => { const g = new THREE.Group(), o = new Obra(); o.cil(0.085, 0.085, 0.36, C.petrol, 0, -0.4, 0, { n: 10 }).caja(0.18, 0.15, 0.3, C.coral, 0, -0.5, 0.05, { r: 0.06 }); g.add(o.hacer()); g.position.set(x, 0.52, 0); G.add(g); return g; };
  const brazo = x => { const g = new THREE.Group(), o = new Obra(); o.cil(0.085, 0.1, 0.42, A, 0, -0.42, 0, { n: 10 }).bola(0.085, '#f3c9a5', 0, -0.46, 0, { n: 10, m: 8 }); g.add(o.hacer()); g.position.set(x, 1.12, 0.02); g.rotation.z = Math.sign(x) * 0.32; cuerpo.add(g); return g; };
  const pi = pierna(-0.14), pd = pierna(0.14), bi = brazo(-0.29), bd = brazo(0.29), farol = new THREE.Group(), F = new Obra();
  F.disco(0.11, 0.035, C.petrol, 0, -0.3, 0, { n: 12 }).disco(0.11, 0.035, C.petrol, 0, -0.08, 0, { n: 12, bajo: true }).cil(0.02, 0.07, 0.07, C.oro, 0, -0.05, 0, { t: 'laton', n: 10 }).cil(0.055, 0.055, 0.16, '#ffd9a0', 0, -0.255, 0, { t: 'luz', n: 10 }); for (let i = 0; i < 4; i++) F.cil(0.01, 0.01, 0.2, C.oro, Math.cos(i * 1.571 + 0.78) * 0.09, -0.27, Math.sin(i * 1.571 + 0.78) * 0.09, { t: 'laton', n: 6 }); F.aro(0.05, 0.01, C.oro, 0, 0.05, 0, { n: 14, m: 5 });
  const lm = new THREE.MeshBasicMaterial({ vertexColors: true }); lm.color.setScalar(2.2); farol.add(F.hacer(lm)); const h = halo(0xffa347, 1.3, 0.55); h.position.y = -0.18; farol.add(h); farol.position.set(0, -0.52, 0); bd.add(farol);
  const luz = new THREE.PointLight(0xffa552, 5, 12, 1.3); luz.position.set(0.95, 1.5, 1.25); cuerpo.add(luz); G.add(cuerpo);
  const sombra = new THREE.Mesh(new THREE.CircleGeometry(0.52, 24), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3, vertexShader: 'varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 v;void main(){gl_FragColor=vec4(.02,.05,.1,.5*smoothstep(.5,.12,length(v)));}' })); sombra.rotation.x = -Math.PI / 2; sombra.renderOrder = 2; const brillo = charco(0xff9a45, 3, 0.16); const pies = new THREE.Group(); pies.add(sombra, brillo); sombra.position.y = 0.04; brillo.position.y = 0.05;
  G.traverse(o => { if (o.isMesh) o.castShadow = false; });
  let f = 0, v = 0, saludo = 0;
  return {
    g: G, pies, luz, saluda() { saludo = 1.6; },
    anima(dt, vel, aire, t) {
      v += (vel - v) * Math.min(1, dt * 12); const antes = Math.floor(f / Math.PI); f += dt * (3 + v * 1.25) * (v > 0.2 ? 1 : 0); const k = Math.min(1, v / 5), s = Math.sin(f) * k * 0.95;
      pi.rotation.x = aire ? 0.5 : s; pd.rotation.x = aire ? -0.35 : -s; bi.rotation.x = aire ? -2 : -s * 0.8; bd.rotation.x = -0.5 + s * 0.22; if (saludo > 0) { saludo -= dt; bi.rotation.set(0, 0, -2.6 + Math.sin(t * 13) * 0.35); } else bi.rotation.z = -0.32;
      cuerpo.position.y = Math.abs(Math.sin(f)) * 0.075 * k + Math.sin(t * 2.1) * 0.012 * (1 - k); cuerpo.rotation.x = k * 0.11; cuerpo.rotation.z = Math.sin(f) * 0.04 * k; farol.rotation.x = 0.5 - s * 0.35 + Math.sin(t * 1.7) * 0.05; farol.rotation.z = -0.32 + Math.sin(t * 1.3) * 0.06; luz.intensity = 5 + Math.sin(t * 9) * 0.35 + Math.sin(t * 23) * 0.2;
      return v > 0.5 && !aire && Math.floor(f / Math.PI) !== antes;
    }
  };
}
