import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import WifiApp from './guias/wifi/WifiApp.jsx';

// Páginas cujo HTML completo é gerado no build, para busca e prévias de links verem o conteúdo.
// Chave: caminho da página em dist/ (o mesmo de rollupOptions.input em vite.config.js).
const PAGES = {
  'guias/wifi.html': WifiApp,
};

export function render(page) {
  const App = PAGES[page];
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

export const pages = Object.keys(PAGES);
