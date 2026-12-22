import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const C = {
  petrol: '#1d4a52', tinta: '#12303a', crema: '#f4e4c4', coral: '#ea6048', ambar: '#f7ae3c', teja: '#c9512f', salvia: '#8db795', hoja: '#3e8468', bosque: '#28594d',
  azul: '#2f73a8', azulejo: '#2657a6', rosa: '#ec8f9c', madera: '#cf9f66', nogal: '#8c5b39', blanco: '#fbf4e6', gris: '#8a9699', carbon: '#273036', vino: '#7c2b3a', lima: '#a6e35a', turquesa: '#3fb0a8', oro: '#e0a94a'
};
export const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const mezcla = (a, b, t) => a + (b - a) * t;
export const tope = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const suave = t => { t = tope(t); return t * t * (3 - 2 * t); };
export const rebote = t => { t = tope(t); const c = 1.9; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; };

function lienzoBase(w, h, f) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; }
function textura(w, h, f, rep = true) { const t = new THREE.CanvasTexture(lienzoBase(w, h, f)); t.colorSpace = THREE.SRGBColorSpace; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t; }

export const M = {};
export function materiales() {
  const r = rng(7);
  const grano = textura(256, 256, (g, w, h) => {
    g.fillStyle = '#f1f1f1'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 520; i++) { const y = r() * h, x = r() * w, l = 40 + r() * 160, v = r() > 0.5 ? 255 : 178; g.strokeStyle = `rgba(${v},${v},${v},${0.05 + r() * 0.13})`; g.lineWidth = 0.6 + r() * 2.4; for (const d of [-w, 0]) { g.beginPath(); g.moveTo(x + d, y); g.bezierCurveTo(x + d + l * 0.3, y + r() * 3 - 1.5, x + d + l * 0.6, y + r() * 3 - 1.5, x + d + l, y); g.stroke(); } }
  });
  const canto = textura(64, 128, (g, w, h) => {
    const T = ['#e8c795', '#a87646', '#dcb67e', '#b98650', '#ecd0a2', '#9c6b3e', '#d9b27a', '#c08f58'];
    T.forEach((c, i) => { g.fillStyle = c; g.fillRect(0, i * h / 8, w, h / 8 + 1); });
    for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(80,45,20,${r() * 0.16})`; g.fillRect(r() * w, r() * h, 3 + r() * 14, 1); }
  });
  M.grano = grano; M.texCanto = canto;
  M.pint = new THREE.MeshStandardMaterial({ map: grano, bumpMap: grano, bumpScale: 0.6, vertexColors: true, roughness: 0.72, metalness: 0, envMapIntensity: 0.55 });
  M.canto = new THREE.MeshStandardMaterial({ map: canto, vertexColors: true, roughness: 0.85, metalness: 0, envMapIntensity: 0.4 });
  const claro = textura(32, 64, (g, w, h) => ['#ffffff', '#b9bdb4', '#eff1ea', '#c9cdc2'].forEach((c, i) => { g.fillStyle = c; g.fillRect(0, i * h / 4, w, h / 4 + 1); }));
  M.cantoT = new THREE.MeshStandardMaterial({ map: claro, roughness: 0.85, metalness: 0, envMapIntensity: 0.4 });
  M.laton = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.3, metalness: 0.9, envMapIntensity: 1.5 });
  M.vidrio = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.3, envMapIntensity: 1.6, depthWrite: false });
}
export const luzMat = () => new THREE.MeshBasicMaterial({ vertexColors: true });

const v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), col = new THREE.Color(), mm = new THREE.Matrix4(), qq = new THREE.Quaternion(), ee = new THREE.Euler();
export const circulo = (r, n = 0) => { const s = new THREE.Shape(); if (n) { for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2 + Math.PI / n; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } } else s.absarc(0, 0, r, 0, Math.PI * 2, false); return s; };
export const forma = p => { const s = new THREE.Shape(); p.forEach(([x, y], i) => s[i ? 'lineTo' : 'moveTo'](x, y)); s.closePath(); return s; };
export const redondo = (w, h, r) => { const s = new THREE.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2); s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5); return s; };

export class Obra {
  constructor() { this.b = {}; this.choques = []; this.suelos = []; this.tr = [0, 0, 0, 0]; }
  en(x = 0, y = 0, z = 0, g = 0) { this.tr = [x, y, z, g]; return this; }
  mete(tipo, geo, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, esc = 1) {
    let g = geo.index ? geo.toNonIndexed() : geo;
    mm.compose(v1.set(x, y, z), qq.setFromEuler(ee.set(rx, ry, rz)), Array.isArray(esc) ? v2.set(...esc) : v2.setScalar(esc)); g.applyMatrix4(mm);
    const [tx, ty, tz, tg] = this.tr; if (tx || ty || tz || tg) { mm.makeRotationY(tg).setPosition(tx, ty, tz); g.applyMatrix4(mm); }
    const P = g.attributes.position, N = g.attributes.normal, n = P.count, uv = new Float32Array(n * 2), c = new Float32Array(n * 3); col.set(color);
    for (let i = 0; i < n; i++) {
      const X = P.getX(i), Y = P.getY(i), Z = P.getZ(i), a = Math.abs(N.getX(i)), b = Math.abs(N.getY(i)), d = Math.abs(N.getZ(i));
      if (tipo === 'canto') { if (b > 0.6) { uv[i * 2] = X * 0.4; uv[i * 2 + 1] = Z * 1.1; } else { uv[i * 2] = (X + Z) * 0.4; uv[i * 2 + 1] = Y * 1.1; } }
      else if (b >= a && b >= d) { uv[i * 2] = X * 0.22; uv[i * 2 + 1] = Z * 0.22; } else if (a > d) { uv[i * 2] = Z * 0.22; uv[i * 2 + 1] = Y * 0.22; } else { uv[i * 2] = X * 0.22; uv[i * 2 + 1] = Y * 0.22; }
      c[i * 3] = col.r; c[i * 3 + 1] = col.g; c[i * 3 + 2] = col.b;
    }
    const q = new THREE.BufferGeometry(); q.setAttribute('position', P); q.setAttribute('normal', N); q.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); q.setAttribute('color', new THREE.BufferAttribute(c, 3));
    (this.b[tipo] ||= []).push(q); return this;
  }
  caja(w, h, d, color, x, y, z, o = {}) { const r = Math.min(o.r ?? 0.07, Math.min(w, h, d) * 0.45); return this.mete(o.t || 'pint', new RoundedBoxGeometry(w, h, d, o.s ?? 1, r), color, x, y + h / 2, z, o.rx, o.ry, o.rz); }
  cil(r1, r2, h, color, x, y, z, o = {}) { return this.mete(o.t || 'pint', new THREE.CylinderGeometry(r1, r2, h, o.n || 24, 1, !!o.hueco), color, x, y + (o.c ? 0 : h / 2), z, o.rx, o.ry, o.rz); }
  bola(r, color, x, y, z, o = {}) { return this.mete(o.t || 'pint', new THREE.SphereGeometry(r, o.n || 20, o.m || 14), color, x, y, z, 0, 0, 0, o.e || 1); }
  aro(r, g, color, x, y, z, o = {}) { return this.mete(o.t || 'laton', new THREE.TorusGeometry(r, g, o.m || 8, o.n || 40, o.a || Math.PI * 2), color, x, y, z, o.rx, o.ry, o.rz); }
  tubo(pts, r, color, o = {}) { return this.mete(o.t || 'laton', new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), o.k || 24, r, o.n || 8), color); }
  lamina(sh, h, color, x, y, z, o = {}) {
    const g = new THREE.ExtrudeGeometry(sh, { depth: h - 0.06, bevelThickness: 0.03, bevelSize: 0.03, bevelOffset: -0.03, bevelSegments: 1, curveSegments: o.n || 20 }); g.translate(0, 0, 0.03);
    if (!o.pie) g.rotateX(-Math.PI / 2);
    const [A, B] = [0, 1].map(i => { const q = g.groups[i], s = new THREE.BufferGeometry(); for (const k of ['position', 'normal']) s.setAttribute(k, new THREE.BufferAttribute(g.attributes[k].array.slice(q.start * 3, (q.start + q.count) * 3), 3)); return s; });
    this.mete(o.t || 'pint', A, color, x, y, z, o.rx, o.ry, o.rz); return this.mete(o.tc || 'canto', B, o.cc || '#ffffff', x, y, z, o.rx, o.ry, o.rz);
  }
  disco(r, h, color, x, y, z, o = {}) {
    const n = o.n || 32; this.mete('canto', new THREE.CylinderGeometry(o.r2 ?? r, r, h, n, 1, true), o.cc || '#ffffff', x, y + h / 2, z, 0, o.ry || 0);
    const t = new THREE.CircleGeometry(o.r2 ?? r, n); t.rotateX(-Math.PI / 2); this.mete('pint', t, color, x, y + h, z, 0, o.ry || 0);
    if (o.bajo) { const b = new THREE.CircleGeometry(r, n); b.rotateX(Math.PI / 2); this.mete('pint', b, color, x, y, z, 0, o.ry || 0); } return this;
  }
  pila(perfil, n, h, color, x, y, z, o = {}) { const e = h / n; for (let i = 0; i < n; i++) { const r = perfil((i + 0.5) / n, i); if (r > 0.01) this.disco(r, e * (o.hueco ?? 0.86), typeof color === 'function' ? color(i, i / n) : color, x, y + i * e, z, { n: o.n || 28, bajo: true, cc: o.cc && (typeof o.cc === 'function' ? o.cc(i) : o.cc) }); } return this; }
  choca(x, z, w, d, h = 9, g = 0) { const [tx, , tz, tg] = this.tr, s = Math.sin(tg), c = Math.cos(tg); this.choques.push({ x: tx + x * c + z * s, z: tz - x * s + z * c, w: w / 2, d: d / 2, h, g: g + tg }); return this; }
  chocaR(x, z, r, h = 9) { const [tx, , tz, tg] = this.tr, s = Math.sin(tg), c = Math.cos(tg); this.choques.push({ x: tx + x * c + z * s, z: tz - x * s + z * c, r, h }); return this; }
  suelo(x, z, w, d, y) { this.suelos.push({ x, z, w: w / 2, d: d / 2, y, g: 0 }); return this; }
  hacer(luz, sombra = true) {
    const G = new THREE.Group();
    for (const t in this.b) { const g = mergeGeometries(this.b[t]); this.b[t].forEach(q => q.dispose()); const m = new THREE.Mesh(g, t === 'luz' ? luz || luzMat() : M[t]); m.castShadow = sombra && t !== 'luz' && t !== 'vidrio'; m.receiveShadow = t !== 'luz' && t !== 'vidrio'; if (t === 'vidrio') m.renderOrder = 3; G.add(m); }
    this.b = {}; return G;
  }
}

export function pantalla(w, h, pinta, brillo = 1) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter;
  const m = new THREE.MeshBasicMaterial({ map: t }); m.color.setScalar(brillo);
  const p = { g, w, h, t, m, pinta(...a) { pinta(g, w, h, ...a); t.needsUpdate = true; } }; return p;
}
export function encaja(g, txt, max, px, fam, peso = 700) { let f = px; do g.font = `${peso} ${f--}px ${fam}, sans-serif`; while (g.measureText(txt).width > max && f > 12); return f + 1; }
export const LETRA = '"Big Shoulders Stencil Display"', TEXTO = '"Atkinson Hyperlegible"';
export function cartel(txt, fondo, tinta, alto = 1.1) {
  const g0 = document.createElement('canvas').getContext('2d'), f = `800 104px ${LETRA}, sans-serif`; g0.font = f; const w = Math.ceil(g0.measureText(txt).width) + 76, h = 150;
  const t = textura(w, h, g => { g.fillStyle = fondo; g.fillRect(0, 0, w, h); g.fillStyle = tinta; g.font = f; g.textBaseline = 'middle'; g.textAlign = 'center'; g.fillText(txt, w / 2, h / 2 + 7); }, false);
  const W = alto * w / h, m = new THREE.Mesh(new THREE.PlaneGeometry(W, alto), new THREE.MeshStandardMaterial({ map: t, roughness: 0.7, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.15 })); m.userData.ancho = W; return m;
}

let tHalo;
export function halo(color, tam, fuerza = 1) {
  tHalo ||= textura(128, 128, (g, w) => { const q = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.18, 'rgba(255,255,255,.42)'); q.addColorStop(0.5, 'rgba(255,255,255,.1)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = '#000'; g.fillRect(0, 0, w, w); g.fillStyle = q; g.fillRect(0, 0, w, w); }, false);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tHalo, color, blending: THREE.AdditiveBlending, depthWrite: false, opacity: fuerza, fog: false })); s.scale.setScalar(tam); return s;
}
export function charco(color, r, fuerza = 0.5) {
  halo('#fff', 1); const m = new THREE.Mesh(new THREE.PlaneGeometry(r * 2, r * 2), new THREE.MeshBasicMaterial({ map: tHalo, color, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: fuerza, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); m.rotation.x = -Math.PI / 2; m.renderOrder = 2; return m;
}
export const texHalo = () => { halo('#fff', 1); return tHalo; };
