import proyectos from '../src/datos/proyectos.js';
import yo from '../src/datos/yo.js';
import medidas from '../src/datos/capturas.js';

const x = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const I = {
  mapa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4 3 6.5v13L9 17l6 3 6-2.5v-13L15 7zM9 4v13M15 7v13"/></svg>',
  son: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.500v-13L7.500 9.500z"/><path class="onda" d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/><path class="tacha" d="m15.500 9.500 5 5m0-5-5 5"/></svg>',
  texto: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5h14M5 10h14M5 15h9M5 20h6"/></svg>',
  isla: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17c2-3 5-4 9-4s7 1 9 4M10 13V5h4v8M8.500 5h7L12 2zM2 20.500h20"/></svg>',
  cerrar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>',
  codigo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8.500 7-5 5 5 5M15.500 7l5 5-5 5"/></svg>'
};
const ficha = p => `<article class="proyecto" id="${p.id}" style="--c:${p.color}">
<header><h3>${x(p.nombre)}</h3><p class="frase">${x(p.frase)}</p></header>
<div class="cuerpo">
<p class="intro">${x(p.que)}</p>
<section class="demo"><h4>Pruébalo</h4><div class="juguete" data-demo="${p.id}"><p class="nota">La demostración necesita JavaScript. Más abajo se explica cómo funciona.</p></div></section>
<div class="texto">
<section><h4>Qué problema resuelve</h4><p>${x(p.problema)}</p></section>
<section><h4>Cómo funciona</h4><ol class="como">${p.como.map(([a, b]) => `<li><b>${x(a)}</b> ${x(b)}</li>`).join('')}</ol></section>
${p.datos ? `<section class="datos"><h4>En números</h4><dl>${p.datos.map(([a, b]) => `<div><dt>${x(b)}</dt><dd>${x(a)}</dd></div>`).join('')}</dl></section>` : ''}
<section><h4>Mi papel</h4><p>${x(p.papel)}</p></section>
<section><h4>Hecho con</h4><ul class="tecno">${p.tecnologias.map(t => `<li>${x(t)}</li>`).join('')}</ul></section>
${p.codigo ? `<p class="acciones"><a class="btn codigo" href="${p.codigo}" target="_blank" rel="noopener">${I.codigo}Ver código</a></p>` : ''}
</div>
${p.capturas.length ? `<section class="capturas"><h4>Así se ve</h4><div>${p.capturas.map(([f, t]) => `<figure><button type="button" data-grande="capturas/${f}.webp" aria-label="Ampliar: ${x(t)}"><img src="capturas/${f}-p.webp" width="${medidas[f][0]}" height="${medidas[f][1]}" alt="${x(t)}" loading="lazy" decoding="async"></button><figcaption>${x(t)}</figcaption></figure>`).join('')}</div></section>` : ''}
</div></article>`;
const JUEGO = 'https://wrench-games.itch.io/wrench-towers';
const contacto = () => `<ul class="contacto">${yo.contacto.map(c => `<li><a class="btn" href="${c.url}"${c.url.startsWith('http') ? ' target="_blank" rel="noopener me"' : ''}><span>${c.nombre}</span>${x(c.texto)}</a></li>`).join('')}</ul>`;

export function pagina({ url, css, js, cabeza = '', uno = false }) {
  const titulo = `${yo.nombre} · ${yo.oficio}`, des = 'Desarrollo agentes de IA. Este es mi portfolio: una isla en 3D donde cada edificio es un proyecto que puedes probar. También tiene versión sin 3D.';
  const ld = { '@context': 'https://schema.org', '@graph': [{ '@type': 'Person', '@id': url + '#yo', name: yo.completo, image: url + 'david-raffo.webp', alternateName: yo.nombre, jobTitle: yo.oficio, url, email: yo.contacto[0].url, address: { '@type': 'PostalAddress', addressLocality: 'Sevilla', addressCountry: 'ES' }, sameAs: yo.contacto.slice(1).map(c => c.url) }, { '@type': 'WebSite', url, name: titulo, inLanguage: 'es-ES', author: { '@id': url + '#yo' } }, { '@type': 'ItemList', name: 'Proyectos', itemListElement: proyectos.map((p, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'CreativeWork', name: p.nombre, description: p.frase, url: url + '#' + p.id, creator: { '@id': url + '#yo' } } })) }] };
  return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${titulo}</title>
