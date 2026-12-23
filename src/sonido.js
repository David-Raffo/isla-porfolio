let ac, master, seco, eco, activo = true, musica = null, mar;
const nota = m => 440 * 2 ** ((m - 69) / 12);
try { activo = localStorage.getItem('isla-sonido') !== '0'; } catch { }

export const suena = () => activo;
export function arranca() {
  if (ac) { if (ac.state !== 'running') ac.resume(); return; }
  const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac = new A();
  master = ac.createGain(); master.gain.value = activo ? 0.8 : 0; const c = ac.createDynamicsCompressor(); master.connect(c); c.connect(ac.destination); seco = ac.createGain(); seco.connect(master);
  const conv = ac.createConvolver(), n = ac.sampleRate * 2.4, b = ac.createBuffer(2, n, ac.sampleRate); for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 3.6; } conv.buffer = b; eco = ac.createGain(); eco.gain.value = 0.42; eco.connect(conv); conv.connect(master);
  ambiente(); toca();
}
export function silencio(v) { activo = !v; try { localStorage.setItem('isla-sonido', activo ? '1' : '0'); } catch { } if (ac) { if (activo) ac.resume(); master.gain.setTargetAtTime(activo ? 0.8 : 0, ac.currentTime, 0.08); } }
export function duerme(v) { if (ac) v ? ac.suspend() : ac.resume(); }

let ruidoB; const ruido = () => { if (!ruidoB) { ruidoB = ac.createBuffer(1, ac.sampleRate * 3, ac.sampleRate); const d = ruidoB.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } return ruidoB; };
function tono(f, t, dur, vol, tipo = 'sine', env = 0.5, at = 0.004) { const o = ac.createOscillator(), g = ac.createGain(), s = ac.createGain(); o.type = tipo; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + at); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(g); g.connect(seco); s.gain.value = env; g.connect(s); s.connect(eco); o.start(t); o.stop(t + dur + 0.05); return o; }
function golpe(t, dur, vol, fr, q = 1, tipo = 'bandpass', env = 0.25) { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), w = ac.createGain(); s.buffer = ruido(); f.type = tipo; f.frequency.value = fr; f.Q.value = q; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); s.connect(f); f.connect(g); g.connect(seco); w.gain.value = env; g.connect(w); w.connect(eco); s.start(t, Math.random()); s.stop(t + dur); return f; }
function caja(m, t, v = 0.08) { const f = nota(m); tono(f, t, 2.4, v, 'sine', 0.9); tono(f * 2, t, 1.2, v * 0.3, 'sine', 0.9); tono(f * 4.02, t, 0.5, v * 0.16, 'sine', 0.7); tono(f * 6.9, t, 0.08, v * 0.1, 'triangle', 0.3); }

function ambiente() {
  mar = ac.createGain(); mar.gain.value = 0; mar.connect(master); const b = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(); b.buffer = ruido(); b.loop = true; f.type = 'lowpass'; f.frequency.value = 480; g.gain.value = 0.5; l.frequency.value = 0.1; lg.gain.value = 0.34; l.connect(lg); lg.connect(g.gain); l.start(); b.connect(f); f.connect(g); g.connect(mar); b.start(); mar.gain.setTargetAtTime(0.09, ac.currentTime, 2);
  const h = ac.createGain(); h.gain.value = 0; h.gain.linearRampToValueAtTime(0.022, ac.currentTime + 7); const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 520; h.connect(lp); lp.connect(seco); lp.connect(eco); for (const [m, d] of [[41, -4], [48, 5], [57, -3], [60, 6]]) { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = nota(m); o.detune.value = d; const v = ac.createGain(), q = ac.createOscillator(), qg = ac.createGain(); v.gain.value = 0.35; q.frequency.value = 0.05 + Math.random() * 0.08; qg.gain.value = 0.24; q.connect(qg); qg.connect(v.gain); q.start(); o.connect(v); v.connect(h); o.start(); }
  const grillo = () => { if (ac.state === 'running' && !dia) { const t = ac.currentTime, f0 = 3900 + Math.random() * 500, v = 0.004 + Math.random() * 0.005; for (let i = 0; i < 3 + Math.random() * 3; i++) tono(f0, t + i * 0.075, 0.05, v, 'sine', 0.3, 0.012); } setTimeout(grillo, 700 + Math.random() * 2600); }; grillo();
}
let dia = false; export const amanece = v => { dia = v; };
let callada = 0, sala = null, pista = null;
export function calla(n) { callada = n; if (!ac) return; const v = n === 2 ? 0 : 1, t = ac.currentTime; seco.gain.setTargetAtTime(v, t, 0.18); eco.gain.setTargetAtTime(v * 0.42, t, 0.18); if (n === 2) mar.gain.setTargetAtTime(0, t, 0.18); }
export async function prepara(u) { try { if (ac) pista ||= await ac.decodeAudioData(await (await fetch(u)).arrayBuffer()); } catch { } }
export function proyecta(d = 0) { corta(); if (!ac || !pista) return; sala = ac.createBufferSource(); sala.buffer = pista; sala.connect(master); sala.start(0, d); }
export function corta() { try { sala?.stop(); } catch { } sala = null; }
export function costa(v) { if (ac && mar && callada < 2) mar.gain.setTargetAtTime(0.05 + v * 0.17, ac.currentTime, 0.7); }

