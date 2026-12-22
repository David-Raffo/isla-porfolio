import proyectos from '../datos/proyectos.js';

export const PASO = 0.55, ORILLA = 0.4, LADO = 104, NIVELES = 15;
export const CASA = { id: 'casa', sitio: [-1, -4], giro: 0.05, radio: 9 };
export const PLAZA = [0, 19], LLEGADA = [0, 89];
export const SITIOS = [...proyectos, CASA];
const suave = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const loma = (x, z, cx, cz, r0, r1, n) => n * (1 - suave(0, 1, (Math.hypot(x - cx, z - cz) - r0) / (r1 - r0)));

const cala = (a, c, ancho, hondo) => { const d = Math.atan2(Math.sin(a - c), Math.cos(a - c)) / ancho; return hondo * Math.exp(-d * d); };
export const radio = a => 85 + 4 * Math.sin(2 * a + 1.1) + 3 * Math.sin(3 * a + 2.4) + 2 * Math.sin(5 * a + 0.6) + 1.3 * Math.sin(9 * a) - cala(a, 2.72, 0.13, 30) - cala(a, 0.97, 0.2, 13) - cala(a, -0.44, 0.12, 22) - cala(a, -2.13, 0.14, 20) - cala(a, 1.95, 0.1, 9);
export const costa = (x, z) => radio(Math.atan2(z, x)) - Math.hypot(x, z);

export const meseta = (x, z) => 4.5 + Math.round(4 * suave(30, -52, z + 5 * Math.sin(x * 0.06)));
export function campo(x, z) {
  const d = costa(x, z);
  if (d < 0) return d * 0.4 + 0.99;
  const ruido = 0.3 * Math.sin(x * 0.11 + 1.3) * Math.cos(z * 0.13) + 0.16 * Math.sin(x * 0.23 + z * 0.19);
  let f = Math.min(4.5 + 4 * suave(30, -52, z + 5 * Math.sin(x * 0.06)), 1 + d / 2.5) + ruido * suave(2, 14, d);
  f += (loma(x, z, 6, -64, 8.5, 25, 6) + loma(x, z, 74, -10, 1, 13, 3) + loma(x, z, -56, 34, 1, 9, 2) + loma(x, z, -34, -8, 0.5, 9, 2) + loma(x, z, 56, -52, 2, 15, 4) + loma(x, z, 22, 14, 0.5, 7, 1.6) + loma(x, z, -66, -48, 1, 12, 4)) * suave(1, 9, d);
  for (const s of SITIOS) {
    if (s.id === 'albor' || s.id === 'webs') continue;
    const k = 1 - suave(s.radio * 0.92, s.radio + 5, Math.hypot(x - s.sitio[0], z - s.sitio[1]));
    if (k > 0) { const b = meseta(...s.sitio), h = Math.min(f, b); f += (h - f) * k + (b - h) * k * suave(5, 13, d); }
  }
  const k = 1 - suave(9.5, 16, Math.hypot(x - PLAZA[0], z - PLAZA[1])); f += (4.5 - f) * k;
  return Math.min(NIVELES - 0.01, f);
}
export const cota = n => n < 1 ? -0.6 : ORILLA + (n - 1) * PASO;
export const altura = (x, z) => cota(Math.floor(campo(x, z)));

