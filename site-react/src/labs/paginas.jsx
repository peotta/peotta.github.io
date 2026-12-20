import LabPage from './LabPage.jsx';
import LabsIndexApp from './LabsIndexApp.jsx';

// Páginas da pasta labs/: chave usada em data-pagina e o arquivo publicado.
export const PAGINAS_LABS = {
  indice: 'labs/index.html',
  lab01: 'labs/lab01-reconhecimento.html',
  lab02: 'labs/lab02-captura.html',
  lab03: 'labs/lab03-protocolos.html',
  lab04: 'labs/lab04-ataques.html',
  lab05: 'labs/lab05-ferramentas.html',
};

export function paginaLab(chave) {
  return chave === 'indice' ? <LabsIndexApp /> : <LabPage lab={chave} />;
}
