import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { paginaLab } from './paginas.jsx';
import '../styles.css';
import '../guias/shared/guia.css';
import '../theme-unb.css';
import '../guias/shared/theme-unb-guia.css';
import './lab.css';
import '../tema-escuro.css';

// Uma entrada para o índice e os cinco roteiros: a página diz qual é em <div id="root" data-pagina>.
const root = document.getElementById('root');
const app = <StrictMode>{paginaLab(root.dataset.pagina)}</StrictMode>;
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
