import lab01 from './conteudo/lab01.html?raw';
import lab02 from './conteudo/lab02.html?raw';
import lab03 from './conteudo/lab03.html?raw';
import lab04 from './conteudo/lab04.html?raw';
import lab05 from './conteudo/lab05.html?raw';

const BRUTO = { lab01, lab02, lab03, lab04, lab05 };

const ENTIDADES = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'" };
const texto = (s) => s.replace(/<[^>]+>/g, '').replace(/&(amp|lt|gt|quot|#39);/g, (e) => ENTIDADES[e]).trim();

// Divide o roteiro em seções: [{ id, titulo (HTML), rotulo (texto sem o número), html }].
export function secoesDoLab(chave) {
  const bruto = BRUTO[chave];
  const lista = [];
  const rx = /<section id="([^"]+)">\s*<h2>([\s\S]*?)<\/h2>([\s\S]*?)<\/section>/g;
  let m;
  while ((m = rx.exec(bruto))) {
    lista.push({ id: m[1], titulo: m[2], rotulo: texto(m[2]).replace(/^\d+\.\s*/, ''), html: m[3].trim() });
  }
  return lista;
}
