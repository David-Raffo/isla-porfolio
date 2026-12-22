import { h, boton, grupo, estado, nota } from './base.js';
import { POKES } from '../dibujos.js';
const RONDAS = [['Velocidad', 'vel'], ['Ataque Especial', 'esp'], ['PS', 'ps']];
export default function (caja) {
  let r = 0, pts = 0, ord, visto = false; const L = h('ol', { clase: 'orden' }), t = h('p', { clase: 'pregunta' }), e = estado(), ok = boton('Comprobar', () => comprueba(), { clase: 'fuerte' }), val = i => POKES[i][3][RONDAS[r][1]];
  function nueva() { visto = false; ord = [0, 1, 2, 3, 4, 5]; for (let i = 5; i; i--) { const j = Math.random() * (i + 1) | 0; [ord[i], ord[j]] = [ord[j], ord[i]]; } t.textContent = `Ordénalos por ${RONDAS[r][0]}, de mayor a menor`; ok.textContent = 'Comprobar'; e.textContent = `Ronda ${r + 1} de 3. Llevas ${pts} puntos.`; pinta(); }
  function mueve(k, d) { const j = k + d; if (visto || j < 0 || j > 5) return; [ord[k], ord[j]] = [ord[j], ord[k]]; pinta(); L.children[j].querySelector(d < 0 ? '.sube' : '.baja')?.focus(); }
  function pinta() { const B = ord.slice().sort((a, b) => val(b) - val(a)); L.replaceChildren(...ord.map((b, k) => { const [n, c, tipo] = POKES[b]; return h('li', { clase: visto ? (val(b) === val(B[k]) ? 'bien' : 'mal') : '' }, h('i', { estilo: `background:${c}` }), h('span', {}, n, h('small', {}, tipo)), visto ? h('b', {}, String(val(b))) : null, visto ? null : boton('↑', () => mueve(k, -1), { clase: 'sube', 'aria-label': `Subir a ${n}`, disabled: k === 0 }), visto ? null : boton('↓', () => mueve(k, 1), { clase: 'baja', 'aria-label': `Bajar a ${n}`, disabled: k === 5 })); })); }
  function comprueba() { if (visto) { r = (r + 1) % 3; if (!r) pts = 0; nueva(); return; } visto = true; const B = ord.slice().sort((a, b) => val(b) - val(a)), n = ord.filter((b, k) => b === B[k]).length, g = n === 6 ? 10 : n; pts += g; pinta(); e.textContent = n === 6 ? 'Orden perfecto: 10 puntos.' : `${n} en su sitio: ${n} ${n === 1 ? 'punto' : 'puntos'}.`; ok.textContent = r === 2 ? `Otra partida (has hecho ${pts} de 30)` : 'Siguiente ronda'; }
  caja.append(t, L, grupo('Acciones', ok), e, nota('Las cifras son las reales. En el juego completo salen Pokémon de todas las generaciones.')); nueva();
}
