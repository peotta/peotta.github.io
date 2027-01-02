// Apoio aos testes de navegador: servidor estatico local e Chrome sem janela, sem dependencias.
// O caminho do Chrome pode ser informado na variavel de ambiente CHROME.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const TIPOS = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.pdf': 'application/pdf',
};
export const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

function caminhoDoChrome() {
  const opcoes = [
    process.env.CHROME,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ];
  const achado = opcoes.find((c) => c && fs.existsSync(c));
  if (!achado) throw new Error('Chrome nao encontrado: informe o caminho na variavel CHROME.');
  return achado;
}

export async function abrirNavegador() {
  const servidor = http.createServer((req, res) => {
    let arquivo = path.join(raiz, decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (arquivo.endsWith(path.sep)) arquivo = path.join(arquivo, 'index.html');
    if (!arquivo.startsWith(raiz) || !fs.existsSync(arquivo) || fs.statSync(arquivo).isDirectory()) {
      res.writeHead(404).end();
      return;
    }
    res.writeHead(200, { 'Content-Type': TIPOS[path.extname(arquivo).toLowerCase()] ?? 'application/octet-stream' });
    fs.createReadStream(arquivo).pipe(res);
  });
  await new Promise((r) => servidor.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${servidor.address().port}/`;

  const perfil = fs.mkdtempSync(path.join(os.tmpdir(), 'portal-teste-'));
  const chrome = spawn(
    caminhoDoChrome(),
    ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${perfil}`, '--no-first-run', 'about:blank'],
    { stdio: 'ignore' },
  );
  const arquivoPorta = path.join(perfil, 'DevToolsActivePort');
  for (let i = 0; i < 100 && !fs.existsSync(arquivoPorta); i++) await esperar(100);
  await esperar(300);
  const porta = fs.readFileSync(arquivoPorta, 'utf8').split('\n')[0];
  const abas = await (await fetch(`http://127.0.0.1:${porta}/json`)).json();
  const ws = new WebSocket(abas.find((a) => a.type === 'page').webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.onopen = resolve;
    ws.onerror = reject;
  });

  let proximo = 0;
  const pendentes = new Map();
  const erros = [];
  let aoCarregar = () => {};
  ws.onmessage = ({ data }) => {
    const m = JSON.parse(data);
    if (m.id) pendentes.get(m.id)?.(m);
    else if (m.method === 'Page.loadEventFired') aoCarregar();
    else if (m.method === 'Runtime.exceptionThrown') {
      erros.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text);
    } else if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') {
      erros.push(m.params.args.map((a) => a.value ?? a.description).join(' '));
    } else if (m.method === 'Network.responseReceived') {
      const { status, url } = m.params.response;
      if (status >= 400 && url.startsWith(base)) erros.push(`${status} ${url}`);
    }
  };
  const cdp = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = ++proximo;
      pendentes.set(id, (m) => {
        pendentes.delete(id);
        if (m.error) reject(new Error(`${method}: ${m.error.message}`));
        else resolve(m.result);
      });
      ws.send(JSON.stringify({ id, method, params }));
    });
  await cdp('Runtime.enable');
  await cdp('Page.enable');
  await cdp('Network.enable');

  return {
    erros,
    cdp,
    async tela(largura) {
      await cdp('Emulation.setDeviceMetricsOverride', {
        width: largura, height: 800, deviceScaleFactor: 1, mobile: largura < 700,
      });
    },
    async abrir(pagina) {
      erros.length = 0;
      const carregou = new Promise((r) => (aoCarregar = r));
      await cdp('Page.navigate', { url: base + pagina });
      await Promise.race([carregou, esperar(8000)]);
      await esperar(300);
    },
    async avaliar(expressao) {
      const r = await cdp('Runtime.evaluate', { expression: expressao, returnByValue: true, awaitPromise: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
      return r.result.value;
    },
    async fechar() {
      const saiu = new Promise((r) => chrome.once('exit', r));
      ws.close();
      chrome.kill();
      await Promise.race([saiu, esperar(3000)]);
      servidor.closeAllConnections();
      servidor.close();
      fs.rmSync(perfil, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
    },
  };
}
