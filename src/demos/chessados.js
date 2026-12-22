import { boton, grupo, estado, nota, espera } from './base.js';
import { tablero, lee } from './ajedrez.js';
export const RETOS = [
  { fen: '6k1/5ppp/8/8/8/2q5/PP3PPP/3R2K1 w - - 0 1', de: 'd1', a: 'd8', tema: 'Mate del pasillo', bien: 'Los tres peones encierran a su propio rey.' },
  { fen: '6rk/6pp/8/4N3/8/8/6PP/6K1 w - - 0 1', de: 'e5', a: 'f7', tema: 'Mate de la coz', bien: 'El caballo salta y el rey no puede ni moverse, rodeado de los suyos.' },
  { fen: '1r4k1/5p1p/5QpB/8/8/8/5PPP/6K1 w - - 0 1', de: 'f6', a: 'g7', tema: 'Dama y alfil', bien: 'La dama se planta delante y el alfil la protege.' }
];
export default function (caja) {
  let n = 0, fallos = 0; const e = estado(), sig = boton('Siguiente', () => { n = (n + 1) % 3; pon(); }, { hidden: true, clase: 'fuerte' }), pista = boton('Una pista', () => { e.textContent = `Mira la pieza de ${RETOS[n].de}. Tema: ${RETOS[n].tema.toLowerCase()}.`; });
  const b = tablero(async (de, a) => { const R = RETOS[n]; b.activo(false); b.mueve(de, a); if (de === R.de && a === R.a) { e.textContent = `¡Mate! ${R.bien} ${fallos ? 'Como ha costado, volverá a salir mañana.' : 'A la primera: tema dominado.'}`; sig.hidden = false; pista.hidden = true; sig.textContent = n === 2 ? 'Empezar otra vez' : 'Siguiente'; } else { fallos++; e.textContent = 'Así el rey se escapa. Prueba otra vez.'; await espera(900); b.pon(lee(R.fen)); b.activo(true); } });
  function pon() { fallos = 0; b.pon(lee(RETOS[n].fen)); b.activo(true); sig.hidden = true; pista.hidden = false; e.textContent = `Reto ${n + 1} de 3. Juegan blancas: mate en una. Toca una pieza y luego su casilla.`; }
  caja.append(b.caja, e, grupo('Acciones', sig, pista), nota('Tres retos de muestra. La aplicación tiene un millón y elige los que más falta te hacen.')); pon();
}
