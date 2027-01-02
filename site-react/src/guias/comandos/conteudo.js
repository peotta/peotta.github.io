import linux from './conteudo/linux.html?raw';
import windowsRedes from './conteudo/windows-redes.html?raw';

const BRUTO = { linux, 'windows-redes': windowsRedes };

const ENTIDADES = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'" };
const decodifica = (s) => s.replace(/&(amp|lt|gt|quot|#39);/g, (e) => ENTIDADES[e]);
const texto = (s) => decodifica(s.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

// Divide o guia em temas. Cada <section> de conteudo/<guia>.html traz o cabeçalho do tema,
// o bloco de comandos (div.terminal, renderizado como está) e o mapa rápido de uso (tabela).
// Um trecho opcional entre <!-- a-parte --> e <!-- /a-parte --> sai depois do bloco, fora do "Copiar bloco":
// serve para comandos que exigem aviso antes.
// Retorna [{ id, kicker, titulo, descricao, terminal, aParte, codigoId, linhas, busca }].
export function temasDoGuia(guia) {
  const lista = [];
  const rx = /<section class="section" id="([^"]+)">([\s\S]*?)<\/section>/g;
  let m;
  while ((m = rx.exec(BRUTO[guia]))) {
    const corpo = m[2];
    const cab = corpo.match(/<span class="section-kicker">([^<]*)<\/span><h2>([\s\S]*?)<\/h2><p>([\s\S]*?)<\/p>/);
    const terminal = corpo.match(/<div class="terminal">[\s\S]*?<\/code><\/pre><\/div>/)[0];
    const linhas = [...corpo.matchAll(
      /<tr class="cmd-row" data-search="([^"]*)"><td class="num">([^<]*)<\/td><td><b>([^<]*)<\/b><span>([^<]*)<\/span><\/td><td>([^<]*)<\/td><td>([^<]*)<\/td><\/tr>/g,
    )].map((r) => ({
      busca: decodifica(r[1]),
      num: r[2],
      comando: decodifica(r[3]),
      nome: decodifica(r[4]),
      finalidade: decodifica(r[5]),
      aplicacao: decodifica(r[6]),
    }));
    lista.push({
      id: m[1],
      // O rótulo original começa com um emoji ("🧭 Tema 01"): fica só o texto.
      kicker: cab[1].replace(/^[^A-Za-zÀ-ÿ0-9]+/, '').trim(),
      titulo: decodifica(cab[2]),
      descricao: decodifica(cab[3]),
      terminal,
      aParte: corpo.match(/<!-- a-parte -->([\s\S]*?)<!-- \/a-parte -->/)?.[1].trim() || '',
      codigoId: terminal.match(/<code id="([^"]+)"/)[1],
      linhas,
      busca: texto(corpo).toLowerCase(),
    });
  }
  return lista;
}