export const CRUCES = { muelle: [0.6, 50], sur: [0.8, 36], oeste: [-37, 8.5], cabina: [-48.5, 8.5], tablero: [-30.5, -14.5], marco: [-14.2, -39.6], faro: [5, -41], bobinas: [21.5, -30.5], casa: [12.5, -2.5], cine: [34.5, 1.5], puerto: [32.4, 49.6] };
const X = CRUCES;
export const CAMINOS = [
  [[0, 95], [0, 78], [0.2, 63], X.muelle, X.sur, [0, 26]],
  [X.sur, [-9, 35.6], [-17, 37], [-22.5, 38.6]],
  [X.sur, [11, 37.5], [18, 40.5], [24, 43.4]],
  [X.muelle, [11, 53], [22, 53.4], X.puerto],
  [[-7, 19], [-16, 15.5], [-26, 10.5], X.oeste, X.cabina],
  [X.oeste, [-35, -3], X.tablero],
  [X.cabina, [-50.5, 0], [-55, -5.5], [-60, -9.6]],
  [X.tablero, [-25.5, -24], [-20.5, -33], X.marco],
  [[7, 19], [17, 12.5], [25, 5.5], X.cine],
  [X.cine, [38, 10], [43.5, 17.5], [53, 22]],
  [[5, 13], [10, 6], X.casa, [17.2, -5.6]],
  [X.casa, [9.5, -11], [11.5, -21], X.bobinas],
  [X.marco, [-5, -39], X.faro, [13.5, -37], X.bobinas],
  [X.faro, [6.2, -48.5], [6, -57]],
  [[-0.6, 13], [-0.7, 7], [-0.8, 1.6]]
];

let malla;
export function isolinea(n, m = 208) {
  const c = LADO * 2 / m, v = new Float32Array((m + 1) ** 2);
  if (!malla) { malla = new Float32Array(v.length); for (let j = 0; j <= m; j++) for (let i = 0; i <= m; i++) malla[j * (m + 1) + i] = campo(-LADO + i * c, -LADO + j * c); }
  for (let i = 0; i < v.length; i++) v[i] = malla[i] - n;
  const seg = new Map(), pt = new Map();
  const cruce = (i, j, h) => {
    const k = (j * (m + 1) + i) * 2 + h; if (!pt.has(k)) { const a = v[j * (m + 1) + i], b = h ? v[(j + 1) * (m + 1) + i] : v[j * (m + 1) + i + 1], t = a / (a - b); pt.set(k, h ? [-LADO + i * c, -LADO + (j + t) * c] : [-LADO + (i + t) * c, -LADO + j * c]); } return k;
  };
  for (let j = 0; j < m; j++) for (let i = 0; i < m; i++) {
    const a = v[j * (m + 1) + i] >= 0, b = v[j * (m + 1) + i + 1] >= 0, d = v[(j + 1) * (m + 1) + i] >= 0, e = v[(j + 1) * (m + 1) + i + 1] >= 0, q = a | b << 1 | e << 2 | d << 3;
    if (!q || q === 15) continue;
    const N = () => cruce(i, j, 0), S = () => cruce(i, j + 1, 0), O = () => cruce(i, j, 1), E = () => cruce(i + 1, j, 1), p = (x, y) => seg.set(x, y);
    switch (q) {
      case 1: p(N(), O()); break; case 2: p(E(), N()); break; case 3: p(E(), O()); break; case 4: p(S(), E()); break;
      case 5: p(N(), O()); p(S(), E()); break; case 6: p(S(), N()); break; case 7: p(S(), O()); break; case 8: p(O(), S()); break;
      case 9: p(N(), S()); break; case 10: p(E(), N()); p(O(), S()); break; case 11: p(E(), S()); break; case 12: p(O(), E()); break;
      case 13: p(N(), E()); break; case 14: p(O(), N()); break;
    }
  }
  const vueltas = [];
  while (seg.size) {
    const ini = seg.keys().next().value; let k = ini; const L = [];
    do { L.push(pt.get(k)); const s = seg.get(k); seg.delete(k); k = s; } while (k !== undefined && k !== ini);
    if (L.length < 10) continue;
    let P = L.filter((_, i) => i % 2 === 0);
    for (let r = 0; r < 1; r++) { const Q = []; P.forEach((p, i) => { const o = P[(i + 1) % P.length]; Q.push([p[0] * 0.75 + o[0] * 0.25, p[1] * 0.75 + o[1] * 0.25], [p[0] * 0.25 + o[0] * 0.75, p[1] * 0.25 + o[1] * 0.75]); }); P = Q; }
    let A = 0; P.forEach((p, i) => { const o = P[(i + 1) % P.length]; A += p[0] * o[1] - o[0] * p[1]; });
    vueltas.push({ p: P, area: A / 2 });
  }
  return vueltas.sort((a, b) => Math.abs(b.area) - Math.abs(a.area));
}