const AC = [[53, 60, 64, 69, 72], [50, 57, 60, 65, 69], [46, 58, 62, 65, 70], [48, 55, 60, 64, 67], [53, 57, 60, 65, 72], [43, 58, 62, 65, 67]]; let ia = 0;
function toca() { const paso = () => { if (ac.state === 'running' && !callada) { const t = ac.currentTime + 0.1, c = AC[ia++ % AC.length]; caja(c[0], t, 0.04); const n = 3 + (Math.random() * 3 | 0); for (let i = 0; i < n; i++) caja(c[1 + (Math.random() * 4 | 0)] + (Math.random() > 0.55 ? 12 : 0), t + 0.6 + i * (0.6 + (Math.random() > 0.5 ? 0.3 : 0)), 0.022 + Math.random() * 0.018); } musica = setTimeout(paso, 5400); }; musica = setTimeout(paso, 900); }

const F = {
  tic: t => { golpe(t, 0.025, 0.12, 3400, 3); },
  madera: t => { golpe(t, 0.12, 0.42, 330, 2.2); golpe(t + 0.015, 0.08, 0.2, 900, 2); },
  paso: t => { golpe(t, 0.07, 0.075, 300 + Math.random() * 130, 1.6, 'bandpass', 0.2); golpe(t, 0.03, 0.02, 1700 + Math.random() * 700, 1.4); },
  salto: t => { const o = tono(260, t, 0.16, 0.05, 'triangle', 0.2); o.frequency.exponentialRampToValueAtTime(520, t + 0.12); },
  cae: t => { golpe(t, 0.12, 0.17, 210, 1.2, 'lowpass'); },
  enciende: t => { [65, 69, 72, 77, 81].forEach((m, i) => caja(m, t + i * 0.075, 0.07)); golpe(t, 0.5, 0.05, 2200, 0.7); },
  abre: t => { golpe(t, 0.16, 0.12, 700, 0.9); caja(72, t + 0.03, 0.035); },
  cierra: t => { golpe(t, 0.14, 0.1, 480, 0.9); caja(65, t + 0.02, 0.03); },
  viaje: t => { const f = golpe(t, 0.9, 0.12, 400, 0.8); f.frequency.exponentialRampToValueAtTime(2400, t + 0.6); },
  imprime: t => { for (let i = 0; i < 16; i++) { const o = tono(i % 2 ? 330 : 392, t + i * 0.3, 0.24, 0.018, 'square', 0.15, 0.02); o.frequency.linearRampToValueAtTime(i % 2 ? 392 : 330, t + i * 0.3 + 0.22); } },
  listo: t => { [72, 76, 79, 84].forEach((m, i) => caja(m, t + i * 0.09, 0.06)); },
  palanca: t => { golpe(t, 0.2, 0.5, 320, 1.1, 'lowpass'); for (const f of [190, 330, 700]) tono(f, t + 0.06, 0.8, 0.05, 'triangle', 0.6); },
  campana: t => { for (const [f, v] of [[1568, 0.03], [3136, 0.012], [4704, 0.006]]) tono(f, t, 0.9, v, 'sine', 0.7); },
  telefono: t => { for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) tono(i % 2 ? 1420 : 1180, t + r * 0.55 + i * 0.038, 0.05, 0.028, 'triangle', 0.3); },
  burbuja: t => { const o = tono(420, t, 0.1, 0.07, 'sine', 0.2); o.frequency.exponentialRampToValueAtTime(840, t + 0.08); },
  bot: t => { [660, 880, 740].forEach((f, i) => tono(f, t + i * 0.06, 0.07, 0.03, 'square', 0.15)); },
  arrastra: t => { const f = golpe(t, 0.6, 0.16, 260, 1.4); f.frequency.linearRampToValueAtTime(420, t + 0.5); },
  mate: t => { [60, 64, 67, 72, 76, 79, 84].forEach((m, i) => caja(m, t + i * 0.1, 0.085)); },
  pausa: t => { caja(69, t, 0.07); caja(62, t + 0.12, 0.07); }, play: t => { caja(62, t, 0.07); caja(69, t + 0.12, 0.07); },
  claqueta: t => { golpe(t, 0.07, 0.8, 1500, 0.9); golpe(t + 0.01, 0.1, 0.4, 420, 1.5); caja(76, t + 0.1, 0.04); },
  papel: t => { for (let i = 0; i < 6; i++) golpe(t + i * 0.06, 0.1, 0.1, 2200 + Math.random() * 2600, 0.8); },
  faro: t => { const o = tono(58, t, 2.4, 0.2, 'sawtooth', 0.4, 0.6); o.frequency.exponentialRampToValueAtTime(116, t + 2); [64, 71, 76, 83].forEach((m, i) => caja(m, t + 0.8 + i * 0.12, 0.06)); },
  arcade: t => { [523, 659, 784, 1047, 1319, 1568].forEach((f, i) => tono(f, t + i * 0.07, 0.09, 0.035, 'square', 0.2)); },
  carga: t => { golpe(t, 0.1, 0.3, 380, 2); for (let i = 0; i < 3; i++) { golpe(t + 0.8 + i * 0.16, 0.5, 0.2, 700 - i * 100, 0.7); } },
  ronroneo: t => { for (let i = 0; i < 46; i++) golpe(t + i * 0.048, 0.04, 0.1 * Math.sin((i % 23) / 23 * Math.PI), 130, 2, 'lowpass', 0.05); },
  quita: t => { const f = golpe(t, 0.35, 0.22, 3200, 0.7); f.frequency.exponentialRampToValueAtTime(300, t + 0.3); caja(84, t, 0.05); }, pone: t => { const f = golpe(t, 0.35, 0.2, 300, 0.7); f.frequency.exponentialRampToValueAtTime(3200, t + 0.3); caja(72, t + 0.1, 0.05); },
  dron: t => { for (const f of [118, 121, 176]) { const o = tono(f, t, 7.5, 0.045, 'sawtooth', 0.15, 1.2); o.frequency.linearRampToValueAtTime(f * 1.7, t + 2.2); o.frequency.setValueAtTime(f * 1.7, t + 5.6); o.frequency.linearRampToValueAtTime(f, t + 7.3); } },
  no: t => { tono(150, t, 0.25, 0.09, 'triangle', 0.2); tono(141, t, 0.25, 0.07, 'triangle', 0.2); },
  secreto: t => { [69, 73, 76, 81, 80, 85].forEach((m, i) => caja(m, t + i * 0.13, 0.06)); },
  ballena: t => { const o = tono(190, t, 2.2, 0.09, 'sine', 1, 0.4); o.frequency.linearRampToValueAtTime(320, t + 0.9); o.frequency.linearRampToValueAtTime(140, t + 2.1); golpe(t + 2.4, 1.6, 0.35, 600, 0.6, 'bandpass', 0.6); },
  vuelo: t => { const S = [[38, 57, 62, 65], [34, 58, 62, 65], [41, 60, 65, 69], [36, 60, 64, 67], [38, 62, 65, 69], [43, 62, 67, 70], [45, 64, 69, 73]]; S.forEach((c, i) => { const s = t + i * 2.1, v = 0.03 + i * 0.006; for (const [m, w] of [[c[0], 0.05], [c[0] + 12, 0.022], [c[1], 0.012]]) tono(nota(m), s, 2.7, w * (0.5 + i * 0.11), 'triangle', 0.8, 0.5); for (let k = 0; k < 7; k++) caja(c[1 + k % 3] + (k > 2 ? 12 : 0) + (i > 3 && k > 4 ? 12 : 0), s + k * 0.3, v); if (i > 2) golpe(s, 0.5, 0.05 + i * 0.03, 90, 0.9, 'lowpass', 0.5); }); },
  amanecer: t => { const S = [[41, 60, 65, 69], [43, 62, 67, 71], [45, 64, 69, 72], [46, 62, 65, 70], [48, 64, 67, 72], [53, 65, 69, 77]]; S.forEach((c, i) => { const s = t + i * 2.4; caja(c[0], s, 0.1); for (let k = 0; k < 6; k++) caja(c[1 + k % 3] + (k > 2 ? 12 : 0), s + k * 0.4, 0.055); }); }
};
export function sfx(n) { if (!ac || !activo || ac.state !== 'running') return; F[n]?.(ac.currentTime + 0.005); }
