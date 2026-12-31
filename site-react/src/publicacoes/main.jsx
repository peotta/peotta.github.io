import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import PublicacoesApp from './PublicacoesApp.jsx';
import '../styles.css';
import '../guias/shared/guia.css';
import '../theme-unb.css';
import '../guias/shared/theme-unb-guia.css';
import '../tema-escuro.css';

// O HTML já vem pré-renderizado do build (scripts/prerender.mjs): o React só assume a página.
const root = document.getElementById('root');
const app = (
  <StrictMode>
    <PublicacoesApp />
  </StrictMode>
);
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
