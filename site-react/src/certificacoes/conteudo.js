import ccna from './conteudo/ccna.html?raw';
import ccnaCybersecurity from './conteudo/ccna-cybersecurity.html?raw';
import ccst from './conteudo/ccst.html?raw';
import fortinet from './conteudo/fortinet.html?raw';

const BRUTO = { ccna, 'ccna-cybersecurity': ccnaCybersecurity, ccst, fortinet };

const ENTIDADES = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'" };
const texto = (s) => s.replace(/<[^>]+>/g, '').replace(/&(amp|lt|gt|quot|#39);/g, (e) => ENTIDADES[e]).trim();

// Divide o plano em seções: [{ id, titulo (HTML), rotulo (texto), html }].
export function secoesDaCertificacao(chave) {
  const bruto = BRUTO[chave];
  const lista = [];
  const rx = /<section id="([^"]+)">\s*<h2>([\s\S]*?)<\/h2>([\s\S]*?)<\/section>/g;
  let m;
  while ((m = rx.exec(bruto))) {
    lista.push({ id: m[1], titulo: m[2], rotulo: texto(m[2]), html: m[3].trim() });
  }
  return lista;
}
