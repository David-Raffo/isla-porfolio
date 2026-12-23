<div align="center">

<img src="public/icono.svg" width="72" alt="">

# Isla

**English** · [Español](README.es.md)

**The portfolio of David Raffo, as a 3D island you can walk around.**
Night is falling and the lights are out. Every building is a project: go in, try it and light it up.

### [▶ Visit isla.raffo.dev](https://isla.raffo.dev)

![Three.js](https://img.shields.io/badge/Three.js-r188-000000?logo=threedotjs&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?logo=javascript&logoColor=black)
![WebGL2](https://img.shields.io/badge/WebGL-2-990000?logo=webgl&logoColor=white)
![esbuild](https://img.shields.io/badge/esbuild-0.28-FFCF00?logo=esbuild&logoColor=black)
![Docker](https://img.shields.io/badge/Docker-ready-2496ED?logo=docker&logoColor=white)
[![CI](https://github.com/David-Raffo/isla-porfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/David-Raffo/isla-porfolio/actions/workflows/ci.yml)
![License](https://img.shields.io/badge/license-MIT-blue)

<img alt="The island at dusk" src="docs/capturas/portada.jpg" width="100%">

</div>

---

## Overview

Isla is a playable portfolio. The island is an architect's scale model made of stacked plywood sheets, and each building is an oversized object that stands for one project: a 3D printer as tall as a crane, a railway junction with nineteen tracks, an open-air cinema, a lighthouse.

Each project can be tried in two ways: something to do on the island itself, and an interactive demo with a full explanation inside its card. There is also a complete version without 3D, with the same projects and the same demos.

> The site is in Spanish.

## Features

- **Twelve projects and a house.** Print a part, cut a railway track, deliver checkmate by standing on the right square, recolour the whole island or walk through a frame that removes the background.
- **Twelve interactive demos**, shared by the island and the plain version.
- **A reason to see everything.** Each visit lights a lamp. With all twelve lit, the lighthouse brings the sunrise.
- **Nine hiding places** that are not on the map.
- **Plain version from the first moment.** It is the HTML of the page, so it works without JavaScript, suits screen readers and shows up by itself when WebGL is not available.
- **Keyboard and mouse, touch or gamepad**, with on-screen button names for Xbox, PlayStation and Nintendo.
- **Map** to jump straight to any project.
- **Synthesised sound**: sea, music and effects, with a visible mute button.
- **Respects reduced motion.**

<table>
  <tr>
    <td width="50%"><img src="docs/capturas/raflix.jpg" alt="Raflix"><p align="center"><sub>Raflix: pause the film for everyone</sub></p></td>
    <td width="50%"><img src="docs/capturas/freerouter.jpg" alt="FreeRouter"><p align="center"><sub>FreeRouter: cut a track and the request takes another one</sub></p></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/capturas/chessados.jpg" alt="Chessados"><p align="center"><sub>Chessados: mate in one on a giant board</sub></p></td>
    <td width="50%"><img src="docs/capturas/quitafondos.jpg" alt="Quitafondos"><p align="center"><sub>Quitafondos: the background is gone</sub></p></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/capturas/ficha.jpg" alt="Project card"><p align="center"><sub>A project card with its demo</sub></p></td>
    <td width="50%"><img src="docs/capturas/amanecer.jpg" alt="Sunrise"><p align="center"><sub>Sunrise, with the twelve lights on</sub></p></td>
  </tr>
</table>

## Controls

| Action | Keyboard and mouse | Touch | Gamepad (Xbox) |
|---|---|---|---|
| Walk | <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd>, arrows or click on the ground | Left thumb, or tap the ground | Left stick |
| Run | <kbd>Shift</kbd> | Push further | Push further |
| Look | Drag | Right thumb | Right stick |
| Use | <kbd>E</kbd> | Button | A |
| Open the card | <kbd>F</kbd> | Button | X |
| Jump | <kbd>Space</kbd> | | B |
| Map | <kbd>M</kbd> | Button | Y |

<img src="docs/capturas/movil.jpg" alt="The island on a phone" width="100%">

## How it works

**Everything 3D is code.** There are no 3D models. The relief is a height function cut into contour lines with marching squares, and each level is extruded as a plywood sheet. Buildings, trees and characters are made of the same sheets, discs and rounded boxes, merged by material.

**Progressive loading.** The page arrives as plain HTML with all the content. The 3D world loads afterwards in its own file and builds itself on screen, sheet by sheet, while the title and the link to the plain version are already usable.

**Quality that adapts.** The starting level depends on the device. If the frame rate drops, resolution goes down first and effects second. Shadows are only recalculated when something moves.

**One source of data.** Cards, plain version, map, structured data and signs all come from `src/datos/proyectos.js`.

**Tested by playing.** `tests/recorrido.mjs` walks the whole island in a real browser with keyboard, touch or gamepad: it reaches every building, uses it, opens its card and gets to the sunrise. `tests/demos.mjs` plays the twelve demos and checks the chess positions.

## Getting started

```bash
git clone https://github.com/David-Raffo/isla-porfolio.git
cd isla-porfolio
cp .env.example .env
docker compose up -d --build
```

Open <http://localhost:8080>.

Without Docker, with Node.js 22 or later:

```bash
npm install
npm run dev
```

| Variable | Default | Description |
|---|---|---|
| `BIND` | `127.0.0.1` | Interface the container is published on. |
| `PORT` | `8080` | Published port. |
| `SITE_URL` | `http://localhost:8080` | Public address, used in the canonical URL, the sitemap and the sharing image. |

The container only serves static files, runs without root on a read-only filesystem, and is meant to sit behind a reverse proxy with TLS.

## Adding a project

1. Add its entry to `src/datos/proyectos.js`: texts, colour, position on the island, technologies and screenshots.
2. Create its building in `src/mundo/edificios/<id>.js` and register it in `src/mundo/edificios/index.js`.
3. Create its demo in `src/demos/<id>.js` and register it in `src/demos/index.js`.

Card, plain version, map, lamp and structured data update by themselves.

## Tests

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

## Project structure

```
isla-porfolio/
├── src/
│   ├── datos/          # Projects, personal details and hiding places
│   ├── mundo/          # Relief, sea, sky, engine and character
│   │   └── edificios/  # One file per building
│   ├── demos/          # One interactive demo per project
│   ├── juego.js        # Movement, camera, lights and sunrise
│   ├── controles.js    # Keyboard, mouse, touch and gamepad
│   ├── sonido.js       # Synthesised music and effects
│   ├── entrada.js      # Interface, cards and map
│   └── estilo.css
├── public/             # Fonts, screenshots and icons
├── scripts/            # Build, page template and images
├── tests/
├── nginx.conf
├── Dockerfile
└── docker-compose.yml
```

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request and report security problems as described in [SECURITY.md](SECURITY.md). Release notes are in [CHANGELOG.md](CHANGELOG.md).

## License

Code released under the [MIT license](LICENSE). The portrait, the personal texts and the project screenshots are not covered by it.
Includes [Three.js](https://github.com/mrdoob/three.js) (MIT) and the Big Shoulders Stencil and Atkinson Hyperlegible typefaces, under the licenses in `public/fuentes`. Pokémon data comes from [PokéAPI](https://pokeapi.co/). Pokémon and its characters are trademarks of their owners.

<div align="center"><sub>Made by <a href="https://github.com/David-Raffo">David Raffo</a></sub></div>
