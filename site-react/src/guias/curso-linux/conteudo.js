import bruto from './conteudo.html?raw';

const ENTIDADES = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'" };
const decodifica = (s) => s.replace(/&(amp|lt|gt|quot|#39);/g, (e) => ENTIDADES[e]);

// Divide o curso em seções (mapa, módulos e referências): [{ id, kicker, titulo, lead, html, avaliacao }].
// O cabeçalho (div.module-title) e o parágrafo de abertura (p.lead) saem do HTML e viram o
// cabeçalho padrão da seção. O comentário <!-- avaliação mN --> marca onde entra a avaliação.
export function secoesDoCurso() {
  const lista = [];
  const rx = /<section[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/section>/g;
  let m;
  while ((m = rx.exec(bruto))) {
    let html = m[2];
    const cab = html.match(/<div class="module-title"><span class="num">([^<]*)<\/span><h2>([\s\S]*?)<\/h2><\/div>\s*/);
    html = html.replace(cab[0], '');
    const lead = html.match(/^<p class="lead">([\s\S]*?)<\/p>\s*/);
    if (lead) html = html.slice(lead[0].length);
    const av = html.match(/<!-- avaliação (m\d) -->/);
    if (av) html = html.replace(av[0], '');
    lista.push({
      id: m[1],
      kicker: decodifica(cab[1]),
      titulo: decodifica(cab[2]),
      lead: lead ? lead[1] : null,
      html: html.trim(),
      avaliacao: av ? av[1] : null,
    });
  }
  return lista;
}
