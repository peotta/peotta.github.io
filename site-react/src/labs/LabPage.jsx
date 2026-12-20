import { useEffect } from 'react';
import GuideLayout from '../guias/shared/GuideLayout.jsx';
import { GuideSection } from '../guias/shared/ui.jsx';
import { LAB_META } from './labs.js';
import { secoesDoLab } from './conteudo.js';

const REPO = 'https://github.com/peotta/lab-wifi';

// Modelo dos roteiros de laboratório: cabeçalho com resumo, aviso legal e as seções do roteiro.
// O conteúdo das seções vem pronto de conteudo/<lab>.html; os blocos <pre> viram terminal
// pelo script compartilhado /assets/js/terminal.js.
export default function LabPage({ lab }) {
  const meta = LAB_META[lab];
  const secoes = secoesDoLab(lab);
  const toc = [
    {
      id: 'topo',
      label: 'Roteiro',
      secoes: [{ id: 'aviso', label: 'Aviso legal' }, ...secoes.map((s) => ({ id: s.id, label: s.rotulo }))],
    },
  ];

  // Depois da hidratação, garante o terminal nos blocos de comando (o script é idempotente).
  useEffect(() => {
    window.ptTerminal?.();
  }, []);

  const hero = (
    <section className="hero guide-hero" id="topo" aria-labelledby="lab-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">{meta.eyebrow}</p>
          <h1 id="lab-title">{meta.titulo}</h1>
          <p className="hero-text" dangerouslySetInnerHTML={{ __html: meta.lead }} />
          <ul className="tag-cloud tag-cloud-sm lab-badges" aria-label="Características do laboratório">
            {meta.badges.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <div className="hero-actions">
            <a className="button button-primary" href="/labs/index.html">
              <span aria-hidden="true">←</span> Todos os laboratórios
            </a>
            <a className="button button-ghost" href={REPO} target="_blank" rel="noreferrer">
              Material no GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <dl className="card hero-summary">
          {meta.stats.map((s) => (
            <div key={s.rotulo}>
              <dt>{s.rotulo}</dt>
              <dd>{s.valor}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );

  return (
    <GuideLayout toc={toc} brandSub="laboratórios / segurança Wi-Fi" menuLabel="Seções do roteiro" hero={hero}>
      <GuideSection id="aviso" title="Aviso legal">
        <p className="callout" dangerouslySetInnerHTML={{ __html: meta.aviso }} />
      </GuideSection>
      {secoes.map((s) => (
        <GuideSection key={s.id} id={s.id} title={<span dangerouslySetInnerHTML={{ __html: s.titulo }} />}>
          <div className="lab-conteudo" dangerouslySetInnerHTML={{ __html: s.html }} />
        </GuideSection>
      ))}
    </GuideLayout>
  );
}
