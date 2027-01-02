// Abre o portal no Chrome sem janela: paginas, busca e avaliacao do curso.
import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import { PAGES } from '../scripts/paginas.mjs';
import { QUESTOES } from '../src/guias/curso-linux/avaliacoes.js';
import { abrirNavegador, esperar } from './navegador.mjs';

let nav;
before(async () => (nav = await abrirNavegador()));
after(async () => nav?.fechar());

for (const largura of [360, 1280]) {
  test(`as paginas abrem sem erros e sem estouro em ${largura} px`, async () => {
    await nav.tela(largura);
    const falhas = [];
    for (const pagina of PAGES) {
      await nav.abrir(pagina);
      const { estouro, rodape } = await nav.avaliar(`({
        estouro: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        rodape: document.querySelector('footer.site-footer')?.textContent.includes('Laerte Peotta') ?? false,
      })`);
      if (estouro > 0) falhas.push(`${pagina}: ${estouro} px de estouro`);
      if (!rodape) falhas.push(`${pagina}: sem rodape`);
      falhas.push(...nav.erros.map((e) => `${pagina}: ${e.split('\n')[0]}`));
    }
    assert.deepEqual(falhas, []);
  });
}

test('a busca abre com Ctrl+K, encontra um conteudo e fecha com Esc', async () => {
  await nav.tela(1280);
  await nav.abrir('index.html');
  await nav.avaliar(`window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true }))`);
  await esperar(300);
  await nav.cdp('Input.insertText', { text: 'linux' });
  await esperar(300);
  const achados = await nav.avaliar(`[...document.querySelectorAll('.palette [role=option]')].map((e) => e.textContent)`);
  assert.ok(achados.some((a) => /linux/i.test(a)), `sem resultado para "linux": ${achados.join(' | ')}`);
  await nav.cdp('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
  await esperar(300);
  assert.equal(await nav.avaliar(`!!document.querySelector('.palette')`), false);
  assert.deepEqual(nav.erros, []);
});

test('a avaliacao do curso avisa questoes em branco e calcula a nota', async () => {
  await nav.tela(1280);
  await nav.abrir('guias/index-linux.html');
  await nav.avaliar(`localStorage.clear()`);
  const resultado = () => nav.avaliar(`document.querySelector('#quiz-m1 .curso-resultado').textContent`);
  const corrigir = async () => {
    await nav.avaliar(`document.querySelector('#quiz-m1 > button').click()`);
    await esperar(200);
    return resultado();
  };
  assert.match(await corrigir(), /Responda todas/);
  for (const [i, [, , certa]] of QUESTOES.m1.entries()) {
    await nav.avaliar(`document.querySelector('input[name="m1-${i}"][value="${certa}"]').click()`);
  }
  assert.match(await corrigir(), /10\/10 \(100%\)/);
  await nav.avaliar(`localStorage.clear()`);
  assert.deepEqual(nav.erros, []);
});
