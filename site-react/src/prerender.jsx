import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import PublicacoesApp from './publicacoes/PublicacoesApp.jsx';
import DicasApp from './guias/dicas/DicasApp.jsx';
import MestradoApp from './guias/mestrado/MestradoApp.jsx';
import WifiApp from './guias/wifi/WifiApp.jsx';
import { PAGINAS_LABS, paginaLab } from './labs/paginas.jsx';
import ComandosPage from './guias/comandos/ComandosPage.jsx';
import CursoLinuxApp from './guias/curso-linux/CursoLinuxApp.jsx';
import RavensApp from './guias/ravens/RavensApp.jsx';
import CertPage from './certificacoes/CertPage.jsx';
import { CERTIFICACOES } from './certificacoes/certificacoes.js';

// Páginas cujo HTML completo é gerado no build, para busca e prévias de links verem o conteúdo.
// Chave: caminho da página em dist/ (o mesmo de rollupOptions.input em vite.config.js).
const PAGES = {
  'index.html': () => <App />,
  'publicacoes.html': () => <PublicacoesApp />,
  'guias/dicas.html': () => <DicasApp />,
  'orientacao/mestrado-ppee.html': () => <MestradoApp />,
  'guias/wifi.html': () => <WifiApp />,
  'guias/linux.html': () => <ComandosPage guia="linux" />,
  'guias/windows-redes.html': () => <ComandosPage guia="windows-redes" />,
  'guias/index-linux.html': () => <CursoLinuxApp />,
  'guias/ravens.html': () => <RavensApp />,
  ...Object.fromEntries(Object.entries(CERTIFICACOES).map(([chave, c]) => [c.arquivo, () => <CertPage cert={chave} />])),
  ...Object.fromEntries(Object.entries(PAGINAS_LABS).map(([chave, arquivo]) => [arquivo, () => paginaLab(chave)])),
};

export function render(page) {
  return renderToString(<StrictMode>{PAGES[page]()}</StrictMode>);
}

export { dadosEstruturados } from './dados-estruturados.js';
export const pages = Object.keys(PAGES);
