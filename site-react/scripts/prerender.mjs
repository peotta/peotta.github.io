// Injeta o HTML renderizado no build (src/prerender.jsx, compilado em dist-ssr/) nas páginas de dist/.
// Roda depois de "vite build" e "vite build --ssr", e antes de scripts/publish.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const dist = path.resolve(here, '..', 'dist');
const ssr = path.resolve(here, '..', 'dist-ssr', 'prerender.js');

const { render, pages, dadosEstruturados } = await import(pathToFileURL(ssr).href);
// <div id="root"></div>, com ou sem atributos (ex.: data-pagina).
const MARK = /<div id="root"([^>]*)><\/div>/;

for (const page of pages) {
  const file = path.join(dist, page);
  const html = fs.readFileSync(file, 'utf8');
  if (!MARK.test(html)) {
    console.error(`${page}: <div id="root"> vazio não encontrado.`);
    process.exit(1);
  }
  const conteudo = render(page);
  const dados = dadosEstruturados(page);
  const cabeca = dados ? html.replace('</head>', () => `  <script type="application/ld+json">${dados}</script>\n  </head>`) : html;
  fs.writeFileSync(file, cabeca.replace(MARK, (_, attrs) => `<div id="root"${attrs}>${conteudo}</div>`));
}

fs.rmSync(path.dirname(ssr), { recursive: true, force: true });
console.log(`pré-renderizado: ${pages.join(', ')}`);
