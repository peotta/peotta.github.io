import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import ComandosPage from './ComandosPage.jsx';
import '../../styles.css';
import '../shared/guia.css';
import '../../theme-unb.css';
import '../shared/theme-unb-guia.css';
import './comandos.css';
import '../../tema-escuro.css';

// Uma entrada para os dois guias: a página diz qual é em <div id="root" data-pagina>.
const root = document.getElementById('root');
const app = (
  <StrictMode>
    <ComandosPage guia={root.dataset.pagina} />
  </StrictMode>
);
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