<meta name="description" content="${des}">
<meta name="author" content="${yo.nombre}">
<meta name="theme-color" content="#152453">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website"><meta property="og:locale" content="es_ES"><meta property="og:url" content="${url}"><meta property="og:title" content="${titulo}"><meta property="og:description" content="${des}"><meta property="og:image" content="${url}portada.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Una isla de madera al anochecer, con un faro, un cine y una impresora 3D gigantes">
<meta name="twitter:card" content="summary_large_image">
${uno ? '' : `<link rel="icon" href="icono.svg" type="image/svg+xml"><link rel="icon" href="icono-192.png" sizes="192x192" type="image/png"><link rel="apple-touch-icon" href="icono-180.png"><link rel="manifest" href="manifest.webmanifest">
<link rel="preload" href="fuentes/big-shoulders-stencil-display-latin-800-normal.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="fuentes/atkinson-hyperlegible-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>`}
<style>${css}</style>
<script>(function(){var d=document.documentElement,q=new URLSearchParams(location.search),g=null;d.classList.add('js');try{g=localStorage.getItem('isla-vista')}catch(e){}var s=q.has('simple')||g==='simple'&&!q.has('3d');if(!s){try{var c=document.createElement('canvas').getContext('webgl2');if(c){var e=c.getExtension('WEBGL_lose_context');e&&e.loseContext();d.classList.add('tres')}else d.classList.add('sinwebgl')}catch(e){d.classList.add('sinwebgl')}}})()</script>
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
${cabeza}
</head>
<body>
<a class="salta" href="#proyectos" data-simple>Ir a la versión sin 3D</a>
<div id="escena" hidden>
<canvas id="mundo" role="img" aria-label="Isla en 3D con un edificio por proyecto"></canvas>
<div id="portada"><div class="pp">
<p class="titulo" role="heading" aria-level="1">${yo.nombre}</p>
<p class="oficio">${yo.oficio}</p>
<p class="lema">${x(yo.lema)}</p>
<p class="que">${x(yo.historia)}</p>
<div class="fila"><button type="button" id="entra" class="btn fuerte" disabled><i></i><span>Montando la isla…</span></button><button type="button" class="btn liso" data-simple>Verlo sin 3D</button></div>
<p class="ayuda" id="como"></p>
</div></div>
<div id="hud" hidden>
<div class="arriba"><button type="button" id="quien" aria-label="Quién es ${yo.nombre}"><b>${yo.nombre}</b><span>${yo.oficio}</span></button><div class="luces" id="luces" role="img"></div></div>
<nav class="botones" aria-label="Opciones"><button type="button" id="bmapa">${I.mapa}<span>Mapa</span></button><button type="button" id="bson" aria-pressed="true">${I.son}<span>Sonido</span></button><button type="button" id="bsim" data-simple>${I.texto}<span>Sin 3D</span></button></nav>
<div id="avisos"><p id="dice" role="status" aria-live="polite"></p><p id="pista"></p></div><div id="abajo"><div id="accion"></div></div>
<div id="palanca" aria-hidden="true"><i></i></div>
</div>
<div id="telon" aria-hidden="true"></div>
<div id="giro" role="dialog" aria-labelledby="gt" hidden><svg viewBox="0 0 80 80" aria-hidden="true"><rect x="27" y="10" width="26" height="46" rx="5"/><path d="M14 46a28 28 0 0 0 28 24M42 64v6h-6M66 34A28 28 0 0 0 38 10"/></svg><p id="gt" tabindex="-1">Gira el móvil. En horizontal, la isla se ve y se recorre mucho mejor.</p><p class="nota" id="gn">Si la pantalla no gira, desactiva el bloqueo de rotación del móvil.</p><button type="button" class="btn fuerte" id="gira">Jugar en horizontal</button><button type="button" class="btn liso" id="vert">Seguir en vertical</button></div>
<div id="peli" hidden><button type="button" id="saltar">Saltar</button></div>
</div>
<main id="simple">
<header class="cabecera"><div class="dentro">
<div class="yo"><h1>${yo.nombre}</h1><p class="oficio">${yo.oficio}</p><p class="lema">${x(yo.lema)}</p><p class="fila"><a class="btn fuerte" href="#contacto">Escríbeme</a><button type="button" class="btn liso" id="aisla">${I.isla}<span>Recorrer la isla en 3D</span></button></p><p class="aviso" id="aviso3d" hidden></p></div>
<img src="isla.webp" width="1200" height="800" alt="La isla de este portfolio al anochecer: un faro, un cine, una impresora 3D y un tablero de ajedrez gigantes" fetchpriority="high">
</div></header>
<nav class="indice" aria-label="Proyectos"><ul>${proyectos.map(p => `<li><a href="#${p.id}" style="--c:${p.color}">${x(p.nombre)}</a></li>`).join('')}<li><a href="#yo">Quién soy</a></li></ul></nav>
<section id="proyectos" tabindex="-1"><h2>Proyectos</h2>
${proyectos.map(ficha).join('\n')}
</section>
<section id="yo" class="sobre"><h2>Quién soy</h2><div class="cuerpo"><img class="retrato" src="david-raffo.webp" width="362" height="362" alt="Retrato de ${yo.nombre}" loading="lazy" decoding="async">${yo.sobre.map(p => `<p>${x(p)}</p>`).join('')}<p>${x(yo.lugar)}.</p><h3 id="contacto">Cómo escribirme</h3>${contacto()}</div></section>
<footer><p>Diseñado y desarrollado por ${yo.completo}.</p></footer>
</main>
<section id="ficha" class="panel" role="dialog" aria-labelledby="ft" hidden><header><div><h2 id="ft" tabindex="-1"></h2><p class="frase"></p></div><button type="button" class="cerrar" aria-label="Cerrar">${I.cerrar}</button></header><div class="rollo"></div><footer><button type="button" data-ant></button><button type="button" data-sig></button></footer></section>
<section id="mapa" class="panel" role="dialog" aria-labelledby="mt" hidden><header><h2 id="mt" tabindex="-1">Mapa de la isla</h2><button type="button" class="cerrar" aria-label="Cerrar">${I.cerrar}</button></header><div class="rollo"><div class="plano" id="plano"></div><div class="lado"><p class="cuenta" id="cuenta"></p><ul id="lista"></ul><div class="ajustes" id="ajustes"></div></div></div></section>
<section id="carta" class="panel" role="dialog" aria-labelledby="ct" hidden><header><h2 id="ct" tabindex="-1"></h2><button type="button" class="cerrar" aria-label="Cerrar">${I.cerrar}</button></header><div class="rollo"></div></section>
<section id="epilogo" class="panel" role="dialog" aria-labelledby="et" hidden><div class="rollo"><div class="sesion">
<h2 id="et" tabindex="-1"><img data-f="final/logo.webp" width="892" height="118" alt="Wrench Towers"></h2>
<a class="partida" href="${JUEGO}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"><img data-f="final/partida.webp" width="800" height="450" alt=""></a>
<p class="logro">Doce luces y nueve escondites. Has encontrado todo lo que hay en la isla, y te queda un último secreto: también hago videojuegos.</p>
<p>Wrench Towers es mi tower defense en pixel art. Aquí no compras torres nuevas: mejoras y mueves las que ya tienes para frenar cada oleada. Está en beta y se juega en el navegador.</p>
<div class="fila"><a class="btn fuerte" data-primero href="${JUEGO}" target="_blank" rel="noopener">Jugar a Wrench Towers</a><button type="button" class="btn" id="seguir">Volver a la isla</button></div>
</div></div></section>
<dialog id="visor" aria-label="Captura ampliada"><button type="button" class="cerrar" aria-label="Cerrar">${I.cerrar}</button><img alt=""><p></p></dialog>
${js}
</body>
</html>`;
}
