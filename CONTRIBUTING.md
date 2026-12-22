# Contributing

Thanks for your interest in improving Isla.

## Development setup

```bash
git clone https://github.com/David-Raffo/isla-porfolio.git
cd isla-porfolio
npm install
npm run dev
```

Open <http://localhost:8080>. Run `npm run build` again after each change and reload the page.

## Before opening a pull request

```bash
npx playwright install chromium
npm test
npm run test:recorrido
```

Run `npm run test:movil` or `npm run test:mando` as well if you change the controls.

- Keep pull requests focused on a single change.
- The island and the plain version share texts and demos: check both.
- Site text is written in Spanish.
- Describe what changed and how you tested it.

## Reporting bugs

Open an issue using the bug report template and include the browser, the graphics card and the place on the island where it happened.
