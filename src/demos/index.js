import formalo from './formalo.js';
import freerouter from './freerouter.js';
import contextchatbot from './contextchatbot.js';
import chessados from './chessados.js';
import raflix from './raflix.js';
import videotools from './videotools.js';
import quitafondos from './quitafondos.js';
import albor from './albor.js';
import quevemos from './quevemos.js';
import aprende from './aprende.js';
import pokemon from './pokemon.js';
import webs from './webs.js';

const D = { formalo, freerouter, contextchatbot, chessados, raflix, videotools, quitafondos, albor, quevemos, aprende, pokemon, webs };
export function monta(caja) { if (caja.dataset.lista) return; caja.dataset.lista = '1'; caja.replaceChildren(); D[caja.dataset.demo]?.(caja); }
