import { useEffect, useMemo, useState } from 'react';
import GuideLayout from '../shared/GuideLayout.jsx';
import { GuideSection } from '../shared/ui.jsx';
import { GUIAS } from './guias.js';
import { temasDoGuia } from './conteudo.js';

// Botão "Copiar bloco": copia o texto do bloco de comandos do tema.
function CopiarBloco({ codigoId, titulo }) {
  const [copiado, setCopiado] = useState(false);
  const copiar = async () => {
    const code = document.getElementById(codigoId);
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code.innerText);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 1400);
    } catch {
      /* área de transferência indisponível (http ou permissão negada) */
    }
  };
  return (
    <button type="button" className="button button-ghost button-sm" onClick={copiar} aria-label={`Copiar os comandos de ${titulo}`}>
      <span aria-live="polite">{copiado ? 'Bloco copiado' : 'Copiar bloco'}</span>
    </button>
  );
}

function MapaDeUso({ linhas }) {
  return (
    <div className="cmd-mapa">
      <h3>Mapa rápido de uso</h3>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th scope="col">#</th>
              <th scope="col">Comando</th>
              <th scope="col">Finalidade</th>
              <th scope="col">Aplicação prática</th>
            </tr>
          </thead>
          <tbody>
            {linhas.map((l) => (
              <tr key={l.num}>
                <td className="cmd-num">{l.num}</td>
                <td>
                  <code className="cmd-nome">{l.comando}</code>
                  <span className="cmd-sub">{l.nome}</span>
                </td>
                <td>{l.finalidade}</td>
                <td>{l.aplicacao}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Modelo dos guias de comandos: busca, um tema por seção, bloco de comandos e mapa de uso.
// O bloco de comandos vem pronto do conteúdo e vira terminal pelo /assets/js/terminal.js.
export default function ComandosPage({ guia }) {
  const meta = GUIAS[guia];
  const temas = useMemo(() => temasDoGuia(guia), [guia]);
  const [busca, setBusca] = useState('');
  const q = busca.trim().toLowerCase();

  // Mesma regra da página original: o tema some se o texto dele não contém a busca;
  // dentro dos temas visíveis, somem as linhas do mapa que não contêm a busca.
  const filtrados = temas.map((t) => ({
    ...t,
    visivel: !q || t.busca.includes(q),
    linhasVisiveis: q ? t.linhas.filter((l) => l.busca.includes(q)) : t.linhas,
  }));
  const nTemas = filtrados.filter((t) => t.visivel).length;
  const nComandos = temas.reduce((s, t) => s + t.linhas.length, 0);

  useEffect(() => {
    window.ptTerminal?.();
  }, []);

  const toc = [{ id: 'topo', label: 'Temas', secoes: temas.map((t) => ({ id: t.id, label: t.titulo })) }];

  const hero = (
    <section className="hero guide-hero" id="topo" aria-labelledby="guia-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">{meta.eyebrow}</p>
          <h1 id="guia-title">{meta.titulo}</h1>
          <p className="hero-text" dangerouslySetInnerHTML={{ __html: meta.nota }} />
          <div className="hero-actions">
            <a className="button button-primary" href={`#${temas[0].id}`}>
              Ver os temas
            </a>
            <a className="button button-ghost" href={meta.vejaTambem.href}>
              {meta.vejaTambem.label} <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
        <dl className="card hero-summary">
          <div>
            <dt>Temas</dt>
            <dd>{temas.length}</dd>
          </div>
          <div>
            <dt>Comandos no mapa de uso</dt>
            <dd>{nComandos}</dd>
          </div>
          <div>
            <dt>Cópia</dt>
            <dd>um bloco por tema</dd>
          </div>
        </dl>
      </div>
    </section>
  );

  return (
    <GuideLayout toc={toc} brandSub={meta.brandSub} menuLabel="Temas do guia" hero={hero}>
      <div className="catalog-toolbar cmd-toolbar">
        <label className="catalog-search">
          <span className="sr-only">Buscar no guia</span>
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
            <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="m20 20-4.2-4.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <input type="search" value={busca} placeholder="Buscar comando, tema ou aplicação..." onChange={(e) => setBusca(e.target.value)} />
        </label>
        <p className="cmd-contagem" aria-live="polite">
          {q ? `${nTemas} de ${temas.length} temas` : `${temas.length} temas`}
        </p>
      </div>

      {q && nTemas === 0 && <p className="note">Nenhum tema contém “{busca.trim()}”.</p>}

      {filtrados.map((t) => (
        <GuideSection
          key={t.id}
          id={t.id}
          kicker={t.kicker}
          title={t.titulo}
          lead={t.descricao}
          hidden={!t.visivel}
          actions={<CopiarBloco codigoId={t.codigoId} titulo={t.titulo} />}
        >
          <div className="cmd-bloco" dangerouslySetInnerHTML={{ __html: t.terminal }} />
          {t.aParte && <div className="cmd-bloco" dangerouslySetInnerHTML={{ __html: t.aParte }} />}
          {t.linhasVisiveis.length > 0 && <MapaDeUso linhas={t.linhasVisiveis} />}
        </GuideSection>
      ))}

      <p className="note">
        Veja também: <a href={meta.vejaTambem.href}>{meta.vejaTambem.label}</a>.
      </p>
    </GuideLayout>
  );
}
