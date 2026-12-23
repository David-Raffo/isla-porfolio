<div align="center">

<img src="public/icono.svg" width="72" alt="">

# Isla

[English](README.md) · **Español**

**El portfolio de David Raffo, convertido en una isla en 3D que se recorre a pie.**
Anochece y las luces están apagadas. Cada edificio es un proyecto: entra, pruébalo y enciéndelo.

### [▶ Visita isla.raffo.dev](https://isla.raffo.dev)

![Three.js](https://img.shields.io/badge/Three.js-r188-000000?logo=threedotjs&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?logo=javascript&logoColor=black)
![WebGL2](https://img.shields.io/badge/WebGL-2-990000?logo=webgl&logoColor=white)
![esbuild](https://img.shields.io/badge/esbuild-0.28-FFCF00?logo=esbuild&logoColor=black)
![Docker](https://img.shields.io/badge/Docker-listo-2496ED?logo=docker&logoColor=white)
[![CI](https://github.com/David-Raffo/isla-porfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/David-Raffo/isla-porfolio/actions/workflows/ci.yml)
![Licencia](https://img.shields.io/badge/licencia-MIT-blue)

<img alt="La isla al anochecer" src="docs/capturas/portada.jpg" width="100%">

</div>

---

## Descripción general

Isla es un portfolio jugable. La isla es una maqueta de arquitecto hecha con láminas de madera apiladas, y cada edificio es un objeto gigante que representa un proyecto: una impresora 3D alta como una grúa, un cruce de diecinueve vías de tren, un cine al aire libre, un faro.

Cada proyecto se puede probar de dos maneras: con algo que hacer en la propia isla y con una demo interactiva, acompañada de su explicación, dentro de la ficha. También hay una versión completa sin 3D, con los mismos proyectos y las mismas demos.

## Funcionalidades

- **Doce proyectos y una casa.** Imprime una pieza, corta una vía, da mate pisando la casilla correcta, cambia el color de toda la isla o cruza un marco que hace desaparecer el fondo.
- **Doce demos interactivas**, compartidas por la isla y la versión sin 3D.
- **Un motivo para verlo todo.** Cada visita enciende una luz. Con las doce encendidas, el faro trae el amanecer.
- **Nueve escondites** que no salen en el mapa.
- **Versión sin 3D desde el primer momento.** Es el propio HTML de la página, así que funciona sin JavaScript, está pensada para lectores de pantalla y aparece sola cuando no hay WebGL.
- **Teclado y ratón, pantalla táctil o mando**, con los nombres de los botones de Xbox, PlayStation y Nintendo.
- **Mapa** para ir directo a cualquier proyecto.
- **Sonido sintetizado**: mar, música y efectos, con un botón de silencio siempre visible.
- **Respeta la opción de reducir movimiento.**

<table>
  <tr>
    <td width="50%"><img src="docs/capturas/raflix.jpg" alt="Raflix"><p align="center"><sub>Raflix: pausa la película para todos</sub></p></td>
    <td width="50%"><img src="docs/capturas/freerouter.jpg" alt="FreeRouter"><p align="center"><sub>FreeRouter: corta una vía y la petición llega por otra</sub></p></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/capturas/chessados.jpg" alt="Chessados"><p align="center"><sub>Chessados: mate en una sobre un tablero gigante</sub></p></td>
    <td width="50%"><img src="docs/capturas/quitafondos.jpg" alt="Quitafondos"><p align="center"><sub>Quitafondos: el fondo desaparece</sub></p></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/capturas/ficha.jpg" alt="Ficha de un proyecto"><p align="center"><sub>La ficha de un proyecto con su demo</sub></p></td>
    <td width="50%"><img src="docs/capturas/amanecer.jpg" alt="Amanecer"><p align="center"><sub>El amanecer, con las doce luces encendidas</sub></p></td>
  </tr>
</table>

## Controles

| Acción | Teclado y ratón | Táctil | Mando (Xbox) |
|---|---|---|---|
| Andar | <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd>, flechas o clic en el suelo | Pulgar izquierdo, o tocar el suelo | Stick izquierdo |
| Correr | <kbd>Mayús</kbd> | Arrastrar más lejos | Stick a fondo |
| Mirar | Arrastrar | Pulgar derecho | Stick derecho |
| Usar | <kbd>E</kbd> | Botón | A |
| Abrir la ficha | <kbd>F</kbd> | Botón | X |
| Saltar | <kbd>Espacio</kbd> | | B |
| Mapa | <kbd>M</kbd> | Botón | Y |

<img src="docs/capturas/movil.jpg" alt="La isla en un móvil" width="100%">

## Cómo funciona

**Todo el 3D es código.** No hay modelos 3D. El relieve es una función de altura cortada en curvas de nivel con *marching squares*, y cada nivel se extruye como una lámina de madera. Los edificios, los árboles y el personaje se construyen con las mismas láminas, discos y cajas redondeadas, fusionados por material.

**Carga progresiva.** La página llega como HTML con todo el contenido. El mundo 3D se carga después, en su propio archivo, y se monta en pantalla lámina a lámina mientras el título y el enlace a la versión sin 3D ya se pueden usar.

**Calidad que se adapta.** El nivel inicial depende del dispositivo. Si bajan los fotogramas, se reduce primero la resolución y después los efectos. Las sombras solo se recalculan cuando algo se mueve.

**Una sola fuente de datos.** Las fichas, la versión sin 3D, el mapa, los datos estructurados y los carteles salen de `src/datos/proyectos.js`.

**Probado jugando.** `tests/recorrido.mjs` recorre la isla entera en un navegador real con teclado, pantalla táctil o mando: llega a cada edificio, lo usa, abre su ficha y alcanza el amanecer. `tests/demos.mjs` juega las doce demos y comprueba las posiciones de ajedrez.

## Empezar

```bash
git clone https://github.com/David-Raffo/isla-porfolio.git
cd isla-porfolio
cp .env.example .env
docker compose up -d --build
```

Abre <http://localhost:8080>.

Sin Docker, con Node.js 22 o superior:

```bash
npm install
npm run dev
```

| Variable | Por defecto | Descripción |
|---|---|---|
| `BIND` | `127.0.0.1` | Interfaz en la que se publica el contenedor. |
| `PORT` | `8080` | Puerto publicado. |
| `SITE_URL` | `http://localhost:8080` | Dirección pública, para la URL canónica, el mapa del sitio y la imagen al compartir. |

El contenedor solo sirve archivos estáticos, corre sin root y con el sistema de archivos en solo lectura, y está pensado para ir detrás de un proxy inverso con TLS.

## Añadir un proyecto

1. Añade su entrada en `src/datos/proyectos.js`: textos, color, posición en la isla, tecnologías y capturas.
2. Crea su edificio en `src/mundo/edificios/<id>.js` y regístralo en `src/mundo/edificios/index.js`.
3. Crea su demo en `src/demos/<id>.js` y regístrala en `src/demos/index.js`.

La ficha, la versión sin 3D, el mapa, su luz y los datos estructurados se actualizan solos.

## Pruebas

```bash
npx playwright install chromium
npm test
npm run test:recorrido
npm run test:movil
npm run test:mando
npm run test:pestana
npm run test:calidad
npm run test:escondites
npm run test:caminos
npm run test:final
```

## Estructura del proyecto

```
isla-porfolio/
├── src/
│   ├── datos/          # Proyectos, datos personales y escondites
│   ├── mundo/          # Relieve, mar, cielo, motor y personaje
│   │   └── edificios/  # Un archivo por edificio
│   ├── demos/          # Una demo interactiva por proyecto
│   ├── juego.js        # Movimiento, cámara, luces y amanecer
│   ├── controles.js    # Teclado, ratón, táctil y mando
│   ├── sonido.js       # Música y efectos sintetizados
│   ├── entrada.js      # Interfaz, fichas y mapa
│   └── estilo.css
├── public/             # Tipografías, capturas e iconos
├── scripts/            # Compilación, plantilla de la página e imágenes
├── tests/
├── nginx.conf
├── Dockerfile
└── docker-compose.yml
```

## Contribuir

Lee [CONTRIBUTING.md](CONTRIBUTING.md) antes de abrir un pull request y avisa de los problemas de seguridad como se explica en [SECURITY.md](SECURITY.md). Las notas de cada versión están en [CHANGELOG.md](CHANGELOG.md).

## Licencia

Código publicado con la [licencia MIT](LICENSE). El retrato, los textos personales y las capturas de los proyectos no están incluidos en ella.
Incluye [Three.js](https://github.com/mrdoob/three.js) (MIT) y las tipografías Big Shoulders Stencil y Atkinson Hyperlegible, con las licencias que hay en `public/fuentes`. Los datos de Pokémon vienen de [PokéAPI](https://pokeapi.co/). Pokémon y sus personajes son marcas de sus propietarios.

<div align="center"><sub>Hecho por <a href="https://github.com/David-Raffo">David Raffo</a></sub></div>
