import * as THREE from 'three';
import { C, M, Obra, rng, charco, texHalo, tope, mezcla, forma } from './util.js';
import escondites from '../datos/escondites.js';
import { isolinea, NIVELES, PASO, cota, CAMINOS, SITIOS, PLAZA, LLEGADA, LADO, costa, campo, altura } from './relieve.js';

export const U = { t: { value: 0 }, alba: { value: 0 }, cuadros: { value: 0 }, sol: { value: new THREE.Vector3() }, cielo: { value: new THREE.Color() }, medio: { value: new THREE.Color() }, horizonte: { value: new THREE.Color() }, brillo: { value: new THREE.Color() } };
const TONOS = ['#edcf9f', '#dfb87f', '#7fb583', '#67a77c', '#77b07a', '#8dbb7b', '#97b777', '#abc07b', '#bdc77f', '#cccc85', '#d6cf8c', '#ded494', '#e6da9f', '#ece2ae'];
const RUIDO = 'float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}';

function pinturaSuelo() {
  const T = 1536, c = document.createElement('canvas'); c.width = c.height = T; const g = c.getContext('2d'), e = T / (LADO * 2), r = rng(4);
  g.fillStyle = '#fff'; g.fillRect(0, 0, T, T);
  const traza = L => { g.beginPath(); for (const v of L) { v.p.forEach(([x, z], i) => g[i ? 'lineTo' : 'moveTo']((x + LADO) * e, (z + LADO) * e)); g.closePath(); } };
  for (let n = 1; n < NIVELES; n++) {
    const L = isolinea(n); if (!L.length) break; traza(L);
    if (n > 1) { g.save(); g.shadowColor = 'rgba(8,20,40,.78)'; g.shadowBlur = 15; g.fillStyle = '#fff'; g.fill('evenodd'); g.restore(); }
    g.fillStyle = '#fff'; g.fill('evenodd');
  }
  g.globalCompositeOperation = 'multiply';
  for (const s of SITIOS) if (s.id !== 'webs') { const x = (s.sitio[0] + LADO) * e, z = (s.sitio[1] + LADO) * e, R = (s.radio + 1) * e, q = g.createRadialGradient(x, z, R * 0.4, x, z, R); q.addColorStop(0, 'rgba(120,120,130,.4)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(x - R, z - R, R * 2, R * 2); }
  for (let i = 0; i < 900; i++) { const x = r() * T, y = r() * T, R = 8 + r() * 46, q = g.createRadialGradient(x, y, 0, x, y, R), k = r() > 0.5; q.addColorStop(0, k ? 'rgba(150,180,150,.2)' : 'rgba(255,225,170,.24)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(x - R, y - R, R * 2, R * 2); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

export function terreno() {
  const suelo = { value: pinturaSuelo() }, mat = new THREE.MeshStandardMaterial({ map: M.grano, bumpMap: M.grano, bumpScale: 0.5, roughness: 0.9, vertexColors: true, envMapIntensity: 0.45 });
  mat.onBeforeCompile = s => {
    s.uniforms.uSuelo = suelo;
    s.vertexShader = s.vertexShader.replace('void main() {', 'varying vec2 vSuelo;void main() {').replace('#include <begin_vertex>', '#include <begin_vertex>\nvSuelo=vec2(position.x,-position.z)/' + (LADO * 2).toFixed(1) + '+.5;');
    s.fragmentShader = s.fragmentShader.replace('void main() {', 'uniform sampler2D uSuelo;varying vec2 vSuelo;void main() {').replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb*=texture2D(uSuelo,vSuelo).rgb;');
  };
  const capas = [], col = new THREE.Color();
  for (let n = 1; n < NIVELES; n++) {
    const L = isolinea(n); if (!L.length) break;
    const fuera = L.filter(v => v.area * L[0].area > 0), dentro = L.filter(v => v.area * L[0].area < 0), o = new Obra(), G = new THREE.Group();
    for (const f of fuera) {
      const sh = forma(f.p.map(([x, z]) => [x, -z]));
      for (const h of dentro) if (n > 0 && dentroDe(h.p[0], f.p)) sh.holes.push(new THREE.Path(h.p.map(([x, z]) => new THREE.Vector2(x, -z))));
      const e = n === 1 ? 1.6 : PASO + 0.02, g = new THREE.ExtrudeGeometry(sh, { depth: e - 0.08, bevelThickness: 0.04, bevelSize: 0.05, bevelOffset: -0.05, bevelSegments: 1, curveSegments: 1 }); g.translate(0, 0, 0.04); g.rotateX(-Math.PI / 2);
      const [A, B] = [0, 1].map(i => { const q = g.groups[i], s = new THREE.BufferGeometry(); for (const k of ['position', 'normal']) s.setAttribute(k, new THREE.BufferAttribute(g.attributes[k].array.slice(q.start * 3, (q.start + q.count) * 3), 3)); return s; });
      o.mete('pint', A, TONOS[n - 1]); o.mete('canto', B, n < 3 ? '#fff2dc' : '#ffffff');
    }
    const m = o.hacer(); m.children.forEach(k => { if (k.material === M.pint) k.material = mat; }); G.add(m); const base = cota(n) - (n === 1 ? 1.6 : PASO + 0.02); G.position.y = base; G.userData.y = base; capas.push(G);
  }
  return capas;
}
function dentroDe([x, y], P) { let d = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], [c, e] = P[j]; if (b > y !== e > y && x < (c - a) * (y - b) / (e - b) + a) d = !d; } return d; }

const curva = p => new THREE.CatmullRomCurve3(p.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'centripetal');
let puntosCamino;
export function cercaCamino(x, z) { puntosCamino ||= CAMINOS.flatMap(p => { const c = curva(p); return c.getSpacedPoints(Math.ceil(c.getLength() / 1.5)); }); let m = 99; for (const p of puntosCamino) { const d = (p.x - x) ** 2 + (p.z - z) ** 2; if (d < m * m) m = Math.sqrt(d); } return m; }

export function caminos() {
  const L = [], r = rng(12), farolas = [];
  CAMINOS.forEach((p, k) => {
    const c = curva(p), n = Math.floor(c.getLength() / 0.62), v = new THREE.Vector3(), t = new THREE.Vector3();
    for (let i = 0; i <= n; i++) { c.getPointAt(i / n, v); c.getTangentAt(i / n, t); if (Math.hypot(v.x - PLAZA[0], v.z - PLAZA[1]) < 8.7) continue; const muelle = v.z > 80 && Math.abs(v.x) < 3; L.push([v.x, muelle ? 1.02 : Math.max(altura(v.x, v.z), altura(v.x + t.z, v.z - t.x) - 0.3, ORO), v.z, Math.atan2(t.x, t.z) + (r() - 0.5) * 0.05, muelle ? 1.35 : 0.94 + r() * 0.12, r()]); }
    const paso = 13; for (let d = 5 + k % 2 * 4; d < c.getLength() - 2; d += paso) { c.getPointAt(d / c.getLength(), v); c.getTangentAt(d / c.getLength(), t); const s = (d / paso | 0) % 2 ? 1 : -1, x = v.x + t.z * 2 * s, z = v.z - t.x * 2 * s; if (Math.hypot(x - PLAZA[0], z - PLAZA[1]) > 10 && costa(x, z) > 2 && SITIOS.every(s => Math.hypot(x - s.sitio[0], z - s.sitio[1]) > s.radio + 2.5 && Math.hypot(x - s.sitio[0] - Math.sin(s.giro) * (s.radio + 5), z - s.sitio[1] - Math.cos(s.giro) * (s.radio + 5)) > 4.5) && !farolas.some(f => Math.hypot(f[0] - x, f[2] - z) < 7)) farolas.push([x, altura(x, z), z]); }
  });
  const g = new Obra().caja(2.5, 0.13, 0.52, '#fff', 0, 0, 0, { r: 0.04 }).hacer().children[0].geometry, m = new THREE.InstancedMesh(g, M.pint, L.length), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(), mm = new THREE.Matrix4(), p = new THREE.Vector3(), c = new THREE.Color(), T = ['#d9ab72', '#cf9c62', '#e3bb86', '#c08a55'];
  L.forEach(([x, y, z, a, w, k], i) => { m.setMatrixAt(i, mm.compose(p.set(x, y - 0.02, z), q.setFromEuler(e.set((k - 0.5) * 0.03, a, (k * 7 % 1 - 0.5) * 0.03)), s.set(w, 1, 1))); m.setColorAt(i, c.set(T[k * 4 | 0])); });
  m.receiveShadow = true; m.castShadow = false; m.frustumCulled = false;
  return { tablas: m, farolas };
}
const ORO = 0.4;

export function farolas(L) {
  const G = new THREE.Group(), o = new Obra();
  for (const [x, y, z] of L) { o.en(x, y, z).disco(0.3, 0.12, C.petrol, 0, 0, 0, { n: 12 }).cil(0.045, 0.06, 2.5, C.oro, 0, 0.1, 0, { t: 'laton', n: 8 }).disco(0.3, 0.07, C.coral, 0, 2.96, 0, { n: 14, bajo: true }).disco(0.18, 0.06, C.coral, 0, 3.05, 0, { n: 12 }).bola(0.17, '#ffd596', 0, 2.76, 0, { t: 'luz', n: 10, m: 8 }); }
  const mat = new THREE.MeshBasicMaterial({ vertexColors: true }); mat.color.setScalar(1.7); G.add(o.hacer(mat));
  const p = new THREE.BufferGeometry(); p.setAttribute('position', new THREE.Float32BufferAttribute(L.flatMap(([x, y, z]) => [x, y + 2.76, z]), 3));
  const h = new THREE.Points(p, new THREE.PointsMaterial({ map: texHalo(), color: 0xffa850, size: 3.4, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.6, fog: false })); h.frustumCulled = false; G.add(h);
  for (const [x, y, z] of L) { const q = charco(0xff9a45, 4.2, 0.2); q.position.set(x, y + 0.05, z); G.add(q); }
  return G;
}

export function plaza() {
  const o = new Obra(), y = altura(...PLAZA) - 0.02, G = new THREE.Group(); o.disco(8.6, 0.16, C.madera, 0, 0, 0, { n: 64 }).disco(8.1, 0.08, C.petrol, 0, 0.16, 0, { n: 64 }); G.add(o.hacer());
  const T = 1024, c = document.createElement('canvas'); c.width = c.height = T; const g = c.getContext('2d'); g.translate(T / 2, T / 2); const P = [C.azulejo, C.crema, C.coral, C.ambar, C.petrol];
  g.fillStyle = C.crema; g.fillRect(-T / 2, -T / 2, T, T);
  const petalos = (n, r0, r1, w, col, g0 = 0) => { g.fillStyle = col; for (let i = 0; i < n; i++) { g.save(); g.rotate((i + g0) / n * Math.PI * 2); g.beginPath(); g.moveTo(0, -r0); g.quadraticCurveTo(w, -(r0 + r1) / 2, 0, -r1); g.quadraticCurveTo(-w, -(r0 + r1) / 2, 0, -r0); g.fill(); g.restore(); } };
  g.fillStyle = P[4]; g.beginPath(); g.arc(0, 0, 505, 0, 7); g.arc(0, 0, 452, 0, 7, true); g.fill('evenodd');
  g.fillStyle = P[3]; for (let i = 0; i < 48; i++) { g.save(); g.rotate(i / 48 * Math.PI * 2); g.translate(0, -478); g.rotate(Math.PI / 4); g.fillRect(-13, -13, 26, 26); g.restore(); }
  petalos(24, 300, 440, 44, P[0]); petalos(24, 330, 425, 20, P[1]); petalos(24, 372, 446, 16, P[2], 0.5); g.strokeStyle = P[0]; g.lineWidth = 9; for (const r of [292, 450]) { g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); }
  petalos(16, 40, 282, 58, P[4]); petalos(16, 90, 258, 30, P[3]); petalos(8, 0, 180, 60, P[2]); petalos(8, 30, 150, 26, P[1]); petalos(16, 200, 284, 22, P[0], 0.5);
  g.strokeStyle = 'rgba(20,40,60,.28)'; g.lineWidth = 2.5; for (let i = -512; i <= 512; i += 64) { g.beginPath(); g.moveTo(i, -512); g.lineTo(i, 512); g.moveTo(-512, i); g.lineTo(512, i); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const m = new THREE.Mesh(new THREE.CircleGeometry(7.9, 64), new THREE.MeshStandardMaterial({ map: t, roughness: 0.28, envMapIntensity: 1 })); m.rotation.x = -Math.PI / 2; m.position.y = 0.255; m.receiveShadow = true; G.add(m); G.position.set(PLAZA[0], y, PLAZA[1]);
  return { g: G, suelo: { x: PLAZA[0], z: PLAZA[1], r: 8.6, y: y + 0.25 } };
}

const cerca = m => { const c = m.clone(); c.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\n{float q=length(vViewPosition);if(q<9.){vec2 g=mod(gl_FragCoord.xy,4.);float u=fract(dot(g,vec2(.0625*5.,.25*3.))+g.x*.13);if(u>smoothstep(4.5,9.,q))discard;}}'); }; return c; };
export function arboles(densidad = 1) {
  const ESC = Object.values(escondites).filter(e => e.sitio).map(e => e.sitio), mp = cerca(M.pint), mc = cerca(M.cantoT);
  const r = rng(21), D = [], T = [], ch = [], puestos = [];
  const libre = (x, z, m) => costa(x, z) > 5 && cercaCamino(x, z) > 2.6 + m && Math.hypot(x - PLAZA[0], z - PLAZA[1]) > 11 + m && SITIOS.every(s => Math.hypot(x - s.sitio[0], z - s.sitio[1]) > s.radio + m && [3, 9].every(q => Math.hypot(x - s.sitio[0] - Math.sin(s.giro) * (s.radio + q), z - s.sitio[1] - Math.cos(s.giro) * (s.radio + q)) > 8.5 + m)) && !(Math.abs(x) < 7 && z > 30) && ESC.every(p => Math.hypot(x - p[0], z - p[1]) > 4.2 + m) && puestos.every(p => Math.hypot(p[0] - x, p[1] - z) > 2.6 + m);
  const V = [['#3f9a78', '#4fb086', '#66c295'], ['#57b088', '#74c79a', '#97d9ab'], ['#e08a42', '#f0a54f', '#f8c268'], ['#35887a', '#46a08a', '#5fb79a']];
  const pon = (x, z, tipo, e) => {
    const y = altura(x, z), v = V[r() < 0.14 ? 2 : tipo === 1 ? 1 : r() < 0.5 ? 0 : 3]; puestos.push([x, z]);
    if (tipo === 0) { const n = 11; T.push([x, y, z, 0.09 * e, 6.2 * e]); for (let i = 0; i < n; i++) { const k = i / n; D.push([x, y + (0.7 + i * 0.5) * e, z, (1.05 * Math.sin(Math.PI * (0.16 + k * 0.84)) ** 0.8 + 0.06) * e, 0.3 * e, v[i % 3], r() * 6]); } ch.push([x, z, 0.55 * e]); }
    else if (tipo === 1) { const n = 5, h = 3.4 * e; T.push([x, y, z, 0.17 * e, h + 1.4 * e]); for (let i = 0; i < n; i++) { const k = (i + 0.5) / n; D.push([x + (r() - 0.5) * 0.2, y + h + i * 0.42 * e, z + (r() - 0.5) * 0.2, 2.5 * e * Math.sqrt(1 - (k * 0.95) ** 2) + 0.1, 0.3 * e, v[(i + 1) % 3], r() * 6]); } ch.push([x, z, 0.35]); }
    else { for (let i = 0; i < 3; i++) D.push([x, y + i * 0.3 * e, z, (0.95 - i * 0.24) * e, 0.26 * e, v[i], r() * 6]); if (e > 0.8) ch.push([x, z, 0.6 * e]); }
  };
  for (let i = 0; i < 2600 && puestos.length < 190 * densidad; i++) { const a = r() * 6.283, q = Math.sqrt(r()) * 84, x = Math.cos(a) * q, z = Math.sin(a) * q, k = r(), alto = campo(x, z) > 6; const tipo = k < (alto ? 0.75 : 0.3) ? 0 : k < 0.62 ? 1 : 2, e = 0.72 + r() * 0.6; if (libre(x, z, tipo === 1 ? 2.2 : tipo === 0 ? 0.9 : 0.4)) pon(x, z, tipo, e); }
  const mm = new THREE.Matrix4(), p = new THREE.Vector3(), q = new THREE.Quaternion(), s = new THREE.Vector3(), c = new THREE.Color(), e = new THREE.Euler(), G = new THREE.Group();
  const gd = new Obra().disco(1, 1, '#fff', 0, 0, 0, { n: 14, bajo: true }).hacer(); const inst = (geo, mat, L, f) => { const m = new THREE.InstancedMesh(geo, mat, L.length); L.forEach((d, i) => f(m, d, i)); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; G.add(m); };
  for (const h of gd.children) { const tapa = h.material === M.pint; inst(h.geometry, tapa ? mp : mc, D, (m, d, i) => { m.setMatrixAt(i, mm.compose(p.set(d[0], d[1], d[2]), q.setFromEuler(e.set(0, d[6], 0)), s.set(d[3], d[4], d[3]))); if (tapa) m.setColorAt(i, c.set(d[5])); else m.setColorAt(i, c.set(d[5]).lerp(new THREE.Color('#fff'), 0.06)); }); }
  inst(new Obra().cil(0.8, 1, 1, C.nogal, 0, 0, 0, { n: 7 }).hacer().children[0].geometry, mp, T, (m, d, i) => { m.setMatrixAt(i, mm.compose(p.set(d[0], d[1], d[2]), q.identity(), s.set(d[3], d[4], d[3]))); m.setColorAt(i, c.set('#fff')); });
  return { g: G, choques: ch.map(([x, z, R]) => ({ x, z, r: R, h: 4, blando: true })) };
}

export function mar() {
  const n = 256, E = 150, d = new Uint8Array(n * n * 4); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = (i / (n - 1) * 2 - 1) * E, z = (j / (n - 1) * 2 - 1) * E, k = (j * n + i) * 4; d[k] = tope((-costa(x, z) + 6) / 66 * 255, 0, 255); d[k + 3] = 255; }
  const t = new THREE.DataTexture(d, n, n); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true;
  const m = new THREE.Mesh(new THREE.CircleGeometry(900, 64), new THREE.ShaderMaterial({
    uniforms: { ...U, tex: { value: t } },
    vertexShader: 'varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
    fragmentShader: RUIDO + `uniform sampler2D tex;uniform float t,alba;uniform vec3 sol,medio,horizonte,brillo,cielo;varying vec3 w;
void main(){vec2 p=w.xz;vec3 v=cameraPosition-w;float D=length(v);v/=D;float d=texture2D(tex,p/${(E * 2).toFixed(1)}+.5).r*66.-6.;float R=length(p);d=max(d,(R-88.)*.9*step(118.,R));
float o=ns(p*.045+t*.03)*2.4+ns(p*.12-t*.05)*.9;float b=d/(1.9+d*.045)+o-1.3-sin(t*.55+p.x*.02)*.32;float i=floor(b),f=fract(b);float a=fwidth(b);
vec3 q=mix(vec3(.30,.66,.62),vec3(.045,.19,.29),smoothstep(0.,7.,i));q=mix(q,vec3(.022,.085,.16),smoothstep(6.,20.,i));
q*=.93+.12*h2(vec2(i,3.7));float k=clamp(1.-a*1.4,0.,1.);q*=mix(1.,mix(.6,1.,smoothstep(0.,.3,f)),k);q+=vec3(.75,.66,.5)*.16*smoothstep(1.-a*1.6-.05,1.,f)*k*smoothstep(16.,0.,i);
q*=mix(vec3(.62,.72,.95),vec3(1.05,1.,.92),alba);
float e=smoothstep(1.5,.0,d+sin(t*.8+p.x*.25+p.y*.2)*.45);q=mix(q,mix(vec3(.72,.78,.84),vec3(1.,.96,.88),alba),e*.8);
vec2 nn=vec2(ns(p*.5+t*.35)-.5,ns(p*.5+9.-t*.3)-.5)*.16*smoothstep(260.,30.,D);vec3 N=normalize(vec3(nn.x,1.,nn.y));float F=pow(1.-max(dot(v,N),0.),4.);
vec3 rr=reflect(-v,N);vec3 ref=mix(horizonte,medio,smoothstep(0.,.34,rr.y));q=mix(q,ref,F*.72);
float g=max(dot(rr,normalize(vec3(sol.x,max(sol.y,.05),sol.z))),0.);q+=brillo*(pow(g,240.)*2.2+pow(g,26.)*.22);
q=mix(q,horizonte,smoothstep(170.,760.,D));gl_FragColor=vec4(q,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`
  })); m.rotation.x = -Math.PI / 2; return m;
}

export function cielo() {
  const m = new THREE.Mesh(new THREE.SphereGeometry(1000, 40, 24), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, uniforms: U,
    vertexShader: 'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
    fragmentShader: RUIDO + `uniform vec3 cielo,medio,horizonte,brillo,sol;uniform float t,alba,cuadros;varying vec3 d;
void main(){vec3 n=normalize(d);float y=n.y;vec3 c=mix(horizonte,medio,smoothstep(-.02,.13,y));c=mix(c,cielo,smoothstep(.1,.55,y));
float s=max(dot(n,normalize(sol)),0.);c+=brillo*(pow(s,7.)*.3+pow(s,60.)*.35);c=mix(c,vec3(1.,.86,.62)*1.5,smoothstep(.9972,.9978,s)*smoothstep(-.01,.03,y));
vec2 q=n.xz/(y+.16);float st=h2(floor(n.xz/(y+.55)*150.));vec2 fs=fract(n.xz/(y+.55)*150.)-.5;c+=vec3(1.,.95,.85)*step(.9925,st)*smoothstep(.3,.02,length(fs))*(.6+.4*sin(t*1.7+st*900.))*smoothstep(.12,.5,y)*(1.-alba);
vec2 az=normalize(n.xz);for(int i=0;i<4;i++){float k=float(i);float b=.045+k*.052+.05*ns(az*(2.6-k*.3)+vec2(k*7.+t*.006*(k+1.),k*3.+20.))+.022*ns(az*9.+vec2(k*5.+t*.01,k+40.));float g=.085*max(0.,ns(az*1.9+vec2(k*13.+t*.005,k*9.+30.))-.46);
float z=smoothstep(b-g-.0015,b-g,y)*smoothstep(b+g+.0015,b+g,y)*smoothstep(.0,.006,g);vec3 cc=mix(horizonte*1.18+.05,medio*1.12+.04,k/3.6);cc*=mix(.82,1.12,smoothstep(b-g,b+g,y));float so=smoothstep(b-g-.02,b-g,y)*smoothstep(b+g,b-g,y)*smoothstep(.0,.006,g);c*=1.-so*.1*(1.-z);c=mix(c,cc,z*.92);}
c=mix(horizonte,c,smoothstep(-.02,.03,y));
if(cuadros>.5){vec2 g=floor(gl_FragCoord.xy/${(26).toFixed(1)});c=vec3(mod(g.x+g.y,2.)<.5?.72:.93);}
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`
  })); m.renderOrder = -10; m.frustumCulled = false; return m;
}

const P = {
  noche: { cielo: '#152453', medio: '#6a5590', horizonte: '#f59a72', brillo: '#ff9a5a', hs: '#a9bcff', hg: '#6d6a78', hi: 1.9, sol: '#ffb37c', si: 2.7, d: [-0.86, 0.36, 0.24], v: [-0.82, 0.05, -0.56] },
  dia: { cielo: '#4b93cf', medio: '#a8cfe0', horizonte: '#ffdca6', brillo: '#ffe0a0', hs: '#cfe6ff', hg: '#94825c', hi: 1.4, sol: '#ffe2b4', si: 2.5, d: [0.8, 0.5, 0.3], v: [0.74, 0.17, -0.65] }
};
const a = new THREE.Color(), b = new THREE.Color();
export function ambiente(k, hemi, dir, niebla) {
  U.alba.value = k; for (const n of ['cielo', 'medio', 'horizonte', 'brillo']) U[n].value.copy(a.set(P.noche[n])).lerp(b.set(P.dia[n]), k);
  hemi.color.copy(a.set(P.noche.hs)).lerp(b.set(P.dia.hs), k); hemi.groundColor.copy(a.set(P.noche.hg)).lerp(b.set(P.dia.hg), k); hemi.intensity = mezcla(P.noche.hi, P.dia.hi, k);
  const d = k < 0.5 ? P.noche : P.dia; dir.color.set(d.sol); dir.intensity = d.si * Math.abs(1 - k * 2) ** 0.7; dir.position.set(...d.d).multiplyScalar(120);
  U.sol.value.set(...(k < 0.5 ? P.noche.v : P.dia.v)); if (k < 0.5) U.sol.value.y -= k * 0.5; else U.sol.value.y -= (1 - k) * 0.5; U.sol.value.normalize(); niebla.color.copy(U.horizonte.value).lerp(U.medio.value, 0.35);
}
export { LLEGADA };
