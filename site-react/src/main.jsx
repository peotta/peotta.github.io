import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App, { initialLang } from './App.jsx';
import './styles.css';
import './theme-unb.css';
import './tema-escuro.css';

// O HTML vem pre-renderizado em portugues: nesse idioma o React so assume a pagina; nos outros, renderiza de novo.
// O script do <head> esconde o texto em portugues (data-idioma) ate a pagina no outro idioma ficar pronta.
const root = document.getElementById('root');
const idioma = initialLang();
const app = (
  <StrictMode>
    <App idioma={idioma} />
  </StrictMode>
);
if (idioma === 'pt' && root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
requestAnimationFrame(() => delete document.documentElement.dataset.idioma);
