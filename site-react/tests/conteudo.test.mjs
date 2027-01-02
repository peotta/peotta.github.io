// Verificacoes sobre os arquivos gerados e os dados do portal. Nao precisa de navegador.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PAGES } from '../scripts/paginas.mjs';
import { publications, toBibtex } from '../src/publicacoes.js';
import { LANGS, strings } from '../src/i18n.js';
import { QUESTOES } from '../src/guias/curso-linux/avaliacoes.js';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const ler = (p) => fs.readFileSync(path.join(raiz, p), 'utf8');
// Caminhos servidos por outros repositorios: nao existem aqui.
const OUTROS_SITES = [
  '/Simul-Net', '/CryptoNet', '/engenharias-iv', '/ravens', '/PTR', '/topicos', '/PGA0009', '/PPEE2017', '/PPCA0049',
];
const semCodigo = (html) => html.replace(/<(script|style|pre)\b[\s\S]*?<\/\1>/gi, (m) => m.match(/^<[^>]*>/)[0]);

test('cada pagina tem titulo, descricao, endereco canonico e imagens com texto alternativo', () => {
  const falhas = [];
  for (const pagina of PAGES) {
    const html = ler(pagina);
    const titulo = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '';
    if (!titulo.includes('Laerte Peotta')) falhas.push(`${pagina}: titulo "${titulo}"`);
    if (!/<meta[^>]+name="description"/.test(html)) falhas.push(`${pagina}: sem meta description`);
    if (!/<link[^>]+rel="canonical"/.test(html)) falhas.push(`${pagina}: sem canonical`);
    for (const img of semCodigo(html).match(/<img\b[^>]*>/g) ?? []) {
      if (!/\salt=/.test(img)) falhas.push(`${pagina}: imagem sem alt ${img.slice(0, 80)}`);
    }
  }
  assert.deepEqual(falhas, []);
});

test('os links e arquivos internos existem', () => {
  const falhas = new Set();
  for (const pagina of [...PAGES, '404.html', 'guias/dht22.html']) {
    for (const [, alvo] of semCodigo(ler(pagina)).matchAll(/\s(?:href|src)="([^"]*)"/g)) {
      const url = new URL(alvo.replaceAll('&amp;', '&'), `https://peotta.github.io/${pagina}`);
      if (url.host !== 'peotta.github.io') continue;
      if (OUTROS_SITES.some((s) => url.pathname === s || url.pathname.startsWith(`${s}/`))) continue;
      let arquivo = decodeURIComponent(url.pathname).slice(1);
      if (arquivo === '' || arquivo.endsWith('/')) arquivo += 'index.html';
      if (!fs.existsSync(path.join(raiz, arquivo))) falhas.add(`${pagina}: ${alvo}`);
    }
  }
  assert.deepEqual([...falhas], []);
});

test('o sitemap lista todas as paginas geradas', () => {
  const mapa = ler('sitemap.xml');
  const faltam = PAGES.filter((p) => !mapa.includes(`<loc>https://peotta.github.io/${p === 'index.html' ? '' : p}</loc>`));
  assert.deepEqual(faltam, []);
});

test('as chaves BibTeX sao unicas', () => {
  const chaves = publications.map((p) => toBibtex(p).match(/\{([^,]+),/)[1]);
  assert.deepEqual(chaves.filter((c, i) => chaves.indexOf(c) !== i), []);
});

test('portugues, ingles e espanhol tem as mesmas chaves', () => {
  const chaves = (o, prefixo = '') =>
    Object.entries(o).flatMap(([k, v]) => (v && typeof v === 'object' ? chaves(v, `${prefixo}${k}.`) : [prefixo + k]));
  const pt = chaves(strings.pt).sort();
  for (const { code, id } of LANGS) assert.deepEqual(chaves(strings[code ?? id]).sort(), pt, code ?? id);
});

test('cada questao do curso Linux tem enunciado, alternativas distintas e resposta valida', () => {
  for (const [modulo, questoes] of Object.entries(QUESTOES)) {
    assert.equal(questoes.length, 10, modulo);
    questoes.forEach(([enunciado, alternativas, certa], i) => {
      assert.ok(enunciado, `${modulo}/${i + 1}`);
      assert.equal(new Set(alternativas).size, alternativas.length, `${modulo}/${i + 1}: alternativa repetida`);
      assert.ok(Number.isInteger(certa) && certa >= 0 && certa < alternativas.length, `${modulo}/${i + 1}`);
    });
  }
});

test('o codigo-fonte nao usa travessao', () => {
  const andar = (d) =>
    fs.readdirSync(path.join(raiz, d), { withFileTypes: true }).flatMap((e) =>
      e.isDirectory() ? andar(`${d}/${e.name}`) : /\.(jsx?|mjs|css|html)$/.test(e.name) ? [`${d}/${e.name}`] : [],
    );
  const travessao = new RegExp('[\\u2013\\u2014]');
  assert.deepEqual(andar('site-react/src').filter((f) => travessao.test(ler(f))), []);
});
