import * as THREE from 'three';
import { materiales, luzMat, cartel, charco, halo, suave, rebote, tope, mezcla, Obra, C, LETRA, TEXTO } from './mundo/util.js';
import * as Isla from './mundo/isla.js';
import { crearMotor, TINTES } from './mundo/motor.js';
import { alturaCamino } from './mundo/caminos.js';
import { crearPersonaje } from './mundo/personaje.js';
import { secretos } from './mundo/secretos.js';
import { altura, costa, SITIOS, LLEGADA, campo } from './mundo/relieve.js';
import { controles, modo, glifo } from './controles.js';
import edificios from './mundo/edificios/index.js';
import proyectos from './datos/proyectos.js';
import escondites from './datos/escondites.js';
import * as S from './sonido.js';

const NOMBRE = Object.fromEntries(proyectos.map(p => [p.id, p.nombre])), COLOR = Object.fromEntries(proyectos.map(p => [p.id, p.color])); NOMBRE.casa = 'David'; COLOR.casa = '#ffb03b';
const respira = () => new Promise(r => { let n = 0; const f = () => { if (!n++) r(); }; requestAnimationFrame(() => setTimeout(f)); setTimeout(f, 120); });

export async function crearJuego(lienzo, ui) {
  const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches, tactil = matchMedia('(pointer:coarse)').matches, prueba = new URLSearchParams(location.search).has('prueba');
  materiales(); const m = crearMotor(lienzo, tactil, quieto), { scene, cam } = m; m.r.localClippingEnabled = true; if (prueba) m.fijo = true;
  let guard = { v: [], s: [], fin: false, oculto: false }; try { guard = { ...guard, ...JSON.parse(localStorage.getItem('isla') || '{}') }; } catch { } guard.v = guard.v.filter(i => NOMBRE[i]); const visto = new Set(guard.v), hallado = new Set(guard.s); const guarda = () => { try { localStorage.setItem('isla', JSON.stringify({ v: [...visto], s: [...hallado], fin: guard.fin, oculto: guard.oculto })); } catch { } };
  const anims = [], anima = (d, f, fin) => { const a = { t: 0, d, f, fin }; anims.push(a); f(0); return a; };
  let t = 0, dentro = false, alba = 0, cine = null, foto = null, viajando = false, fondoFuera = false, bloqueo = 0, ultimo = 0, vivo = true, sombraN = 0;
  const J = { p: new THREE.Vector3(LLEGADA[0], 1.06, LLEGADA[1]), vy: 0, aire: false, g: Math.PI, v: 0 }, K = { yaw: 0, pitch: 0.3, d: 10.5, dd: 10.5, mano: 9, o: new THREE.Vector3(), corta: 10.5 }, choques = [], suelos = [], E = [], capas = [], ocultables = [];

  const mar = Isla.mar(); scene.add(mar); ocultables.push(mar); m.entorno();
  const pj = crearPersonaje(); scene.add(pj.g, pj.pies); pj.g.visible = pj.pies.visible = false;
  const camaraInicio = tt => { const v = innerWidth < innerHeight, a = 0.24 + Math.sin(tt * 0.07) * 0.2, R = v ? 172 : 124; cam.position.set(Math.sin(a) * R, v ? 60 : 36 + Math.sin(tt * 0.11) * 2, Math.cos(a) * R); cam.lookAt(0, v ? -16 : 7, 0); if (!v) cam.setViewOffset(innerWidth, innerHeight, -innerWidth * 0.19, 0, innerWidth, innerHeight); }; camaraInicio(0);

  let cuadro = 0; const pide = () => { cancelAnimationFrame(cuadro); cuadro = requestAnimationFrame(bucle); };
  function bucle(ms) { if (!vivo) return; pide(); const dt = tope((ms - ultimo) / 1000, 0, 0.05), real = (ms - ultimo) / 1000; ultimo = ms; if (!prueba && listo) m.ritmo(real); (listo ? paso : montando)(dt); m.pinta(dt, t); }
  let listo = false;
  function animando(dt) { for (let i = 0; i < anims.length; i++) { const a = anims[i]; a.t += dt; const q = Math.min(1, a.t / a.d); a.f(q); if (q === 1) { anims.splice(i--, 1); a.fin?.(); } } if (sombraN > 0) { if (sombraN % 3 === 0 || sombraN < 3) m.sombra(); sombraN--; } }
  function montando(dt) { t += dt; Isla.U.t.value = quieto ? t * 0.35 : t; animando(dt); for (const e of E) e.ed.tick(dt, t, null); camaraInicio(quieto ? 0 : t); }
  if (!prueba) pide();

  const cubre = (g, i) => { if (quieto || prueba) return; const y = g.userData.y ?? g.position.y; g.position.y = y - 13 - i; g.visible = false; anima(0.85 + i * 0.03, q => { g.visible = true; g.position.y = y - (13 + i) * (1 - rebote(q)) ** 1; }, () => { g.position.y = y; }); };
  const brota = (g, d = 0.7) => { if (quieto || prueba) return; g.scale.set(1, 0.001, 1); anima(d, q => { g.scale.y = Math.max(0.001, rebote(q)); g.scale.x = g.scale.z = 0.7 + 0.3 * suave(q * 1.6); sombraN = Math.max(sombraN, 2); }, () => { g.scale.setScalar(1); m.sombra(); }); };
  const pone = g => { scene.add(g); ocultables.push(g); return g; };
  await respira(); const T0 = Isla.terreno(); T0.forEach((g, i) => { pone(g); cubre(g, i); capas.push(g); }); m.sombra(); ui.avance(0.3); await respira();
  const cam0 = Isla.caminos(), far = Isla.farolas(cam0.farolas), pla = Isla.plaza(); await respira(); pone(cam0.tablas); pone(far); pone(pla.g); [cam0.tablas, far, pla.g].forEach(g => brota(g, 0.9)); suelos.push({ x: pla.suelo.x, z: pla.suelo.z, r: pla.suelo.r, y: pla.suelo.y }, { x: 0, z: 90, w: 1.35, d: 6, y: 1.06, g: 0 }); cam0.farolas.forEach(([x, , z]) => choques.push({ x, z, r: 0.2, h: 3, blando: true }));
  { const o = new Obra(); for (let i = 0; i < 6; i++) for (const s of [-1.55, 1.55]) o.cil(0.14, 0.16, 2.8, i % 2 ? C.coral : C.crema, s, -1.4, 85.2 + i * 2.1, { n: 10 }); o.cil(0.05, 0.05, 2, C.oro, -1.5, 1, 83.1, { t: 'laton', n: 8 }).bola(0.2, '#ffd890', -1.5, 3.1, 83.1, { t: 'luz', n: 10 }); const l = luzMat(); l.color.setScalar(1.8); pone(o.hacer(l)); }
  ui.avance(0.45); await respira(); const arb = Isla.arboles(tactil && m.q < 2 ? 0.62 : 1); pone(arb.g); brota(arb.g, 1); choques.push(...arb.choques); await respira();
  try { await Promise.race([Promise.all([document.fonts.load(`800 40px ${LETRA}`), document.fonts.load(`400 40px ${TEXTO}`), document.fonts.load(`700 40px ${TEXTO}`)]), new Promise(r => setTimeout(r, 2500))]); } catch { }

  const local = (e, x, z) => { const dx = x - e.s.sitio[0], dz = z - e.s.sitio[1], s = Math.sin(-e.s.giro), c = Math.cos(-e.s.giro); return [dx * c + dz * s, -dx * s + dz * c]; }, mundo = (e, x, z) => { const s = Math.sin(e.s.giro), c = Math.cos(e.s.giro); return [e.s.sitio[0] + x * c + z * s, e.s.sitio[1] - x * s + z * c]; };
  const orden = SITIOS.slice().sort((a, b) => b.sitio[1] - a.sitio[1]);
  for (let i = 0; i < orden.length; i++) {
    const s = orden[i]; if (!edificios[s.id]) continue; const luz = luzMat(), e = { id: s.id, s, luz, on: visto.has(s.id), l: visto.has(s.id) ? 1 : 0 };
    e.k = { luz, motor: m, sfx: S.sfx, decir: ui.decir, sombra: () => { sombraN = Math.max(sombraN, 3); }, fondo, faro: v => { if (v && guard.fin && alba > 0.5) return; }, alba: () => alba, aparta: ([x, z], r) => { const [a, b] = mundo(e, x, z), d = Math.hypot(J.p.x - a, J.p.z - b); if (d < r) { const q = [1.0, 0], [ax, az] = mundo(e, x + r * q[0], z + r * 0.75); empuja = { x: ax, z: az, t: 0.3 }; } } };
    const ed = edificios[s.id](e.k); e.ed = ed; e.y = ed.agua ? 0 : altura(...s.sitio); const G = new THREE.Group(); G.add(ed.g); G.position.set(s.sitio[0], e.y, s.sitio[1]); G.rotation.y = s.giro; e.G = G;
    if (ed.letrero) { const [lx, lz, lg] = ed.letrero, txt = s.id === 'casa' ? 'DAVID RAFFO' : s.id === 'webs' ? 'WEBS' : NOMBRE[s.id].toUpperCase(), c = cartel(txt, '#14323b', '#ffe6b8', txt.length > 14 ? 0.92 : 1.15), w = c.userData.ancho, o = new Obra(), [wx, wz] = mundo(e, lx, lz), y = (ed.agua ? 1.05 : altura(wx, wz)) - e.y; o.caja(0.16, 2.6, 0.16, C.nogal, -w / 2 + 0.3, -0.3, -0.12).caja(0.16, 2.6, 0.16, C.nogal, w / 2 - 0.3, -0.3, -0.12).caja(w + 0.26, 1.42, 0.14, C.madera, 0, 1.52, -0.02, { r: 0.05 }).caja(w + 0.5, 0.14, 0.44, COLOR[s.id], 0, 2.94, 0, { r: 0.04 }); const g = o.hacer(); c.position.set(0, 2.23, 0.06); g.add(c); g.position.set(lx, y, lz); g.rotation.y = lg; G.add(g); choques.push({ x: wx, z: wz, w: w / 2, d: 0.2, h: 3, g: s.giro + lg, blando: true }); }
    const [px, pz] = ed.punto; e.p = mundo(e, px, pz); e.r = ed.punto[2]; const q = charco(COLOR[s.id], s.radio * 1.25, 0); q.position.y = 0.1; G.add(q); e.charco = ed.agua ? null : q; if (ed.agua) q.visible = false; const an = new THREE.Mesh(new THREE.RingGeometry(0.72, 0.9, 40), new THREE.MeshBasicMaterial({ color: '#ffd890', transparent: true, opacity: 0.7, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 })); an.rotation.x = -Math.PI / 2; if (s.id !== 'chessados') { an.position.set(px, alturaDe(e, px, pz) - e.y + 0.07, pz); G.add(an); e.aro = an; }
    for (const c of ed.choques || []) { const [x, z] = mundo(e, c.x, c.z); choques.push({ ...c, x, z, g: (c.g || 0) + s.giro, y: e.y }); } for (const c of ed.suelos || []) { const [x, z] = mundo(e, c.x, c.z); suelos.push({ ...c, x, z, y: c.y + e.y, g: s.giro }); }
    if (ed.secreto) { const [x, z] = mundo(e, ed.secreto.p[0], ed.secreto.p[1]); const us = ed.secreto.usar; e.sec = { id: ed.secreto.id, texto: escondites[ed.secreto.id].accion, usar() { us(); halla(escondites[ed.secreto.id].texto, ed.secreto.id); }, p: [x, z], r: ed.secreto.p[2] }; }
    if (e.aro) e.aro.position.y = alturaDe(e, px, pz) - e.y + 0.07; E.push(e); pone(G); brota(G); pintaLuz(e); if (i % 2) { ui.avance(0.5 + 0.45 * i / orden.length); await respira(); }
  }
  function alturaDe(e, x, z) { return piso(...mundo(e, x, z)); }
  const total = Object.keys(escondites).length, halla = (txt, id) => { const nuevo = !hallado.has(id); hallado.add(id); guarda(); if (nuevo) setTimeout(() => S.sfx('secreto'), 500); ui.decir(txt + (nuevo ? hallado.size === total ? ' Con este, has encontrado todos los escondites.' : ` (Escondite ${hallado.size} de ${total})` : '')); };
  const sec = secretos({ sfx: S.sfx, carta: (...c) => { hallado.add('botella'); guarda(); ui.carta(...c); }, decir: halla, anima, mira: (de, a, f, dur) => { foto = { de, a, f, t: 0, dur }; }, vuela: (dur, vuelo, fin) => { foto = { vuelo, fin, t: 0, dur: quieto ? 0.1 : dur, f: fovBase() }; } }); pone(sec.g); choques.push(...sec.choques); const SEC = [...sec.lista, ...E.filter(e => e.sec).map(e => e.sec)];
  const pool = Array.from({ length: m.q ? (tactil ? 2 : 3) : 1 }, () => { const l = new THREE.PointLight(0xffc080, 0, 26, 1.5); scene.add(l); return l; });
  const barcos = new THREE.Group(); { const o = new Obra(); for (let i = 0; i < 14; i++) { const a = -2.75 + i * 0.19 + Math.sin(i * 7) * 0.05, r = 150 + (i * 37 % 60), x = Math.cos(a) * r, z = Math.sin(a) * r; o.en(x, 0.4, z, i * 2.3).caja(4.4, 1, 1.5, i % 2 ? C.coral : C.petrol, 0, -0.3, 0, { r: 0.3 }).cil(0.08, 0.08, 5, C.nogal, 0, 0.6, 0, { n: 6 }).caja(1.9, 3.1, 0.12, C.crema, 0.95, 1.7, 0, { r: 0.05 }).bola(0.36, '#ffd890', 0, 5.8, 0, { t: 'luz', n: 8 }); } const l = luzMat(); l.color.setScalar(2.2); barcos.add(o.en().hacer(l, false)); barcos.visible = false; pone(barcos); }
  if (guard.fin) { ponAlba(1); barcos.visible = true; }

  const gui = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.6, 32), new THREE.MeshBasicMaterial({ color: '#fff0c8', transparent: true, opacity: 0, depthWrite: false, depthTest: false })); gui.rotation.x = -Math.PI / 2; scene.add(gui); let ir = null, atasco = 0, empuja = null;

  function piso(x, z) { let y = Math.max(altura(x, z), alturaCamino(x, z)); for (const s of suelos) { if (s.r ? Math.hypot(x - s.x, z - s.z) < s.r : dentroCaja(s, x, z, 0)) y = Math.max(y, s.y); } return y; }
  function dentroCaja(s, x, z, m2) { const dx = x - s.x, dz = z - s.z, c = Math.cos(s.g || 0), n = Math.sin(s.g || 0); return Math.abs(dx * c - dz * n) < s.w + m2 && Math.abs(dx * n + dz * c) < s.d + m2; }
  const pisable = (x, z) => costa(x, z) > 0.7 || suelos.some(s => !s.r && dentroCaja(s, x, z, -0.15));
  function choca(p, r) { for (const c of choques) { if (p.y > (c.y ?? altura(c.x, c.z)) + c.h) continue; if (c.r) { const dx = p.x - c.x, dz = p.z - c.z, d = Math.hypot(dx, dz), q = c.r + r; if (d < q && d > 0.0001) { p.x = c.x + dx / d * q; p.z = c.z + dz / d * q; } } else { const dx = p.x - c.x, dz = p.z - c.z, cs = Math.cos(c.g), sn = Math.sin(c.g), lx = dx * cs - dz * sn, lz = dx * sn + dz * cs, ox = c.w + r - Math.abs(lx), oz = c.d + r - Math.abs(lz); if (ox > 0 && oz > 0) { let nx = lx, nz = lz; if (ox < oz) nx = Math.sign(lx) * (c.w + r); else nz = Math.sign(lz) * (c.d + r); p.x = c.x + nx * cs + nz * sn; p.z = c.z - nx * sn + nz * cs; } } } }

  function pintaLuz(e) { e.luz.color.setScalar(mezcla(0.42, 1.22, e.l) * (1 - alba * 0.35)); if (e.charco) e.charco.material.opacity = e.l * 0.42 * (1 - alba * 0.85); if (e.aro) e.aro.material.color.set(e.on ? '#ffe9c0' : COLOR[e.id]); }
  function visita(id) { const e = E.find(q => q.id === id); if (!e || e.on) return; e.on = true; visto.add(id); guarda(); S.sfx('enciende'); anima(1.2, q => { e.l = suave(q); pintaLuz(e); }); const n = proyectos.filter(p => visto.has(p.id)).length; ui.luces(visto, id); if (id !== 'casa') { if (n === 1) setTimeout(() => ui.decir('Primera luz encendida. Con las doce, el faro podrá traer el amanecer.'), 2600); if (n === proyectos.length && !guard.fin) pendiente = true; } }
  let pendiente = false, leida = false;
  function ponAlba(k) { alba = k; m.alba(k); m.sombra(); E.forEach(pintaLuz); S.amanece(k > 0.5); far.traverse(o => { if (o.isPoints) o.material.opacity = 0.6 * (1 - k); else if (o.material?.blending === THREE.AdditiveBlending) o.material.opacity = 0.2 * (1 - k); }); }
  function final() {
    pendiente = false; guard.fin = true; guarda(); fondo(false); const f = E.find(e => e.id === 'albor'); f.ed.prende(true); S.sfx('faro'); ui.cine(true); barcos.visible = true; const y0 = f.y; let ent = 0;
    cine = { t: 0, d: quieto ? 6 : 17, f: (q, c) => { const a = quieto ? 0.75 : mezcla(-0.5, 0.95, suave(q)), R = mezcla(44, 118, suave(q * 1.1)); cam.position.set(6 + Math.sin(a) * R * 0.95, y0 + mezcla(9, 34, suave(q)), -64 + Math.cos(a) * R); cam.lookAt(mezcla(6, 2, q), y0 + mezcla(17, 3, suave(q)), mezcla(-64, -22, suave(q))); }, fin: () => { ui.cine(false); ui.final(); K.yaw = 0; } };
    setTimeout(() => S.sfx('amanecer'), 1800); anima(quieto ? 0.01 : 11, q => { const k = suave(Math.max(0, q * 1.25 - 0.25)); ponAlba(k); if (Math.floor(k * 5) !== ent) { ent = Math.floor(k * 5); m.entorno(); } }, () => { ponAlba(1); m.entorno(); });
  }
  let peli = null, espera = 0; const todo = () => guard.fin && Object.keys(escondites).every(k => hallado.has(k)), rollo = f => window.__datos?.['final/' + f] || 'final/' + f;
  function proyector() { const v = document.createElement('video'), I = { v, tex: null, listo: false, mal: false, rueda: false }; v.muted = v.playsInline = true; v.preload = 'auto'; v.setAttribute('playsinline', ''); v.oncanplaythrough = () => { I.listo = true; }; for (const [f, y] of [['intro.webm', 'video/webm'], ['intro.mp4', 'video/mp4']]) { const s = document.createElement('source'); s.src = rollo(f); s.type = y; if (f === 'intro.mp4') s.onerror = () => { I.mal = true; }; v.append(s); } v.onerror = () => { I.mal = true; }; v.onplaying = () => { if (!I.rueda) { I.rueda = true; S.proyecta(v.currentTime); } }; v.load(); I.tex = new THREE.VideoTexture(v); I.tex.colorSpace = THREE.SRGBColorSpace; S.prepara(rollo('intro.mp3')); return I; }
  function oculta() {
    if (peli) return; const e = E.find(q => q.id === 'raflix'), P = peli = { e, a0: alba, I: proyector() }, W = (x, y, z) => { const [a, b] = mundo(e, x, z); return new THREE.Vector3(a, e.y + y, b); }, [sx, sy, sz] = e.ed.centro, sala = W(sx, sy, sz), isla = new THREE.Vector3(0, 3, -4), ojo = new THREE.Vector3();
    const lejos = k => { const f = Math.tan(cam.fov * Math.PI / 360), a = e.ed.alto / 2 / f, b = e.ed.ancho / 2 / f / cam.aspect; return mezcla(Math.max(a, b) * 1.3, cam.aspect < 1 ? b * 0.6 : Math.min(a, b) * 0.97, k); };
    const ruta = new THREE.CatmullRomCurve3([new THREE.Vector3(64, 60, 112), new THREE.Vector3(-8, 47, 118), new THREE.Vector3(-82, 40, 66), new THREE.Vector3(-88, 33, 4), W(0, 25, 92), W(0, 14, 50), W(sx, sy + 1.2, sz + lejos(0) + 9), W(sx, sy, sz + lejos(0))], false, 'centripetal');
    viajando = true; fondo(false); ui.peli(true); ui.telon(true); setTimeout(() => {
      if (peli !== P) return; viajando = false; pj.g.visible = pj.pies.visible = false; S.calla(1); if (quieto) ponAlba(0); else S.sfx('vuelo'); ui.telon(false); let ent = 0;
      cine = { t: 0, d: quieto ? 1.2 : 15.5, f: q => { if (quieto) q = 1; else { const k = suave(q / 0.62); ponAlba(mezcla(P.a0, 0, k)); if (Math.floor(k * 5) !== ent) { ent = Math.floor(k * 5); m.entorno(); } } ruta.getPointAt(mezcla(q, suave(q), 0.8), cam.position); ojo.lerpVectors(isla, sala, suave((q - 0.34) / 0.42)); cam.lookAt(ojo); e.ed.velo(1 - suave((q - 0.74) / 0.12)); }, fin: () => { S.calla(2); ui.sala(); m.entorno(); m.enfoca(true); proyeccion(P, W, sx, sy, sz, sala, lejos); } };
    }, prueba ? 0 : 420);
  }
  function proyeccion(P, W, sx, sy, sz, sala, lejos) {
    const { I, e } = P, v = I.v; let pedido = false, quieta = 0, antes = -1; cine = { t: 0, d: 1e6, f: (_, c) => {
      const k = I.rueda ? tope(v.currentTime / (v.duration || 4)) : 0; cam.position.copy(W(sx, sy, sz + lejos(quieto ? 0.3 : suave(k * 1.05)))); cam.lookAt(sala); e.ed.proyecta(I.rueda ? I.tex : null, tope(c.t / 0.7));
      if (c.t > 0.9 && I.listo && !pedido) { pedido = true; v.play().catch(() => { I.mal = true; }); } if (v.currentTime !== antes) { antes = v.currentTime; quieta = c.t; } if (I.mal || v.ended || c.t - quieta > 6) c.d = 0.001;
    }, fin: () => cartelera() };
  }
  function cartelera() { if (!peli) return; const { e, I, a0 } = peli; peli = null; cine = null; viajando = true; ui.telon(true); I.v.pause(); setTimeout(() => { S.corta(); S.calla(0); e.ed.proyecta(null, 0); e.ed.velo(1); I.tex.dispose(); I.v.removeAttribute('src'); I.v.replaceChildren(); I.v.load(); m.enfoca(false); ponAlba(a0); m.entorno(); pj.g.visible = pj.pies.visible = true; guard.oculto = true; guarda(); viajando = false; ui.peli(false); ui.epilogo(); S.sfx('arcade'); K.o.set(J.p.x, J.p.y + 1.75, J.p.z); setTimeout(() => ui.telon(false), 60); }, prueba ? 0 : 520); }
  function hora(v) { anima(quieto ? 0.01 : 3, q => ponAlba(mezcla(v ? 0 : 1, v ? 1 : 0, suave(q))), () => m.entorno()); }
  function fondo(v) { if (v === undefined) return fondoFuera; if (v === fondoFuera) return v; fondoFuera = v; const q = E.find(e => e.id === 'quitafondos'); if (v && !ocultables.act) ocultables.act = ocultables.map(o => o.visible); ocultables.forEach((o, i) => { o.visible = v ? o === q.G : ocultables.act[i]; }); if (!v) ocultables.act = null; Isla.U.cuadros.value = v ? 1 : 0; scene.fog.near = v ? 900 : 110; scene.fog.far = v ? 1500 : 620; S.sfx(v ? 'quita' : 'pone'); ui.decir(v ? 'Fondo eliminado. Cruza el marco otra vez para recuperarlo.' : 'Fondo restaurado.'); return v; }

  const H = { vivo: () => dentro && !ui.abierto() && !cine && !foto && !viajando && !peli, dentro: () => dentro, cambia: () => { clave = ''; ui.control(); }, cerrar: () => ui.cerrar(), mapa: () => { if (dentro && !cine && !peli) ui.mapa(); }, hayMando: () => ui.hayMando(), caja: () => ui.caja(), sfx: S.sfx, usar: () => { S.arranca(); acc?.usar?.(); }, entrar: () => { S.arranca(); if (acc?.entrar) acc.entrar(); }, toque };
  const ctl = controles(lienzo, H), ray = new THREE.Raycaster(), plano = new THREE.Plane(), nd = new THREE.Vector2(), hit = new THREE.Vector3();
  function toque(x, y) { nd.set(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2); ray.setFromCamera(nd, cam); for (let i = 0, h = J.p.y; i < 5; i++) { plano.set(new THREE.Vector3(0, 1, 0), -h); if (!ray.ray.intersectPlane(plano, hit)) return; h = piso(hit.x, hit.z); } if (hit.distanceTo(J.p) > 70 || !pisable(hit.x, hit.z)) return; ir = { x: hit.x, z: hit.z }; atasco = 0; gui.position.set(hit.x, piso(hit.x, hit.z) + 0.09, hit.z); gui.material.opacity = 0.9; }

  let acc = null, clave = '', andado = 0, ultPaso = 0;
  function mira() {
    let n = null; const P = J.p; for (const s of SEC) if (Math.hypot(P.x - s.p[0], P.z - s.p[1]) < s.r) { n = { c: s.id, usar: () => s.usar(), tu: s.texto }; break; }
    if (!n) { let b = null, bd = 1e9; for (const e of E) { const d = Math.hypot(P.x - e.s.sitio[0], P.z - e.s.sitio[1]) - e.s.radio, dp = Math.hypot(P.x - e.p[0], P.z - e.p[1]); if ((d < 2.5 || dp < e.r) && Math.min(d, dp - e.r) < bd) { bd = Math.min(d, dp - e.r); b = e; b.dp = dp; } } if (b) { const casa = b.id === 'casa', a = b.dp < b.r || b.id === 'chessados' ? b.ed.accion() : null; n = { e: b, c: b.id + a, usar: casa && b.dp < b.r ? () => ui.ficha('casa') : a ? () => { b.ed.usar(); visita(b.id); clave = ''; } : null, tu: a, entrar: casa ? (b.dp < b.r ? null : () => ui.ficha('casa')) : () => ui.ficha(b.id), te: casa ? (b.dp < b.r ? null : 'Conocer a David') : `Saber más de ${b.id === 'webs' ? 'las webs' : NOMBRE[b.id]}`, pista: b.ed.pista?.() || null }; } }
    acc = n; const c = n ? n.c + (n.pista || '') + modo.t : ''; if (c !== clave) { clave = c; ui.accion(n, glifo); }
  }

  function camara(dt) {
    const tx = J.p.x, ty = J.p.y + 1.75, tz = J.p.z; K.d = tope(K.d + ctl.zoom, 5.5, 19); ctl.zoom = 0; K.dd += (K.d - K.dd) * Math.min(1, dt * 8); if (ctl.mirar[0] || ctl.mirar[1]) { K.yaw -= ctl.mirar[0]; K.pitch = tope(K.pitch + ctl.mirar[1] * 0.8, -0.08, 1.15); ctl.mirar[0] = ctl.mirar[1] = 0; K.mano = 0; } K.mano += dt;
    if (K.mano > 1.2 && J.v > 1) { let d = J.g + Math.PI - K.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); if (Math.abs(d) < 2.5) K.yaw += d * Math.min(1, dt * 0.95 * Math.min(1, Math.abs(Math.sin(d)) + 0.12)); }
    const cp = Math.cos(K.pitch), dx = Math.sin(K.yaw) * cp, dy = Math.sin(K.pitch), dz = Math.cos(K.yaw) * cp; let L = K.dd * (innerWidth < innerHeight ? 1.2 : 1); for (let s = 1.6; s < L; s += 0.45) { const x = tx + dx * s, y = ty + dy * s, z = tz + dz * s; let c2 = y < altura(x, z) + 0.5; if (!c2) for (const c of choques) { if (c.blando || y > (c.y ?? altura(c.x, c.z)) + c.h + 0.3) continue; if (c.r ? Math.hypot(x - c.x, z - c.z) < c.r + 0.35 : dentroCaja(c, x, z, 0.35)) { c2 = true; break; } } if (c2) { L = Math.max(2.4, s - 0.4); break; } }
    K.corta += (L - K.corta) * Math.min(1, dt * (L < K.corta ? 14 : 3)); K.o.x += (tx - K.o.x) * Math.min(1, dt * 11); K.o.y += (ty - K.o.y) * Math.min(1, dt * 7); K.o.z += (tz - K.o.z) * Math.min(1, dt * 11); cam.position.set(K.o.x + dx * K.corta, K.o.y + dy * K.corta, K.o.z + dz * K.corta); cam.lookAt(K.o.x, K.o.y + 1.7 * tope(1.15 - K.pitch * 1.1), K.o.z);
  }
  const fovBase = () => innerWidth < innerHeight ? 62 : 52; let lado = -0.19;

  function paso(dt) {
    t += dt; Isla.U.t.value = quieto ? t * 0.35 : t; animando(dt);
    ctl.lee(dt); const libre = H.vivo();
    if (dentro) {
      let mx = 0, mz = 0, vel = 0; if (libre) { if (ctl.x || ctl.y) { ir = null; const s = Math.sin(K.yaw), c = Math.cos(K.yaw); mx = ctl.x * c - ctl.y * s; mz = -ctl.x * s - ctl.y * c; vel = Math.hypot(mx, mz); } else if (ir) { mx = ir.x - J.p.x; mz = ir.z - J.p.z; const d = Math.hypot(mx, mz); if (d < 0.35) ir = null; else { mx /= d; mz /= d; vel = d > 14 ? 1 : 0.85; } } if (ctl.salto && !J.aire) { J.vy = 7.4; J.aire = true; S.sfx('salto'); } } ctl.salto = false;
      const V = (ctl.correr || ir && Math.hypot(ir.x - J.p.x, ir.z - J.p.z) > 12 ? 11.5 : 7) * Math.min(1, vel); J.v += (V - J.v) * Math.min(1, dt * 11); if (vel > 0.05) { const g = Math.atan2(mx, mz); let d = g - J.g; d = Math.atan2(Math.sin(d), Math.cos(d)); J.g += d * Math.min(1, dt * 12); J.dx = mx / (vel || 1); J.dz = mz / (vel || 1); }
      const ax = J.p.x, az = J.p.z; if (J.v > 0.05) { const q = new THREE.Vector3(J.p.x + (J.dx || 0) * J.v * dt, J.p.y, J.p.z + (J.dz || 0) * J.v * dt); choca(q, 0.45); if (pisable(q.x, q.z)) { J.p.x = q.x; J.p.z = q.z; } else if (pisable(q.x, J.p.z)) J.p.x = q.x; else if (pisable(J.p.x, q.z)) J.p.z = q.z; } if (empuja) { const k = Math.min(1, dt / empuja.t * 1.6); J.p.x += (empuja.x - J.p.x) * k; J.p.z += (empuja.z - J.p.z) * k; empuja.t -= dt; if (empuja.t <= 0) empuja = null; }
      const an = Math.hypot(J.p.x - ax, J.p.z - az); andado += an; if (ir) { atasco = an < V * dt * 0.25 ? atasco + dt : 0; if (atasco > 0.45) ir = null; } if (andado > 5 && !H.a1) { H.a1 = true; ui.andado(); }
      const y = piso(J.p.x, J.p.z); if (J.aire) { J.vy -= 21 * dt; J.p.y += J.vy * dt; if (J.p.y <= y && J.vy < 0) { J.p.y = y; J.aire = false; J.vy = 0; S.sfx('cae'); } } else if (y < J.p.y - 1.5) { J.aire = true; J.vy = 0; } else J.p.y += (y - J.p.y) * Math.min(1, dt * 16);
      pj.g.position.copy(J.p); pj.g.rotation.y = J.g; pj.pies.position.set(J.p.x, y, J.p.z); pj.luz.visible = alba < 0.9; if (pj.anima(dt, an / Math.max(dt, 0.001), J.aire, t) && t - ultPaso > 0.12) { ultPaso = t; S.sfx('paso'); }
      gui.material.opacity = Math.max(0, gui.material.opacity - dt * (ir ? 0.25 : 2.5)); gui.scale.setScalar(1 + Math.sin(t * 8) * 0.08);
      if (libre) mira(); else if (clave) { clave = ''; acc = null; ui.accion(null, glifo); }
      S.costa(tope(1 - costa(J.p.x, J.p.z) / 26)); if (pendiente) { if (ui.abierto()) leida = true; else if (libre && !J.aire) { bloqueo += dt; if (bloqueo > (leida ? 1.2 : acc ? 9 : 1.6)) final(); } } else if (!guard.oculto && todo()) { espera = libre && !J.aire ? espera + dt : 0; if (espera > 7) oculta(); }
    }
    if (dentro) sec.tick(dt, t);
    for (const e of E) { const d = Math.hypot(cam.position.x - e.s.sitio[0], cam.position.z - e.s.sitio[1]); if (d > 135 && dentro) continue; e.k.cerca = dentro && Math.hypot(J.p.x - e.s.sitio[0], J.p.z - e.s.sitio[1]) < e.s.radio + 6; e.ed.tick(dt, t, dentro && d < 60 ? local(e, J.p.x, J.p.z) : null); if (e.aro) { e.aro.scale.setScalar(1 + Math.sin(t * 2.6) * 0.09); e.aro.material.opacity = acc?.e === e && acc.tu ? 0.95 : 0.5; } }
    const cp = dentro && !peli ? J.p : cam.position, C2 = E.filter(e => e.ed.luces).map(e => [Math.hypot(cp.x - e.s.sitio[0], cp.z - e.s.sitio[1]), e]).sort((a, b) => a[0] - b[0]); pool.forEach((l, i) => { const e = C2[i]?.[1]; if (!e) { l.intensity = 0; return; } if (l.userData.e !== e) { l.intensity *= Math.max(0, 1 - dt * 6); if (l.intensity < 0.6) { l.userData.e = e; const [x, y, z, c] = e.ed.luces[0], [wx, wz] = mundo(e, x, z); l.position.set(wx, e.y + y, wz); l.color.set(c); } } else l.intensity += (e.ed.luces[0][4] * 0.6 * (0.3 + 0.75 * e.l) * (1 - alba * 0.8) * tope(1.8 - C2[i][0] / 34) - l.intensity) * Math.min(1, dt * 3); });
    const ob = ui.panelLado() ? 0.21 : !dentro && innerWidth > innerHeight ? -0.19 : 0; lado += (ob - lado) * Math.min(1, dt * (dentro ? 4 : 7)); if (Math.abs(lado) > 0.002) cam.setViewOffset(innerWidth, innerHeight, innerWidth * lado, 0, innerWidth, innerHeight); else if (cam.view?.enabled) cam.clearViewOffset();
    if (cine) { cine.t += dt; const q = Math.min(1, cine.t / cine.d); cine.f(q, cine); if (q === 1) { const f = cine.fin; cine = null; f?.(); K.o.set(J.p.x, J.p.y + 1.75, J.p.z); } } else if (peli) { } else if (foto) { foto.t += dt; if (foto.vuelo) foto.vuelo(Math.min(1, foto.t / foto.dur), cam); else { cam.position.copy(foto.de); cam.lookAt(foto.a); } cam.fov += (foto.f - cam.fov) * Math.min(1, dt * 5); cam.updateProjectionMatrix(); if (foto.t > foto.dur) { const f = foto.fin; foto = null; f?.(); cam.fov = fovBase(); cam.updateProjectionMatrix(); } } else if (dentro) camara(dt); else camaraInicio(quieto ? 0 : t);
  }

  function coloca(id) { const e = E.find(q => q.id === id); if (!e) return; const [x, z] = e.ed.llega || [e.ed.punto[0], e.ed.punto[1] + 0.5], [wx, wz] = mundo(e, x, z); J.p.set(wx, piso(wx, wz), wz); choca(J.p, 0.5); J.p.y = piso(J.p.x, J.p.z); J.g = e.s.giro + Math.PI; const [gy, gp, gd] = e.ed.vista || [0.28, 0.2, 11]; K.yaw = e.s.giro + gy; K.pitch = gp; K.d = K.dd = K.corta = gd; K.mano = 0; K.o.set(J.p.x, J.p.y + 1.75, J.p.z); J.v = 0; ir = null; clave = ''; }
  const api = {
    m, J, K, E, visto, hallado, SEC, prueba, paso, pinta: () => m.pinta(0.016, t), TINTES, ctl, H, foto: () => foto,
    empezar(id, seco) { if (dentro) return; S.arranca(); dentro = true; pj.g.visible = pj.pies.visible = true; K.o.set(J.p.x, J.p.y + 1.75, J.p.z); if (id) coloca(id); if (quieto || seco || id) return; const a = cam.position.clone(), q0 = cam.quaternion.clone(), b = new THREE.Vector3(), q1 = new THREE.Quaternion(); K.yaw = 0; K.pitch = 0.26; K.dd = K.d = K.corta = 11; camara(0.001); b.copy(cam.position); q1.copy(cam.quaternion); pj.saluda(); cine = { t: 0, d: 2.3, f: q => { const s = suave(q); cam.position.lerpVectors(a, b, s); cam.position.y += Math.sin(s * Math.PI) * 6; cam.quaternion.slerpQuaternions(q0, q1, s); } }; },
    viaja(id) { if (viajando) return; viajando = true; S.sfx('viaje'); ui.telon(true); setTimeout(() => { fondo(false); cine = null; if (!dentro) api.empezar(id); else coloca(id); paso(0.016); setTimeout(() => { ui.telon(false); viajando = false; }, prueba ? 0 : 120); }, prueba ? 0 : quieto ? 60 : 380); },
    visita, hora, oculta, saltar: () => { if (peli) cartelera(); }, enPeli: () => !!peli, oculto: () => !!guard.oculto, alba: () => alba, fin: () => guard.fin, final, para() { vivo = false; cancelAnimationFrame(cuadro); peli?.I.v.pause(); S.duerme(true); ctl.suelta(); }, sigue() { if (vivo) return; vivo = true; ultimo = performance.now(); S.duerme(false); if (peli?.I.rueda) peli.I.v.play().catch(() => { }); if (!prueba) pide(); }, total: proyectos.length
  };
  listo = true;
  document.addEventListener('visibilitychange', () => { if (document.hidden) { if (vivo) { api.para(); api.dorm = true; } } else if (api.dorm) { api.dorm = false; if (!ui.simple()) api.sigue(); } });
  lienzo.addEventListener('webglcontextlost', e => { e.preventDefault(); vivo = false; ui.sin3d('perdido'); });
  if (!prueba) try { await Promise.race([m.r.compileAsync(scene, cam), new Promise(r => setTimeout(r, 4000))]); } catch { } m.sombra(); ui.avance(1); ui.luces(visto); return api;
}
