import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, '..');

// Pastas do site estatico existente que o app React referencia por caminho absoluto.
const legacyDirs = ['/assets/', '/arquivos/', '/guias/', '/labs/', '/simuladores/', '/certificacoes/'];
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.pdf': 'application/pdf',
  '.woff2': 'font/woff2',
};

// Em desenvolvimento, serve as paginas e imagens do repositorio para que os links funcionem.
function serveLegacySite() {
  return {
    name: 'serve-legacy-site',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = decodeURIComponent((req.url || '').split('?')[0]);
        if (!legacyDirs.some((dir) => url.startsWith(dir))) return next();
        // Paginas que tambem sao entradas do Vite (ex.: guias/dicas.html) ficam com o Vite.
        if (url.endsWith('.html') && fs.existsSync(path.join(here, url))) return next();
        const file = path.join(repoRoot, url);
        if (!file.startsWith(repoRoot) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) return next();
        res.setHeader('Content-Type', mime[path.extname(file).toLowerCase()] || 'application/octet-stream');
        fs.createReadStream(file).pipe(res);
      });
    },
  };
}

// O build vai para dist/ (ignorado pelo git). Depois, scripts/publish.mjs copia
// as paginas HTML para a raiz do repositorio e os bundles para assets/react/.
export default defineConfig({
  base: '/',
  // Ano do build: e o que sai no HTML pre-renderizado; no navegador o rodape passa ao ano atual.
  define: { __ANO_BUILD__: new Date().getFullYear() },
  plugins: [react(), serveLegacySite()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    assetsDir: 'assets/react',
    rollupOptions: {
      input: {
        main: path.resolve(here, 'index.html'),
        publicacoes: path.resolve(here, 'publicacoes.html'),
        dicas: path.resolve(here, 'guias/dicas.html'),
        mestrado: path.resolve(here, 'orientacao/mestrado-ppee.html'),
        wifi: path.resolve(here, 'guias/wifi.html'),
        labsIndice: path.resolve(here, 'labs/index.html'),
        lab01: path.resolve(here, 'labs/lab01-reconhecimento.html'),
        lab02: path.resolve(here, 'labs/lab02-captura.html'),
        lab03: path.resolve(here, 'labs/lab03-protocolos.html'),
        lab04: path.resolve(here, 'labs/lab04-ataques.html'),
        lab05: path.resolve(here, 'labs/lab05-ferramentas.html'),
        linux: path.resolve(here, 'guias/linux.html'),
        windowsRedes: path.resolve(here, 'guias/windows-redes.html'),
        cursoLinux: path.resolve(here, 'guias/index-linux.html'),
        ravens: path.resolve(here, 'guias/ravens.html'),
        ccna: path.resolve(here, 'certificacoes/ccna.html'),
        ccnaCybersecurity: path.resolve(here, 'certificacoes/ccna-cybersecurity.html'),
        ccst: path.resolve(here, 'certificacoes/ccst.html'),
        fortinet: path.resolve(here, 'certificacoes/fortinet.html'),
      },
    },
  },
});
