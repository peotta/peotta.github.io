// Injeta o HTML renderizado no build (src/prerender.jsx, compilado em dist-ssr/) nas páginas de dist/.
// Roda depois de "vite build" e "vite build --ssr", e antes de scripts/publish.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const dist = path.resolve(here, '..', 'dist');
const ssr = path.resolve(here, '..', 'dist-ssr', 'prerender.js');

const { render, pages } = await import(pathToFileURL(ssr).href);
const MARK = '<div id="root"></div>';

for (const page of pages) {
  const file = path.join(dist, page);
  const html = fs.readFileSync(file, 'utf8');
  if (!html.includes(MARK)) {
    console.error(`${page}: marcador ${MARK} não encontrado.`);
    process.exit(1);
  }
  fs.writeFileSync(file, html.replace(MARK, `<div id="root">${render(page)}</div>`));
}

fs.rmSync(path.dirname(ssr), { recursive: true, force: true });
console.log(`pré-renderizado: ${pages.join(', ')}`);
