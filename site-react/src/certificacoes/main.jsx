import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import CertPage from './CertPage.jsx';
import '../styles.css';
import '../guias/shared/guia.css';
import '../theme-unb.css';
import '../guias/shared/theme-unb-guia.css';
import './cert.css';
import '../tema-escuro.css';

// Uma entrada para os quatro planos: a página diz qual é em <div id="root" data-pagina>.
const root = document.getElementById('root');
const app = (
  <StrictMode>
    <CertPage cert={root.dataset.pagina} />
  </StrictMode>
);
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
