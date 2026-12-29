import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import CursoLinuxApp from './CursoLinuxApp.jsx';
import '../../styles.css';
import '../shared/guia.css';
import '../../theme-unb.css';
import '../shared/theme-unb-guia.css';
import './curso.css';
import '../../tema-escuro.css';

// O HTML já vem pré-renderizado do build (scripts/prerender.mjs): o React só assume a página.
const root = document.getElementById('root');
const app = (
  <StrictMode>
    <CursoLinuxApp />
  </StrictMode>
);
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
